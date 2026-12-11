<?php

// tests/Feature/ChildSignupTest.php — CS-01..13, a child signs up; their grown-up confirms by email.

use App\Mail\ChildSignupConfirmation;
use App\Models\User;
use App\Services\Crews\CrewChat;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;

beforeEach(fn () => Mail::fake());

/** @param array<string, mixed> $overrides */
function csSignupData(array $overrides = []): array
{
    return array_merge([
        'name' => 'Maya',
        'standard' => 5,
        'pin' => '4821',
        'pin_confirmation' => '4821',
        'guardian_email' => 'Mum@Example.com',
    ], $overrides);
}

function csPendingChild(array $extra = []): User
{
    $child = User::create(array_merge([
        'name' => 'Maya',
        'email' => 'maya'.random_int(1000, 9999).'@smoothseas.org',
        'password' => '4821',
        'role' => 'student',
        'target_sea_year' => 2027,
        'guardian_email' => 'mum@example.com',
        'pending_since' => now(),
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(),
    ], $extra));
    $child->forceFill(['pending_since' => $extra['pending_since'] ?? now()])->save();

    return $child;
}

function csConfirmUrl(User $child): string
{
    return URL::temporarySignedRoute('family.confirm', now()->addDay(), ['child' => $child->id]);
}

it('lets a new child sign up with a PIN and their grown-up email, then signs them in', function () {
    $this->travelTo(now()->setDate(2026, 12, 11));

    $this->get(route('student.login'))->assertOk()->assertSeeText("I'm new: start my voyage", false);
    $this->get(route('student.signup'))->assertOk()->assertSeeText('Start your voyage');

    $this->post(route('student.signup.store'), csSignupData())
        ->assertRedirect(route('student.signup.done'));

    $child = User::where('role', 'student')->firstOrFail();
    expect($child->name)->toBe('Maya')
        ->and($child->email)->toMatch('/^maya\d{2}@smoothseas\.org$/')
        ->and(Hash::check('4821', $child->password))->toBeTrue()
        ->and($child->isPendingConfirmation())->toBeTrue()
        ->and($child->parent_id)->toBeNull()
        ->and($child->guardian_email)->toBe('mum@example.com')
        ->and($child->target_sea_year)->toBe(2027);
    $this->assertAuthenticatedAs($child);

    $username = ChildSignup::usernameOf($child);
    $this->get(route('student.signup.done'))->assertOk()
        ->assertSeeText($username)
        ->assertSee(route('student.onboard'), false);
})->group('scenario:CS-01');

it('rejects a PIN that is not 4 numbers or does not match', function () {
    $this->post(route('student.signup.store'), csSignupData(['pin' => '12ab', 'pin_confirmation' => '12ab']))->assertSessionHasErrors('pin');
    $this->post(route('student.signup.store'), csSignupData(['pin_confirmation' => '9999']))->assertSessionHasErrors('pin');
    expect(User::count())->toBe(0);
})->group('scenario:CS-01');

it('works out the SEA year from the class', function () {
    expect(ChildSignup::seaYearFor(5, new DateTime('2026-12-11')))->toBe(2027)
        ->and(ChildSignup::seaYearFor(4, new DateTime('2026-12-11')))->toBe(2028)
        ->and(ChildSignup::seaYearFor(5, new DateTime('2027-06-01')))->toBe(2027)
        ->and(ChildSignup::seaYearFor(5, new DateTime('2027-09-01')))->toBe(2028);
})->group('scenario:CS-01');

it('keeps the child signed in on the device', function () {
    $response = $this->post(route('student.signup.store'), csSignupData());

    $response->assertCookie(Auth::guard()->getRecallerName());
    expect(User::where('role', 'student')->first()->remember_token)->not->toBeNull();
})->group('scenario:CS-02');

it('signs a child back in with their username and PIN, and locks after too many wrong PINs', function () {
    $child = csPendingChild();
    $username = ChildSignup::usernameOf($child);

    for ($i = 0; $i < 5; $i++) {
        $this->post('/login', ['email' => $username, 'password' => '0000']);
    }
    $this->post('/login', ['email' => $username, 'password' => '4821'])->assertSessionHasErrors('email');
    $this->assertGuest();

    $this->travel(2)->minutes();
    $this->post('/login', ['email' => $username, 'password' => '4821']);
    $this->assertAuthenticatedAs($child);
})->group('scenario:CS-03');

it('emails the grown-up a confirm link and a "This isn\'t my child" link', function () {
    $this->post(route('student.signup.store'), csSignupData());
    $child = User::where('role', 'student')->first();

    Mail::assertSent(ChildSignupConfirmation::class, function (ChildSignupConfirmation $mail) use ($child): bool {
        $html = $mail->render();

        return $mail->hasTo('mum@example.com')
            && $mail->child->is($child)
            && str_contains($html, 'Maya has started SmoothSeas')
            && str_contains($html, 'Confirm and set up my account')
            && str_contains($html, "This isn't my child")
            && str_contains($mail->confirmUrl, 'signature=')
            && str_contains($mail->notMineUrl, 'signature=');
    });
})->group('scenario:CS-04');

it('gives a pending child the whole app for 3 days, with a gentle reminder, but keeps crew chat closed', function () {
    $child = csPendingChild(['pending_since' => now()->subDays(2)]);

    $this->actingAs($child)->get(route('student.voyage'))->assertOk()
        ->assertSeeText('Ask your grown-up to check their email and say yes')
        ->assertSeeText('1 day left');

    expect(app(CrewChat::class)->closedReason($child))->toBe('Chat opens when your grown-up says yes.');
})->group('scenario:CS-05');

it('lets the grown-up confirm from the email, set up an account and their child\'s SEA year', function () {
    $child = csPendingChild();

    $this->get(csConfirmUrl($child))->assertOk()
        ->assertSeeText('Confirm Maya')
        ->assertSeeText('mum@example.com');

    $this->post(route('family.confirm.store'), [
        'name' => 'Ann',
        'password' => 'Sail-the-seas-2026',
        'password_confirmation' => 'Sail-the-seas-2026',
        'target_sea_year' => 2028,
        'age_attestation' => '1',
        'terms' => '1',
    ])->assertRedirect(route('dashboard'));

    $guardian = User::where('email', 'mum@example.com')->firstOrFail();
    expect($guardian->role)->toBe('guardian')
        ->and($guardian->email_verified_at)->not->toBeNull()
        ->and($guardian->age_attested_at)->not->toBeNull();
    $this->assertAuthenticatedAs($guardian);

    $child->refresh();
    expect($child->parent_id)->toBe($guardian->id)
        ->and($child->isPendingConfirmation())->toBeFalse()
        ->and($child->target_sea_year)->toBe(2028)
        ->and($child->onboarding_completed_at)->not->toBeNull(); // their progress is kept
})->group('scenario:CS-06');

it('links the child after the grown-up signs in with Google from the confirm page', function () {
    $child = csPendingChild();
    $this->get(csConfirmUrl($child))->assertOk()->assertSessionHas('url.intended', route('family.confirm.complete'));

    $guardian = User::factory()->create(['role' => 'guardian', 'email' => 'other@example.com', 'email_verified_at' => now()]);
    $this->actingAs($guardian)->get(route('family.confirm.complete'))->assertRedirect(route('dashboard'));

    expect($child->fresh()->parent_id)->toBe($guardian->id);
})->group('scenario:CS-06');

it('adds the child to an existing parent\'s family', function () {
    $guardian = User::factory()->create(['role' => 'guardian', 'email' => 'mum@example.com', 'email_verified_at' => now()]);
    $child = csPendingChild();

    $this->get(csConfirmUrl($child))->assertOk()->assertSeeText('already have a SmoothSeas account');

    $this->actingAs($guardian)->get(csConfirmUrl($child))->assertRedirect(route('dashboard'));
    expect($child->fresh())->parent_id->toBe($guardian->id)->pending_since->toBeNull();
})->group('scenario:CS-07');

it('suspends a pending child after 3 days until the grown-up confirms, keeping everything', function () {
    $child = csPendingChild(['pending_since' => now()->subDays(3)->subMinute()]);

    $this->actingAs($child)->get(route('student.voyage'))->assertRedirect(route('student.pending'));
    $this->get(route('student.pending'))->assertOk()->assertSeeText('Your grown-up needs to say yes');

    $this->post(route('student.pending.resend'))->assertRedirect();
    Mail::assertSent(ChildSignupConfirmation::class, fn ($mail) => $mail->hasTo('mum@example.com'));

    $this->post(route('student.pending.resend'), ['guardian_email' => 'Dad@Example.com'])->assertRedirect();
    expect($child->fresh()->guardian_email)->toBe('dad@example.com');
    Mail::assertSent(ChildSignupConfirmation::class, fn ($mail) => $mail->hasTo('dad@example.com'));

    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    app(ChildSignup::class)->confirm($child->fresh(), $guardian);
    $this->actingAs($child->fresh())->get(route('student.voyage'))->assertOk();
})->group('scenario:CS-08');

it('deletes children left unconfirmed for a year', function () {
    $old = csPendingChild(['pending_since' => now()->subDays(366)]);
    $recent = csPendingChild(['pending_since' => now()->subDays(10)]);
    $confirmed = User::factory()->create(['role' => 'student']);

    $this->artisan('children:prune-unconfirmed')->assertSuccessful();

    expect(User::find($old->id))->toBeNull()
        ->and(User::find($recent->id))->not->toBeNull()
        ->and(User::find($confirmed->id))->not->toBeNull();
})->group('scenario:CS-09');

it('deletes the account at once when the grown-up says "This isn\'t my child"', function () {
    $child = csPendingChild();

    $this->get(route('family.not-mine', ['child' => $child->id]))->assertForbidden();
    $this->get(URL::temporarySignedRoute('family.not-mine', now()->addDay(), ['child' => $child->id]))
        ->assertOk()->assertSeeText('Account deleted');

    expect(User::find($child->id))->toBeNull();
})->group('scenario:CS-10');

it('starts billing only when the grown-up confirms', function () {
    $this->travelTo(now()->setDate(2026, 12, 11)->setTime(10, 0));
    $child = csPendingChild();
    expect($child->parent_id)->toBeNull();

    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    expect($guardian->first_bill_at)->toBeNull();

    app(ChildSignup::class)->confirm($child, $guardian);
    expect($guardian->fresh()->first_bill_at->toDateString())->toBe('2026-12-11');
})->group('scenario:CS-11');

it('limits sign-ups per network and per grown-up email, and never shows the email back to the child', function () {
    foreach (range(1, 3) as $i) {
        $this->post(route('student.signup.store'), csSignupData(['guardian_email' => "p{$i}@example.com"]))->assertSessionHasNoErrors();
        Auth::logout();
    }
    $this->post(route('student.signup.store'), csSignupData(['guardian_email' => 'p4@example.com']))->assertSessionHasErrors('name');

    foreach (range(1, 5) as $i) {
        $this->withServerVariables(['REMOTE_ADDR' => "10.0.0.{$i}"])
            ->post(route('student.signup.store'), csSignupData(['guardian_email' => 'same@example.com']))->assertSessionHasNoErrors();
        Auth::logout();
    }
    $this->withServerVariables(['REMOTE_ADDR' => '10.0.0.9'])
        ->post(route('student.signup.store'), csSignupData(['guardian_email' => 'same@example.com']))->assertSessionHasErrors('name');

    $child = User::where('guardian_email', 'same@example.com')->first();
    $this->actingAs($child)->get(route('student.signup.done'))->assertDontSee('same@example.com');
})->group('scenario:CS-12');

it('keeps the parent-first sign-up', function () {
    $this->get(route('register'))->assertOk();
})->group('scenario:CS-13');

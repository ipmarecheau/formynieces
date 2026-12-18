<?php

// tests/Feature/ChildSignupTest.php — CS-01..13, a child signs up; their grown-up confirms by email.

use App\Livewire\VoyageOnboarding;
use App\Mail\ChildSignupConfirmation;
use App\Models\User;
use App\Services\Crews\CrewChat;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;
use Illuminate\Validation\ValidationException;
use Livewire\Features\SupportTesting\Testable;
use Livewire\Livewire;

beforeEach(fn () => Mail::fake());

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

/** Walk Smooth's wizard as a brand-new child, up to (and including) the grown-up's email. */
function csWizard(array $overrides = []): Testable
{
    $o = array_merge(['name' => 'Maya', 'standard' => 5, 'pin' => '4821', 'email' => 'Mum@Example.com'], $overrides);

    return Livewire::test(VoyageOnboarding::class)
        ->set('preferredName', $o['name'])->call('saveName')
        ->call('chooseClass', $o['standard'])
        ->set('boatName', 'Sea Star')->call('chooseColour', 'lagoon')->call('saveBoat')
        ->call('savePin', $o['pin'])
        ->set('guardianEmail', $o['email'])->call('saveEmail');
}

it('signs a new child up inside Smooth\'s wizard, creating the account only at the end', function () {
    $this->travelTo(now()->setDate(2026, 12, 11));

    $this->get(route('student.login'))->assertOk()->assertSee(route('student.onboard'), false)->assertSeeText("I'm new: start my voyage", false);
    $this->get('/go/new')->assertRedirect('/onboard');
    $this->get(route('student.onboard'))->assertOk()->assertSeeText('Smooth, your first mate');

    $wizard = Livewire::test(VoyageOnboarding::class)
        ->assertSet('stage', 'name')
        ->set('preferredName', 'Maya')->call('saveName')
        ->assertSet('stage', 'class')->assertSeeText('Which class are you in, Maya?')
        ->call('chooseClass', 5)->assertSeeText('SEA year!')
        ->set('boatName', 'Sea Star')->call('chooseColour', 'lagoon')->call('saveBoat')
        ->assertSet('stage', 'pin') // what they like and how maths feels wait for day 2 (CS-15)
        ->assertSeeText('Step 4 of 7')
        ->call('savePin', '48a1')->assertHasErrors('pin')->assertSet('stage', 'pin')
        ->call('savePin', '4821')->assertSet('stage', 'email');

    expect(User::count())->toBe(0); // nothing saved until the grown-up's email

    $wizard->set('guardianEmail', 'Mum@Example.com')->call('saveEmail')->assertHasNoErrors()
        ->assertSet('stage', 'pass')
        ->assertSeeText('boarding pass');

    $child = User::where('role', 'student')->firstOrFail();
    $wizard->assertSeeText(ChildSignup::usernameOf($child))->assertSeeText('Sea Star');
    expect($child->name)->toBe('Maya')
        ->and($child->email)->toMatch('/^maya\d{2}@smoothseas\.org$/')
        ->and(Hash::check('4821', $child->password))->toBeTrue()
        ->and($child->isPendingConfirmation())->toBeTrue()
        ->and($child->parent_id)->toBeNull()
        ->and($child->guardian_email)->toBe('mum@example.com')
        ->and($child->target_sea_year)->toBe(2027)
        ->and($child->boat_name)->toBe('Sea Star')
        ->and($child->boat_colour)->toBe('lagoon')
        ->and($child->learning_profile ?? [])->toBe([]);
    $this->assertAuthenticatedAs($child);

    // The pass shows the PIN with Smooth's keep-it-safe advice; once closed, the PIN is a secret.
    $wizard->assertSeeText('4821')
        ->assertSeeText('Write your login and secret code on paper.')
        ->assertSeeText('take a photo of this page')
        ->assertSeeText("Your login went to your grown-up's email", false)
        ->assertDontSeeText('A copy went', false)
        ->assertSeeText('your code becomes a secret')
        ->assertSeeText("I've written it down", false);

    $wizard->call('next')->assertSet('stage', 'chart')->assertSet('pin', '')->assertDontSeeText('4821')
        ->assertSee(route('diagnostic.start'), false);
})->group('scenario:CS-01');

it('creates no account when a child leaves before the last step', function () {
    Livewire::test(VoyageOnboarding::class)
        ->set('preferredName', 'Maya')->call('saveName')
        ->call('chooseClass', 4)
        ->set('boatName', 'Sea Star')->call('saveBoat');

    expect(User::count())->toBe(0);
})->group('scenario:CS-01');

it('works out the SEA year from the class', function () {
    expect(ChildSignup::seaYearFor(5, new DateTime('2026-12-11')))->toBe(2027)
        ->and(ChildSignup::seaYearFor(4, new DateTime('2026-12-11')))->toBe(2028)
        ->and(ChildSignup::seaYearFor(5, new DateTime('2027-06-01')))->toBe(2027)
        ->and(ChildSignup::seaYearFor(5, new DateTime('2027-09-01')))->toBe(2028);
})->group('scenario:CS-01');

it('keeps the child signed in on the device', function () {
    csWizard();

    expect(User::where('role', 'student')->first()->remember_token)->not->toBeNull();
    expect(Auth::viaRemember() || Auth::check())->toBeTrue();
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
    csWizard();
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

it('gives a pending child the whole app for 10 days, with a gentle reminder, but keeps crew chat closed', function () {
    expect(User::PENDING_GRACE_DAYS)->toBe(10);
    $child = csPendingChild(['pending_since' => now()->subDays(2)]);

    $this->actingAs($child)->get(route('student.voyage'))->assertOk()
        ->assertSeeText('Ask your grown-up to check their email and say yes')
        ->assertSeeText('8 days left');

    // Day 9 is still open; their live class is part of it.
    $this->actingAs(csPendingChild(['pending_since' => now()->subDays(9)]))->get(route('student.voyage'))->assertOk()
        ->assertSeeText('1 day left');
    $this->get(route('class.join'))->assertRedirect(route('student.voyage'));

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

it('suspends a pending child after 10 days until the grown-up confirms, keeping everything', function () {
    $child = csPendingChild(['pending_since' => now()->subDays(10)->subMinute()]);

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

it('dates the first bill to the end of the child\'s free days, and keeps the parent portal open', function () {
    $this->travelTo(now()->setDate(2026, 12, 11)->setTime(10, 0));
    $child = csPendingChild(['pending_since' => now()->subDays(3)]);
    expect($child->parent_id)->toBeNull();

    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    expect($guardian->first_bill_at)->toBeNull();

    app(ChildSignup::class)->confirm($child, $guardian);
    expect($guardian->fresh()->first_bill_at->toDateString())->toBe('2026-12-18'); // signed up 8 Dec + 10 days

    // Confirmed after the free days ran out: the bill falls today.
    $late = csPendingChild(['pending_since' => now()->subDays(14)]);
    $other = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    app(ChildSignup::class)->confirm($late, $other);
    expect($other->fresh()->first_bill_at->toDateString())->toBe('2026-12-11');

    $this->actingAs($guardian->fresh())->get(route('dashboard'))->assertRedirect();
    $this->actingAs($guardian->fresh())->get(route('guardian.dashboard'))->assertOk();
})->group('scenario:CS-11');

it('limits sign-ups per network and per grown-up email, and never shows the email back to the child', function () {
    $signup = app(ChildSignup::class);

    foreach (range(1, 3) as $i) {
        $signup->guardLimits("p{$i}@example.com", '10.0.0.1', 'guardianEmail');
    }
    expect(fn () => $signup->guardLimits('p4@example.com', '10.0.0.1', 'guardianEmail'))->toThrow(ValidationException::class);

    foreach (range(1, 5) as $i) {
        $signup->guardLimits('same@example.com', "10.0.1.{$i}", 'guardianEmail');
    }
    expect(fn () => $signup->guardLimits('same@example.com', '10.0.1.9', 'guardianEmail'))->toThrow(ValidationException::class);

    // Through the wizard: the fourth sign-up from one network is refused, with no account made.
    foreach (range(1, 3) as $i) {
        csWizard(['email' => "kid{$i}@example.com"]);
        Auth::logout();
    }
    csWizard(['email' => 'kid4@example.com'])->assertHasErrors('guardianEmail')->assertSet('stage', 'email');
    expect(User::where('guardian_email', 'kid4@example.com')->exists())->toBeFalse();

    $child = User::where('guardian_email', 'kid1@example.com')->first();
    $this->actingAs($child)->get(route('student.voyage'))->assertDontSee('kid1@example.com');
})->group('scenario:CS-12');

it('keeps the parent-first sign-up', function () {
    $this->get(route('register'))->assertOk();
})->group('scenario:CS-13');

it('puts the child\'s login, but never the PIN, in the grown-up\'s email', function () {
    // audit-r2 #21: the address is whatever the child typed, so the PIN stays out of it.
    csWizard();
    $child = User::where('role', 'student')->firstOrFail();

    $html = (new ChildSignupConfirmation($child, 'https://example.test/confirm', 'https://example.test/not-mine'))->render();

    expect($html)->toContain(ChildSignup::usernameOf($child))->not->toContain('4821')->toContain('we never email the secret code');
})->group('scenario:CS-01');

it('pre-selects the SEA year from the class the child chose, and lets the grown-up change it', function () {
    $this->travelTo(now()->setDate(2026, 12, 18));
    $child = app(ChildSignup::class)->create(['name' => 'Zara', 'standard' => 4, 'pin' => '2468', 'guardian_email' => 'mum@example.com']);

    $this->get(csConfirmUrl($child))->assertOk()
        ->assertSee('<option value="2028" selected', false)
        ->assertSee('<option value="2027"', false);
})->group('scenario:CS-18');

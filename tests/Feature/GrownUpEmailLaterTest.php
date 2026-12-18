<?php

// tests/Feature/GrownUpEmailLaterTest.php — CS-19..21: a child can add their grown-up's email later.

use App\Livewire\VoyageOnboarding;
use App\Mail\ChildSignupConfirmation;
use App\Models\User;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Livewire\Features\SupportTesting\Testable;
use Livewire\Livewire;

beforeEach(fn () => Mail::fake());

function gelWizardToEmail(): Testable
{
    return Livewire::test(VoyageOnboarding::class)
        ->set('preferredName', 'Tia')->call('saveName')
        ->call('chooseClass', 4)
        ->set('boatName', 'Gull')->call('saveBoat')
        ->call('savePin', '1357')
        ->assertSet('stage', 'email');
}

it('lets a child add their grown-up\'s email later and start sailing straight away', function () {
    $this->travelTo(now()->setDate(2026, 12, 18)->setTime(9, 0));

    $wizard = gelWizardToEmail()
        ->assertSeeText("I'll add it later", false)
        ->call('skipEmail')
        ->assertHasNoErrors()
        ->assertSet('stage', 'pass')
        ->assertSeeText('1357')
        ->assertSeeText("Add your grown-up's email soon", false)
        ->assertDontSeeText("Your login went to your grown-up's email", false);

    $child = User::where('role', 'student')->firstOrFail();
    expect($child->guardian_email)->toBeNull()
        ->and($child->isPendingConfirmation())->toBeTrue()
        ->and($child->pending_since->toDateString())->toBe('2026-12-18'); // the 10 days count from today
    $this->assertAuthenticatedAs($child);
    Mail::assertNothingSent();

    $wizard->call('next')->assertSet('stage', 'chart');
})->group('scenario:CS-19');

function gelChild(DateTimeInterface $pendingSince, ?string $email = null): User
{
    $child = User::factory()->create([
        'role' => 'student', 'name' => 'Tia', 'guardian_email' => $email,
        'onboarding_completed_at' => now(), 'welcomed_at' => now(), 'seen_guides' => ['orders', 'voyage'],
    ]);
    $child->forceFill(['pending_since' => $pendingSince])->save();

    return $child->fresh();
}

it('asks for the grown-up\'s email at most once before noon and once after noon, for the first two days', function () {
    $this->travelTo(now()->setDate(2026, 12, 18)->setTime(9, 0));
    $child = gelChild(now()->subHour());

    $this->actingAs($child)->get(route('student.voyage'))->assertOk()
        ->assertSee('data-grownup-ask', false)->assertSeeText("Who's your grown-up?", false)->assertSeeText('Later');
    $this->get(route('student.voyage'))->assertOk()->assertDontSee('data-grownup-ask', false);

    $this->travelTo(now()->setTime(14, 0));
    $this->get(route('student.voyage'))->assertOk()->assertSee('data-grownup-ask', false);
    $this->get(route('student.voyage'))->assertOk()->assertDontSee('data-grownup-ask', false);

    $this->travelTo(now()->addDay()->setTime(8, 0)); // day 2
    $this->get(route('student.voyage'))->assertOk()->assertSee('data-grownup-ask', false);

    // A child who already gave the email is never asked.
    $this->actingAs(gelChild(now()->subHour(), 'mum@example.com'))->get(route('student.voyage'))
        ->assertOk()->assertDontSee('data-grownup-ask', false);
})->group('scenario:CS-20');

it('takes the email from Smooth\'s ask and sends the confirmation', function () {
    $child = gelChild(now()->subHour());

    $this->actingAs($child)->post(route('student.grownup.store'), ['guardian_email' => 'Mum@Example.com'])
        ->assertRedirect(route('student.voyage'));

    expect($child->fresh()->guardian_email)->toBe('mum@example.com');
    Mail::assertSent(ChildSignupConfirmation::class, fn ($mail) => $mail->hasTo('mum@example.com') && ! $mail->isReminder);
    $this->get(route('student.voyage'))->assertOk()->assertDontSee('data-grownup-ask', false);
})->group('scenario:CS-20');

it('holds the child on the grown-up\'s email screen from the third day, every time, until they add it', function () {
    $this->travelTo(now()->setDate(2026, 12, 20)->setTime(8, 0));
    $child = gelChild(now()->setDate(2026, 12, 18)->setTime(17, 0)); // signed up two days ago: day 3

    $this->actingAs($child)->get(route('student.voyage'))->assertRedirect(route('student.grownup'));
    $this->get(route('student.voyage'))->assertRedirect(route('student.grownup'));
    $this->get(route('class.join'))->assertRedirect(route('student.grownup'));
    $this->get(route('student.grownup'))->assertOk()
        ->assertSeeText("Who's your grown-up?", false)
        ->assertDontSeeText('Later');

    $this->post(route('student.grownup.store'), ['guardian_email' => 'not-an-email'])->assertSessionHasErrors('guardian_email');
    expect($child->fresh()->guardian_email)->toBeNull();

    $this->post(route('student.grownup.store'), ['guardian_email' => 'dad@example.com'])->assertRedirect(route('student.voyage'));
    Mail::assertSent(ChildSignupConfirmation::class, fn ($mail) => $mail->hasTo('dad@example.com'));
    $this->actingAs($child->fresh())->get(route('student.voyage'))->assertOk();

    // Still on day 2 the child can carry on without it.
    $this->actingAs(gelChild(now()->subDay()))->get(route('student.voyage'))->assertOk();
})->group('scenario:CS-21');

it('keeps to the CS-12 email limit when a held child adds their grown-up\'s email', function () {
    $child = gelChild(now()->subDays(3));
    foreach (range(1, ChildSignup::EMAILS_PER_ADDRESS) as $i) {
        RateLimiter::hit(ChildSignup::emailLimitKey('busy@example.com'), 86400);
    }

    $this->actingAs($child)->post(route('student.grownup.store'), ['guardian_email' => 'busy@example.com'])
        ->assertSessionHasErrors('guardian_email');
    Mail::assertNothingSent();
})->group('scenario:CS-21');

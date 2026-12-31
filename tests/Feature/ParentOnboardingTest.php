<?php

use App\Livewire\GuardianAccount;
use App\Livewire\GuardianDashboard;
use App\Livewire\ParentOnboarding;
use App\Mail\ChildAccountCreated;
use App\Models\CoParent;
use App\Models\GuardianProfile;
use App\Models\StudentJourney;
use App\Models\User;
use App\Services\Guardian\GuardianActionList;
use App\Services\Onboarding\ChildSignup;
use App\Services\Pacing\RoadmapGenerator;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;
use Livewire\Features\SupportLockedProperties\CannotUpdateLockedPropertyException;
use Livewire\Livewire;

function pwNewGuardian(array $attrs = []): User
{
    return User::factory()->create($attrs + ['role' => 'guardian', 'name' => 'Maria Thomas', 'email_verified_at' => now()]);
}

/** Walk a new parent through the required screens: name, who, one child. */
function pwRequired(User $guardian, string $child = 'Kemar', int $standard = 5)
{
    return Livewire::actingAs($guardian)->test(ParentOnboarding::class)
        ->set('parentName', 'Maria')
        ->call('saveName')
        ->call('chooseRelationship', 'mother')
        ->call('saveRelationship')
        ->call('chooseCount', 1)
        ->set('childName', $child)
        ->call('chooseStandard', $standard)
        ->call('saveChild');
}

// ── PW-01 ────────────────────────────────────────────────────────────────

it('gives a guardian one profile, with the relationship vocabulary shared by co-parents', function () {
    $profile = GuardianProfile::factory()->create(['relationship' => 'grandparent']);

    expect($profile->user->guardianProfile->is($profile))->toBeTrue()
        ->and(GuardianProfile::relationshipLabel('grandparent'))->toBe('Grandparent')
        ->and(GuardianProfile::relationshipLabel('aunt_uncle'))->toBe('Aunt or uncle')
        // Older co-parent rows hold free text — still readable as typed.
        ->and(GuardianProfile::relationshipLabel('Stepdad'))->toBe('Stepdad')
        ->and(GuardianProfile::relationshipLabel('other', 'Godmother'))->toBe('Godmother');

    $guardian = pwNewGuardian();
    CoParent::create(['guardian_id' => $guardian->id, 'name' => 'Marcus', 'email' => 'm@example.com', 'relationship' => 'father', 'status' => 'invited', 'invited_at' => now()]);
    expect(GuardianProfile::relationshipLabel($guardian->coParents()->first()->relationship))->toBe('Dad');
})->group('scenario:PW-01');

// ── PW-02 ────────────────────────────────────────────────────────────────

it('sends a new parent from sign-up into the wizard, and Home holds them there until the required screens are done', function () {
    $this->post('/register', [
        'name' => 'New Parent',
        'email' => 'new.parent@example.com',
        'phone' => '+18685551234',
        'password' => 'password',
        'password_confirmation' => 'password',
        'age_attestation' => true,
        'terms' => '1',
    ])->assertRedirect(route('parent.onboard', ['step' => 'name']));

    $guardian = User::where('email', 'new.parent@example.com')->first();
    $guardian->forceFill(['email_verified_at' => now()])->save();

    // A Google sign-up lands on /dashboard → Home, which sends a parent with no child to the wizard.
    $this->actingAs($guardian)->get(route('guardian.dashboard'))->assertRedirect(route('parent.onboard'));
    $this->actingAs($guardian)->get(route('parent.onboard'))->assertOk()
        ->assertSeeText('What should we call you?')
        ->assertSee('smooth.webp', false);

    pwRequired($guardian);
    expect($guardian->fresh()->needsParentOnboarding())->toBeFalse();
    $this->actingAs($guardian->fresh())->get(route('guardian.dashboard'))->assertOk();
})->group('scenario:PW-02');

it('never forces a parent who had a child before the wizard existed', function () {
    $guardian = pwNewGuardian();
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);

    expect($guardian->needsParentOnboarding())->toBeFalse();
    $this->actingAs($guardian)->get(route('guardian.dashboard'))->assertOk();
})->group('scenario:PW-02');

// ── PW-03 ────────────────────────────────────────────────────────────────

it('requires a name and who you are, saves each step, and resumes at the furthest step', function () {
    $guardian = pwNewGuardian(['name' => 'Maria']);

    Livewire::actingAs($guardian)->test(ParentOnboarding::class)
        ->assertSet('stage', 'name')
        ->set('parentName', '')
        ->call('saveName')
        ->assertHasErrors('parentName')
        ->set('parentName', 'Maria')
        ->set('salutation', 'Ms Thomas')
        ->call('saveName')
        ->assertSet('stage', 'who')
        ->call('saveRelationship')
        ->assertHasErrors('relationship')
        ->call('chooseRelationship', 'other')
        ->call('saveRelationship')
        ->assertHasErrors('relationshipOther')
        ->set('relationshipOther', 'Godmother')
        ->call('saveRelationship')
        ->assertSet('stage', 'count');

    $profile = $guardian->fresh()->guardianProfile;
    expect($profile->salutation)->toBe('Ms Thomas')
        ->and($profile->relationship)->toBe('other')
        ->and($profile->relationship_other)->toBe('Godmother')
        ->and($profile->onboarding_furthest)->toBe('count');

    // Next visit: straight back to the furthest step; the address can't jump ahead of it.
    Livewire::actingAs($guardian->fresh())->test(ParentOnboarding::class)->assertSet('stage', 'count');
    Livewire::actingAs($guardian->fresh())->withQueryParams(['step' => 'rhythm'])->test(ParentOnboarding::class)->assertSet('stage', 'count');
})->group('scenario:PW-03');

// ── PW-04 ────────────────────────────────────────────────────────────────

it('makes each child login from a first name and a Standard, with the SEA year from the class', function () {
    $guardian = pwNewGuardian();

    $wizard = Livewire::actingAs($guardian)->test(ParentOnboarding::class)
        ->set('parentName', 'Maria')->call('saveName')
        ->call('chooseRelationship', 'father')->call('saveRelationship')
        ->call('chooseCount', 2)
        ->assertSet('stage', 'child-0')
        ->call('saveChild')
        ->assertHasErrors(['childName', 'childStandard'])
        ->set('childName', 'Kemar')->call('chooseStandard', 5)
        ->assertSeeText('SEA in '.ChildSignup::seaYearFor(5))
        ->assertSeeText('SEA '.ChildSignup::seaYearFor(3))   // fix pass: every Standard card shows its SEA year
        ->call('choosePronoun', 'he')
        ->call('saveChild')
        ->assertSet('stage', 'goals-0');

    expect($guardian->fresh()->needsParentOnboarding())->toBeTrue(); // the second child is still to come

    $wizard->call('skip')->call('skip')
        ->assertSet('stage', 'child-1')
        ->set('childName', 'Aaliyah')->call('chooseStandard', 4)->call('saveChild');

    $kids = $guardian->students()->orderBy('id')->get();
    expect($kids)->toHaveCount(2)
        ->and($kids[0]->target_sea_year)->toBe(ChildSignup::seaYearFor(5))
        ->and($kids[1]->target_sea_year)->toBe(ChildSignup::seaYearFor(4))
        ->and($kids[0]->guardian_intake['pronoun'])->toBe('he')
        ->and($kids[0]->child_password_enc)->not->toBeEmpty()
        ->and($kids[0]->known_weak_areas)->toBe([])
        ->and($guardian->fresh()->needsParentOnboarding())->toBeFalse();
})->group('scenario:PW-04');

// ── PW-05 ────────────────────────────────────────────────────────────────

it('keeps up to three goals and subject-level worries on the child, and never asks strand weak areas', function () {
    $guardian = pwNewGuardian();

    pwRequired($guardian)
        ->assertSet('stage', 'goals-0')
        ->assertDontSeeText('Fractions')
        ->call('toggleGoal', 'maths')->call('toggleGoal', 'confidence')->call('toggleGoal', 'habit')->call('toggleGoal', 'holidays')
        ->assertSet('goals', ['maths', 'confidence', 'habit'])
        ->call('saveGoals')
        ->assertSet('stage', 'worries-0')
        ->call('answerWorry', 'sea_anxiety', 'yes')
        ->call('answerWorry', 'maths', 'sometimes')
        ->call('saveWorries')
        ->assertSet('stage', 'rhythm');

    $intake = $guardian->students()->first()->guardian_intake;
    expect($intake['goals'])->toBe(['maths', 'confidence', 'habit'])
        ->and($intake['worries'])->toBe(['sea_anxiety' => 'yes', 'maths' => 'sometimes'])
        ->and($guardian->students()->first()->known_weak_areas)->toBe([]);
})->group('scenario:PW-05');

// ── PW-06 ────────────────────────────────────────────────────────────────

it('turns the study rhythm into the plan minutes (within the guided-time cap) and the child reminder', function () {
    $guardian = pwNewGuardian();
    $wizard = pwRequired($guardian)->call('skip')->call('skip')->assertSet('stage', 'rhythm');

    $child = $guardian->students()->first();
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => today(), 'exam_date' => today()->addMonths(8)]);

    $wizard->call('chooseWindow', 'evening')->call('chooseMinutes', 45)->call('chooseDevice', 'shared')->call('saveRhythm')
        ->assertSet('stage', 'updates');

    $child->refresh();
    expect($child->reminder_time)->toBe('18:30')
        ->and($child->studentJourney->daily_minutes)->toBe(45)
        ->and($child->guardian_intake['device'])->toBe('shared');
})->group('scenario:PW-06');

it('starts a plan made later with the study minutes the parent chose', function () {
    $guardian = pwNewGuardian();
    pwRequired($guardian)->call('skip')->call('skip')->call('chooseMinutes', 30)->call('saveRhythm');

    $child = $guardian->students()->first();
    app(RoadmapGenerator::class)->generate($child);

    expect($child->fresh()->studentJourney->daily_minutes)->toBe(30);
})->group('scenario:PW-06');

// ── PW-07 ────────────────────────────────────────────────────────────────

it('stores how the parent wants updates — channels, cadence, quiet hours — and needs a number for WhatsApp', function () {
    // M1: WhatsApp is only offered once a sender exists.
    config(['services.whatsapp.enabled' => true]);
    $guardian = pwNewGuardian();

    // H2: a new parent starts with what they get today — the app and email, daily check-in + weekly digest (M2).
    pwRequired($guardian)->call('skip')->call('skip')->call('skip')
        ->assertSet('stage', 'updates')
        ->assertSet('channels', ['push', 'email'])
        ->assertSet('frequency', GuardianProfile::DIGEST_DAILY)
        ->assertSeeText('Your phone will ask to allow alerts')
        ->call('toggleChannel', 'whatsapp')
        ->call('chooseFrequency', 'weekly')
        ->set('quietStart', '20:30')
        ->call('saveUpdates')
        ->assertHasErrors('phone')
        ->set('phone', '+1 868 555 1234')
        ->call('saveUpdates')
        ->assertHasNoErrors()
        ->assertSet('stage', 'plan');

    $guardian->refresh();
    expect($guardian->guardianProfile->update_channels)->toBe(['push', 'email', 'whatsapp'])
        ->and($guardian->guardianProfile->digest_frequency)->toBe('weekly')
        ->and($guardian->phone)->toBe('+18685551234')
        ->and($guardian->quiet_hours_start)->toBe('20:30')
        ->and($guardian->quiet_hours_end)->toBe('07:00')
        ->and($guardian->push_opt_out)->toBeFalse();
})->group('scenario:PW-07');

// ── PW-08 ────────────────────────────────────────────────────────────────

it('lets optional steps be skipped, then shows Finish setup in Needs you until done, snoozed 14 days by Not now', function () {
    $guardian = pwNewGuardian();
    pwRequired($guardian)->call('skip')->call('skip')->call('skip')->call('skip')->assertSet('stage', 'plan');

    $guardian = $guardian->fresh();
    expect(app(GuardianActionList::class)->setup($guardian)['title'])->toBe('Finish setup · 1 of 5');

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        ->assertSeeText('Finish setup · 1 of 5')
        ->call('snoozeSetup')
        ->assertDontSeeText('Finish setup');

    Carbon::setTestNow(now()->addDays(15));
    Livewire::actingAs($guardian->fresh())->test(GuardianDashboard::class)->assertSeeText('Finish setup · 1 of 5');
})->group('scenario:PW-08');

it('cannot skip a required screen', function () {
    Livewire::actingAs(pwNewGuardian())->test(ParentOnboarding::class)
        ->call('skip')->assertSet('stage', 'name');
})->group('scenario:PW-08');

// ── PW-09 ────────────────────────────────────────────────────────────────

it('offers an existing parent the short catch-up from Needs you — who you are, goals, updates — then Home', function () {
    $guardian = pwNewGuardian();
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Zoe Lee']);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->assertSeeText('Tell us about you');

    Livewire::actingAs($guardian)->test(ParentOnboarding::class)
        ->assertSet('catchUp', true)
        ->assertSet('stage', 'who')
        ->assertSeeText('Who are you to Zoe?')
        ->call('chooseRelationship', 'mother')->call('saveRelationship')
        ->assertSet('stage', 'goals-0')
        ->call('toggleGoal', 'reading_writing')->call('saveGoals')
        ->assertSet('stage', 'updates')
        ->call('saveUpdates')
        ->assertRedirect(route('guardian.dashboard'));

    expect($child->fresh()->guardian_intake['goals'])->toBe(['reading_writing']);
    Livewire::actingAs($guardian->fresh())->test(GuardianDashboard::class)
        ->assertDontSeeText('Tell us about you')
        ->assertDontSeeText('Finish setup');
})->group('scenario:PW-09');

// ── PW-10 ────────────────────────────────────────────────────────────────

it('ends with Smooth summing up the plan, then the child login, then Home', function () {
    $guardian = pwNewGuardian();
    pwRequired($guardian)->call('toggleGoal', 'maths')->call('saveGoals')->call('skip')->call('skip')->call('skip')
        ->assertSet('stage', 'plan')
        ->assertSeeText('Your plan, Maria')
        ->assertSeeText('Kemar')
        ->assertSeeText('Catch up in Maths')
        ->call('next')
        ->assertSet('stage', 'login')
        ->assertSeeText('Hand over the login')
        ->call('finish')
        ->assertRedirect(route('guardian.dashboard'));
})->group('scenario:PW-10');

// ── Fix pass (2026-12-30) ────────────────────────────────────────────────

it('refuses a tampered child count and never makes more than three logins in the wizard', function () {
    $guardian = pwNewGuardian();

    // H1: the count is locked — the client cannot set it.
    expect(fn () => Livewire::actingAs($guardian)->test(ParentOnboarding::class)->set('childCount', 50))
        ->toThrow(CannotUpdateLockedPropertyException::class);

    // Even with the guardian already at the cap, a new child screen makes nothing.
    $guardian = pwNewGuardian();
    User::factory()->count(3)->create(['role' => 'student', 'parent_id' => $guardian->id]);
    GuardianProfile::factory()->create(['user_id' => $guardian->id, 'children_planned' => 3, 'onboarding_furthest' => 'child-2', 'answered' => []]);
    Livewire::actingAs($guardian)->withQueryParams(['step' => 'child-2'])->test(ParentOnboarding::class)
        ->assertSet('childCount', 3);
    expect(collect(Livewire::actingAs($guardian)->test(ParentOnboarding::class)->instance()->stages())->filter(fn ($s) => str_starts_with($s, 'child-'))->count())->toBe(3)
        ->and($guardian->students()->count())->toBe(3);
})->group('scenario:PW-04');

it('holds the child login mail until the parent email is verified, then sends it', function () {
    Mail::fake();
    $guardian = pwNewGuardian(['email_verified_at' => null]);

    pwRequired($guardian);
    $child = $guardian->students()->first();
    Mail::assertNothingSent();
    expect($child->guardian_intake['login_mail_held'] ?? false)->toBeTrue();

    $code = $guardian->fresh()->generateEmailVerificationCode();
    expect($guardian->fresh()->verifyEmailCode($code))->toBeTrue();

    Mail::assertSent(ChildAccountCreated::class, fn ($m) => $m->hasTo($guardian->email));
    expect($child->fresh()->guardian_intake['login_mail_held'] ?? false)->toBeFalse();
})->group('scenario:PW-04');

it('validates the pronoun and keeps the surname when the parent gives a first name', function () {
    $guardian = pwNewGuardian();
    pwRequired($guardian);
    expect($guardian->fresh()->name)->toBe('Maria Thomas');

    // L1: only the offered pronouns are kept. (fresh(): each request loads the profile anew.)
    $guardian = $guardian->fresh();
    Livewire::actingAs($guardian)->test(ParentOnboarding::class)
        ->set('stage', 'child-0')
        ->assertSet('stage', 'child-0')
        ->set('childPronoun', 'robot')
        ->call('saveChild')
        ->assertHasErrors('childPronoun');

    // L3: a new first name keeps the surname.
    Livewire::actingAs($guardian)->test(ParentOnboarding::class)
        ->set('stage', 'name')
        ->set('parentName', 'Mia')->call('saveName');
    expect($guardian->fresh()->name)->toBe('Mia Thomas');
})->group('scenario:PW-03');

it('never turns off app notifications or quiet hours for an existing parent who saves without changing them', function () {
    $guardian = pwNewGuardian(['push_opt_out' => false, 'quiet_hours_start' => null, 'quiet_hours_end' => null]);
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);

    // Catch-up: who → goals → updates, saved as shown.
    Livewire::actingAs($guardian)->test(ParentOnboarding::class)
        ->call('chooseRelationship', 'father')->call('saveRelationship')
        ->call('skip')
        ->assertSet('stage', 'updates')
        ->assertSet('channels', ['push', 'email'])
        ->assertSet('quietStart', '')
        ->call('saveUpdates')
        ->assertHasNoErrors();

    $guardian->refresh();
    expect($guardian->push_opt_out)->toBeFalse()
        ->and($guardian->quiet_hours_start)->toBeNull()
        ->and($guardian->quiet_hours_end)->toBeNull();

    // Family → Updates, saved with no change: same.
    $other = pwNewGuardian(['push_opt_out' => false, 'quiet_hours_start' => '22:00', 'quiet_hours_end' => '06:30']);
    Livewire::actingAs($other)->test(GuardianAccount::class)
        ->assertSet('channels', ['push', 'email'])
        ->call('saveUpdates')->assertHasNoErrors();
    $other->refresh();
    expect($other->push_opt_out)->toBeFalse()
        ->and($other->quiet_hours_start)->toBe('22:00')
        ->and($other->quiet_hours_end)->toBe('06:30');
})->group('scenario:PW-07');

it('hides WhatsApp until a sender exists and needs at least one channel', function () {
    $guardian = pwNewGuardian();

    pwRequired($guardian)->call('skip')->call('skip')->call('skip')
        ->assertDontSeeText('WhatsApp')
        ->call('toggleChannel', 'whatsapp')
        ->assertSet('channels', ['push', 'email'])
        ->call('toggleChannel', 'push')->call('toggleChannel', 'email')
        ->call('saveUpdates')
        ->assertHasErrors('channels');
})->group('scenario:PW-07');

it('holds a mid-wizard parent on the wizard from every parent tab', function () {
    $guardian = pwNewGuardian();

    // Polish pass: the account page too — it is a parent tab like the others.
    foreach (['guardian.dashboard', 'guardian.progress', 'guardian.class', 'guardian.family', 'guardian.account'] as $route) {
        $this->actingAs($guardian)->get(route($route))->assertRedirect(route('parent.onboard'));
    }

    // Once the required screens are done, the account opens.
    pwRequired($guardian);
    $this->actingAs($guardian->fresh())->get(route('guardian.account'))->assertOk();
})->group('scenario:PW-02');

it('makes the wizard\'s Skip a full tap target', function () {
    $html = $this->actingAs(pwNewGuardian())->get(route('parent.onboard'))->assertOk()->getContent();

    expect($html)->toContain('.pw-skip { min-height:44px; min-width:48px;');
})->group('scenario:PW-08');

it('lets a parent sign out from the middle of the wizard', function () {
    $this->actingAs(pwNewGuardian())->get(route('parent.onboard'))->assertOk()
        ->assertSee('action="'.route('logout').'"', false)
        ->assertSee('Sign out');
})->group('scenario:PW-02');

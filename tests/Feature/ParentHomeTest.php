<?php

use App\Livewire\GuardianAccount;
use App\Livewire\GuardianClass;
use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianFamily;
use App\Livewire\GuardianLearningControls;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Guardian\ChildContext;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

uses(RefreshDatabase::class);

function phGuardian(array $attrs = []): User
{
    return User::factory()->create(['role' => 'guardian'] + $attrs);
}

function phChild(User $guardian, string $name = 'Maya Lewis'): User
{
    return User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => $name]);
}

/** A child with a running plan: journey started four weeks ago, exam well ahead, two topics mastered, one inferred. */
function phActiveChild(User $guardian, string $name = 'Maya Lewis'): User
{
    $child = phChild($guardian, $name);
    StudentJourney::create([
        'student_id' => $child->id,
        'journey_start' => Carbon::today()->subWeeks(1)->toDateString(),
        'exam_date' => Carbon::today()->addWeeks(26)->toDateString(),
    ]);
    $a = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1, 'topic' => 'Fractions: Equivalent Fractions']);
    $b = SyllabusModule::factory()->create(['subject' => 'ELA', 'pacing_week' => 1, 'topic' => 'Grammar: Nouns']);
    $c = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 20, 'topic' => 'Geometry: Angles']);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $a->id, 'status' => 'mastered']);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $b->id, 'status' => 'mastered']);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $c->id, 'status' => 'inferred_mastered']);
    WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $a->id, 'week_start_date' => Carbon::today()->startOfWeek()->toDateString(), 'is_completed' => false]);

    return $child;
}

// ── PH-01 ────────────────────────────────────────────────────────────────

it('leads Home with one status sentence, this week, and one action', function () {
    $guardian = phGuardian();
    phActiveChild($guardian);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        ->assertSeeText('Maya is on track')
        ->assertSeeText('This week')
        ->assertSeeText('days')          // PU-03: the days tile
        ->assertSeeText('See progress')
        ->assertSeeText('1/1');          // PU-03: the topics tile (was "Topics · all done")
})->group('scenario:PH-01');

it('gives the parent app four tabs, with Class holding the live class and practice papers', function () {
    $guardian = phGuardian();
    $child = phActiveChild($guardian);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertOk()
        ->assertSee(route('guardian.class'))
        ->assertSeeText('Family')        // PU-04: Family replaced Settings in the nav
        ->assertDontSeeText('Settings')
        ->assertDontSeeText('Guardian Bridge');

    Livewire::actingAs($guardian)->test(GuardianClass::class)
        ->assertSee("Maya's class", false)
        ->assertSee(route('guardian.homework', $child))
        ->assertSee(route('guardian.past-papers', $child));
})->group('scenario:PH-01');

// ── PH-02 ────────────────────────────────────────────────────────────────

it('remembers the chosen child across every tab', function () {
    $guardian = phGuardian();
    phActiveChild($guardian, 'Alana Brown');
    $second = phActiveChild($guardian, 'Zoe Brown');

    $this->actingAs($guardian)
        ->get(route('guardian.child.select', ['child' => $second->id, 'to' => 'guardian.progress']))
        ->assertRedirect(route('guardian.progress'));

    expect(session(ChildContext::SESSION_KEY))->toBe($second->id);

    $this->get(route('guardian.dashboard'))->assertSeeText('Zoe is');
    $this->get(route('guardian.progress'))->assertSee("Zoe's progress", false);
    $this->get(route('guardian.class'))->assertSee("Zoe's class", false);
    // PU-04: pause and retake (the learning controls) moved from Settings to the child's Progress.
    $this->get(route('guardian.progress'))->assertSee("Zoe's learning", false);
})->group('scenario:PH-02');

it('shows child chips even for one child, with an add chip', function () {
    // PU-01 (2026-12-30) reverses "chips only for two or more": every family sees its child chip(s)
    // with a status dot, plus "+".
    $guardian = phGuardian();
    phActiveChild($guardian, 'Alana Brown');

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertSee('Choose a child', false)
        ->assertSee('aria-label="Add a child"', false);

    phActiveChild($guardian, 'Zoe Brown');
    $this->get(route('guardian.dashboard'))->assertSeeText('Zoe');
})->group('scenario:PH-02');

it('refuses to choose a child who belongs to another parent', function () {
    $guardian = phGuardian();
    phActiveChild($guardian);
    $stranger = phChild(phGuardian());

    $this->actingAs($guardian)
        ->get(route('guardian.child.select', ['child' => $stranger->id]))
        ->assertNotFound();
})->group('scenario:PH-02');

it('ignores an unknown destination and lands on Home', function () {
    $guardian = phGuardian();
    $child = phActiveChild($guardian);

    $this->actingAs($guardian)
        ->get(route('guardian.child.select', ['child' => $child->id, 'to' => 'admin.dashboard']))
        ->assertRedirect(route('guardian.dashboard'));
})->group('scenario:PH-02');

// ── PH-03 ────────────────────────────────────────────────────────────────

it('shows the same mastery count on Home and Progress, never counting inferred topics', function () {
    $guardian = phGuardian();
    phActiveChild($guardian);

    // PU-03/PU-06: Home's Road to SEA and Progress's ring agree; "being checked" now reads "confirming".
    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertSeeText('2 of 3 topics');

    $this->get(route('guardian.progress'))
        ->assertSeeText('2 of 3')
        ->assertSeeText('1 confirming')
        ->assertDontSeeText('being checked');
})->group('scenario:PH-03');

// ── PH-04 ────────────────────────────────────────────────────────────────

it('describes a new child as getting started, with no behind figure, plan or projection', function () {
    $guardian = phGuardian();
    phChild($guardian, 'Kai Joseph');
    SyllabusModule::factory()->count(5)->create(['subject' => 'Math', 'pacing_week' => 1]);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertOk()
        ->assertSeeText('Help Kai sign in')
        ->assertDontSeeText('is behind')
        ->assertDontSeeText('to catch up')
        ->assertDontSeeText('This week in brief')
        ->assertDontSeeText('2025');

    $this->get(route('guardian.progress'))
        ->assertDontSeeText('Catch-up plan')
        ->assertSeeText('Not enough answers yet to project fairly');
})->group('scenario:PH-04');

it('moves the plan deadline when the parent sets a new SEA year', function () {
    $guardian = phGuardian();
    $child = phActiveChild($guardian);
    $child->studentJourney->update(['exam_date' => Carbon::today()->subMonth()->toDateString()]);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))->assertSeeText('SEA date has passed');

    $year = (int) now()->year + 1;
    Livewire::actingAs($guardian)->test(GuardianFamily::class)
        ->set("children.{$child->id}.target_sea_year", (string) $year)
        ->call('saveChild', $child->id);

    expect(Carbon::parse($child->fresh()->studentJourney->exam_date)->year)->toBe($year);
})->group('scenario:PH-04');

// ── PH-05 ────────────────────────────────────────────────────────────────

it('shows learning state, pauses and resumes with a confirmation and a message', function () {
    $guardian = phGuardian();
    $child = phActiveChild($guardian);

    Livewire::actingAs($guardian)->test(GuardianLearningControls::class)
        ->assertSeeText('Learning is on')
        ->assertSeeHtml('wire:confirm="Pause')
        ->call('pauseJourney')
        ->assertSeeText('learning is paused. Streaks are frozen')
        ->assertSeeText('Paused');

    expect($child->fresh()->isPaused())->toBeTrue();

    Livewire::actingAs($guardian)->test(GuardianLearningControls::class)
        ->call('resumeJourney')
        ->assertSeeText('learning is back on');

    expect($child->fresh()->isPaused())->toBeFalse();
})->group('scenario:PH-05');

it('asks before a placement-check retake and confirms it', function () {
    $guardian = phGuardian();
    phActiveChild($guardian);

    Livewire::actingAs($guardian)->test(GuardianLearningControls::class)
        ->assertSeeHtml('wire:confirm="Start a new placement check')
        ->call('requestRetake')
        ->assertSeeText('A new placement check is ready')
        ->assertDispatched('retake-requested');
})->group('scenario:PH-05');

it('lets a parent save the profile without a phone number', function () {
    $guardian = phGuardian(['phone' => '+18685551234']);

    Livewire::actingAs($guardian)->test(GuardianAccount::class)
        ->set('phone', '')
        ->call('updateProfile')
        ->assertHasNoErrors();

    expect($guardian->fresh()->phone)->toBeNull();
})->group('scenario:PH-05');

it('shows billing from the account, not a placeholder', function () {
    $guardian = phGuardian(['plan' => 'free']);

    Livewire::actingAs($guardian)->test(GuardianAccount::class)
        ->assertSeeText('No paid plan yet')
        ->assertSeeText('Billing has not started')
        ->assertDontSeeText('None on file');
})->group('scenario:PH-05');

it('lets a Google sign-up set a password by email and delete by typing DELETE', function () {
    $guardian = phGuardian(['social_provider' => 'google']);

    Livewire::actingAs($guardian)->test(GuardianAccount::class)
        ->assertSeeText('Email me a link to set a password')
        ->assertDontSeeText('Current password')
        ->call('sendPasswordLink')
        ->assertSeeText('We emailed you a link')
        ->set('delete_confirm', 'nope')
        ->call('deleteAccount')
        ->assertHasErrors('delete_confirm')
        ->set('delete_confirm', 'DELETE')
        ->call('deleteAccount');

    expect(User::find($guardian->id))->toBeNull();
})->group('scenario:PH-05');

// ── PH-06 ────────────────────────────────────────────────────────────────

it('links each child to their login from Family, and leads the logins page with Show password', function () {
    $guardian = phGuardian();
    phActiveChild($guardian);

    Livewire::actingAs($guardian)->test(GuardianFamily::class)
        ->assertSeeText('Login and password')
        ->assertSee(route('guardian.children'));

    $this->actingAs($guardian)->get(route('guardian.children'))
        ->assertOk()
        ->assertSeeInOrder(['class="g-btn"><svg', 'Show password', 'g-btn g-btn-out', 'Reset password'], false);
})->group('scenario:PH-06');

// ── PH-07 ────────────────────────────────────────────────────────────────

it('redirects retired dashboard sections to their new homes', function (string $section, string $route) {
    $guardian = phGuardian();
    phActiveChild($guardian);

    $this->actingAs($guardian)
        ->get(route('guardian.dashboard', ['section' => $section]))
        ->assertRedirect(route($route));
})->with([
    'pace' => ['pace', 'guardian.progress'],
    'estimator' => ['estimator', 'guardian.progress'],
    'rewards' => ['rewards', 'guardian.account'],
])->group('scenario:PH-07');

it('keeps homework inside the parent app with a way back to Class', function () {
    $guardian = phGuardian();
    $child = phActiveChild($guardian);

    $this->actingAs($guardian)->get(route('guardian.homework', $child))
        ->assertOk()
        ->assertSee('hw--parent', false)
        ->assertSee(route('guardian.class'))
        ->assertSee('gb-botnav', false);
})->group('scenario:PH-07');

it('uses the AA text colours in the parent layout', function () {
    $guardian = phGuardian();
    phActiveChild($guardian);

    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        // PU-11 (2026-12-30): the Voyage palette — #4d6580 is 5.4:1 on the sea-tinted ground, 6.0:1 on white.
        ->assertSee('--ink-faint:#4d6580', false)
        ->assertSee('--warn:#9a4d0d', false)
        ->assertDontSee('--ink-faint:#6b8199', false);
})->group('scenario:PH-07');

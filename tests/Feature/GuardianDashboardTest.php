<?php

use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianLearningControls;
use App\Models\DiagnosticSession;
use App\Models\StudentJourney;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

uses(RefreshDatabase::class);

function gdSeedGuardianWithStudent(): array
{
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create([
        'role' => 'student',
        'parent_id' => $guardian->id,
    ]);

    StudentJourney::create([
        'student_id' => $student->id,
        'journey_start' => Carbon::today()->subWeeks(4)->toDateString(),
        'exam_date' => Carbon::today()->addWeeks(26)->toDateString(),
    ]);

    $math = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);
    $ela = SyllabusModule::factory()->create(['subject' => 'ELA',  'pacing_week' => 1]);

    return compact('guardian', 'student', 'math', 'ela');
}

it('renders the four Sunday answers for a guardian whose student has an active roadmap', function () {
    ['guardian' => $guardian, 'student' => $student, 'math' => $math] = gdSeedGuardianWithStudent();

    WeeklyTarget::create([
        'student_id' => $student->id,
        'module_id' => $math->id,
        'week_start_date' => Carbon::today()->startOfWeek()->toDateString(),
        'is_completed' => false,
    ]);

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        // PH redesign: one report answers all four — this week's target, pace, the verdict, writing.
        ->assertViewHas('report', fn ($r) => $r['week']['topics_total'] === 1
            && $r['week']['topics_done'] === 0
            && is_int($r['pace']['topics_behind'])
            && $r['headline'] !== '' && $r['action'] !== null
            && array_key_exists('writing', $r));
})->group('scenario:GD-01');

it('reports the target as completed when every current-week module row is done', function () {
    ['guardian' => $guardian, 'student' => $student, 'math' => $math, 'ela' => $ela] = gdSeedGuardianWithStudent();

    foreach ([$math, $ela] as $module) {
        WeeklyTarget::create([
            'student_id' => $student->id,
            'module_id' => $module->id,
            'week_start_date' => Carbon::today()->startOfWeek()->toDateString(),
            'is_completed' => true,
        ]);
    }

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertViewHas('report', fn ($r) => $r['week']['topics_done'] === 2 && $r['week']['topics_total'] === 2)
        ->assertSeeText('2/2');   // PU-03: the topics tile (was "Topics · all done")
})->group('scenario:GD-01');

it('surfaces the pace-warning flag from the student journey', function () {
    ['guardian' => $guardian, 'student' => $student] = gdSeedGuardianWithStudent();

    StudentJourney::where('student_id', $student->id)->update([
        'pace_status' => 'warning',
        'weeks_behind' => 5,
    ]);

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertViewHas('report', fn ($r) => $r['pace']['weeks_behind'] === 5);
})->group('scenario:GD-01');

it('renders the four honest answers on the guardian dashboard screen', function () {
    ['guardian' => $guardian, 'student' => $student, 'math' => $math] = gdSeedGuardianWithStudent();

    WeeklyTarget::create([
        'student_id' => $student->id,
        'module_id' => $math->id,
        'week_start_date' => Carbon::today()->startOfWeek()->toDateString(),
        'is_completed' => false,
    ]);

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertSeeText('This week')        // the target
        ->assertSeeText('0/1')              // PU-03: the topics tile
        ->assertSeeText('Road to SEA')      // position (was the "Topics mastered" card)
        ->assertSeeText('See ');            // the one next action
})->group('scenario:GD-01');

// GD-07 — the dashboard is headed by the child it is about.
it('heads the dashboard with the child name and the week it covers', function () {
    ['guardian' => $guardian, 'student' => $student] = gdSeedGuardianWithStudent();

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertSeeText(explode(' ', $student->name)[0])   // names the child (first name, audit r2 N15)
        ->assertSeeText('This week')                        // PU-03: the week is the three tiles…
        ->assertSeeText(now()->startOfWeek()->format('j M').'–'.now()->endOfWeek()->format('j M'));   // …dated Mon–Sun (L6)
})->group('scenario:GD-07');

it('lets a guardian with more than one student switch between them', function () {
    ['guardian' => $guardian] = gdSeedGuardianWithStudent();
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Second Niece']);

    $second = User::where('name', 'Second Niece')->first();

    // PH-02: the switcher is the child chips in the top bar, on every page.
    $this->actingAs($guardian)->get(route('guardian.dashboard'))
        ->assertSeeText('Second')
        ->assertSee(route('guardian.child.select', ['child' => $second->id, 'to' => 'guardian.dashboard']), false);
})->group('scenario:GD-07');

// GD-11 — every pace figure is labelled so it cannot be misread.
it('labels the pace figures so they cannot be misread', function () {
    ['guardian' => $guardian] = gdSeedGuardianWithStudent();

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertSeeText('topics')           // PU-03: each number carries its label, in parent words
        ->assertSeeText('days')
        ->assertDontSeeText('modules');
})->group('scenario:GD-11');

/**
 * GD-09 — the dashboard is where the guardian acts: she can pause or resume the
 * journey, grant a reward, and request a diagnostic retake, all from here. These
 * controls live in the honest layer and are never shown to the child.
 */
it('lets the guardian pause and resume the journey from the dashboard', function () {
    ['guardian' => $guardian, 'student' => $student] = gdSeedGuardianWithStudent();

    Livewire::actingAs($guardian)
        ->test(GuardianLearningControls::class)   // PH-05: the controls live in Settings
        ->call('pauseJourney')
        ->assertDispatched('journey-paused');

    expect($student->fresh()->isPaused())->toBeTrue();

    Livewire::actingAs($guardian)
        ->test(GuardianLearningControls::class)
        ->call('resumeJourney')
        ->assertDispatched('journey-resumed');

    expect($student->fresh()->isPaused())->toBeFalse();
})->group('scenario:GD-09');

it('lets the guardian request a diagnostic retake from the dashboard', function () {
    ['guardian' => $guardian, 'student' => $student] = gdSeedGuardianWithStudent();

    Livewire::actingAs($guardian)
        ->test(GuardianLearningControls::class)
        ->call('requestRetake')
        ->assertDispatched('retake-requested');

    expect(
        DiagnosticSession::where('student_id', $student->id)
            ->where('status', 'in_progress')->exists()
    )->toBeTrue();
})->group('scenario:GD-09');

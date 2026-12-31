<?php

use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianProgress;
use App\Models\PracticeAttempt;
use App\Models\StudentJourney;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WritingSubmission;
use App\Services\Motivation\StreakEconomyService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

uses(RefreshDatabase::class);

function gdOverviewGuardian(): array
{
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);

    StudentJourney::create([
        'student_id' => $student->id,
        'journey_start' => Carbon::today()->subWeeks(4)->toDateString(),
        'exam_date' => Carbon::today()->addDays(120)->toDateString(),
    ]);

    SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);
    SyllabusModule::factory()->create(['subject' => 'ELA', 'pacing_week' => 1]);

    return compact('guardian', 'student');
}

it('heads the dashboard with the exam date and a days-to-exam countdown', function () {
    ['guardian' => $guardian] = gdOverviewGuardian();

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertViewHas('report', fn ($r) => is_int($r['exam']['days']) && $r['exam']['days'] > 0 && $r['exam']['label'] !== '')
        ->assertSeeText('120 days');   // PU-03: the countdown badge on the Road to SEA (was the "SEA exam" row)
})->group('scenario:GD-01');

it('builds a trajectory of mastery against the required-pace plan', function () {
    ['guardian' => $guardian] = gdOverviewGuardian();

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        // PH redesign: one report — mastery against the whole syllabus, plus topics behind the child's own pace.
        ->assertViewHas('report', fn ($r) => $r['mastery']['total'] === 2
            && $r['mastery']['mastered'] >= 0 && $r['mastery']['mastered'] <= $r['mastery']['total']
            && is_int($r['pace']['topics_behind']))
        ->assertSeeText('Road to SEA');   // PU-03: the trajectory is the Road to SEA track
})->group('scenario:GD-01');

it('leads with a plain-language readiness verdict before any raw count', function () {
    ['guardian' => $guardian] = gdOverviewGuardian();

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertViewHas('report', fn ($r) => $r['headline'] !== '' && $r['detail'] !== '')
        ->assertSeeInOrder(['id="hero-h"', 'Road to SEA'], false);
})->group('scenario:GD-11');

it('lazily loads the exam agent guardian briefing without a stored streak in the readiness area', function () {
    ['guardian' => $guardian, 'student' => $student] = gdOverviewGuardian();
    // PH-04: the weekly note waits for evidence — give the child enough answers to earn one.
    PracticeAttempt::factory()->count(12)->create(['student_id' => $student->id]);

    // The LlmService falls back to a graceful string in tests (no network), so this
    // is deterministic and never hits the model.
    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertSet('aiSummaryLoaded', false)
        ->call('loadAiSummary')
        ->assertSet('aiSummaryLoaded', true)
        ->assertSet('aiSummary', fn ($s) => is_string($s) && $s !== '');
})->group('scenario:GD-01');

it('reports this week\'s activity as plain data for the parent', function () {
    ['guardian' => $guardian, 'student' => $student] = gdOverviewGuardian();

    // PH-01: parents see days active and questions answered, not the child's game streak.
    PracticeAttempt::factory()->count(3)->create(['student_id' => $student->id, 'is_correct' => true]);

    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertViewHas('report', fn ($r) => $r['week']['days_active'] === 1 && $r['week']['questions'] === 3 && $r['week']['correct_pct'] === 100);
})->group('scenario:GD-01');

it('keeps the readiness and pace sections free of celebration styling', function () {
    ['guardian' => $guardian, 'student' => $student] = gdOverviewGuardian();

    StudentStreak::create([
        'student_id' => $student->id,
        'type' => StreakEconomyService::MASTER_STREAK,
        'count' => 30,
        'last_activity_date' => Carbon::today()->toDateString(),
    ]);

    // GD-05: no motivational styling leaks into the honest layer even when the
    // consistency panel reports counts.
    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertSeeText('This week')
        ->assertDontSee('🔥')
        ->assertDontSee('🎉');
})->group('scenario:GD-05');

it('is a tabbed app: old sections redirect to the tab that now holds them', function () {
    ['guardian' => $guardian] = gdOverviewGuardian();

    // PH-07: the pace calendar and the estimator now live on Progress.
    Livewire::actingAs($guardian)
        ->withQueryParams(['section' => 'pace'])
        ->test(GuardianDashboard::class)
        ->assertRedirect(route('guardian.progress'));

    Livewire::actingAs($guardian)
        ->test(GuardianProgress::class)
        ->assertSeeText('The year ahead')   // PU-05: the regrouped Progress
        ->assertSeeText('Estimate');
})->group('scenario:GD-13');

it('shows when progress was last recalculated', function () {
    ['guardian' => $guardian, 'student' => $student] = gdOverviewGuardian();

    StudentJourney::where('student_id', $student->id)
        ->update(['pace_recalculated_at' => now()->subDay()]);

    // PU-03: method notes left Home; "Plan checked" now sits in Progress's "How we work this out".
    Livewire::actingAs($guardian)
        ->test(GuardianDashboard::class)
        ->assertViewHas('report', fn ($r) => $r['updated_at'] !== null)
        ->assertDontSeeText('Plan checked');
    Livewire::actingAs($guardian)->test(GuardianProgress::class)->assertSeeText('Plan checked');
})->group('scenario:GD-14');

it('renders the writing feedback when did_well is a list of strengths', function () {
    // Regression: WritingSubmission casts did_well to an array; the dashboard echoed it
    // directly, so htmlspecialchars() got an array and the whole page 500'd for any
    // guardian whose child had a scored essay.
    ['guardian' => $guardian, 'student' => $student] = gdOverviewGuardian();

    WritingSubmission::factory()->create([
        'student_id' => $student->id,
        'did_well' => ['You used a vivid simile.', 'You built real suspense.'],
        'try_next' => 'Capitalise only proper nouns and sentence starts.',
        'scored_at' => now(),
    ]);

    // PU-03: the marker's notes moved from Home to Progress → Writing.
    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->assertOk();
    Livewire::actingAs($guardian)
        ->test(GuardianProgress::class)
        ->assertOk()
        ->assertSee('You used a vivid simile.')
        ->assertSee('You built real suspense.')
        ->assertSee('Capitalise only proper nouns');
})->group('scenario:GD-01');

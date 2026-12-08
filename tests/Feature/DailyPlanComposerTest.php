<?php

use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingPrompt;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Motivation\StreakEconomyService;
use Illuminate\Support\Carbon;

function dpcStudent(): User
{
    return User::factory()->create(['role' => 'student']);
}

function dpc(): DailyPlanComposer
{
    return app(DailyPlanComposer::class);
}

it('lists vocabulary, reading and map on a weekday with no writing prompt set', function () {
    $student = dpcStudent();
    $tuesday = Carbon::parse('2026-08-18');

    $plan = dpc()->forDay($student->id, $tuesday);

    expect(array_keys($plan->duties))->toEqualCanonicalizing(['morning_tide', 'map'])
        ->and($plan->duties)->not->toHaveKey('writing');
})->group('scenario:CO-02');

it('adds a writing duty every school day, Monday to Friday, and none at the weekend', function () {
    $student = dpcStudent();

    // A prompt exists this week, so writing is a real, completable duty (WR-08).
    WritingPrompt::create([
        'week_start_date' => Carbon::parse('2026-08-17')->toDateString(), // Monday of this week
        'title' => 'Prompt', 'prompt' => 'Write.', 'type' => 'narrative',
    ]);

    $wednesday = dpc()->forDay($student->id, Carbon::parse('2026-08-19'));
    $friday = dpc()->forDay($student->id, Carbon::parse('2026-08-21'));
    $tuesday = dpc()->forDay($student->id, Carbon::parse('2026-08-18'));
    $thursday = dpc()->forDay($student->id, Carbon::parse('2026-08-20'));
    $saturday = dpc()->forDay($student->id, Carbon::parse('2026-08-22'));

    expect($wednesday->is_writing_day)->toBeTrue()
        ->and($wednesday->duties)->toHaveKey('writing')
        ->and($friday->duties)->toHaveKey('writing')
        ->and($tuesday->duties)->toHaveKey('writing')
        ->and($thursday->duties)->toHaveKey('writing')
        ->and($saturday->is_writing_day)->toBeFalse()
        ->and($saturday->duties)->not->toHaveKey('writing');
})->group('scenario:CO-03', 'scenario:WR-06');

it('stands the weekend down to rest when she is on pace', function () {
    $student = dpcStudent();
    $saturday = Carbon::parse('2026-08-22'); // no weekly target => on pace

    $plan = dpc()->forDay($student->id, $saturday);

    expect($plan->is_writing_day)->toBeFalse()
        ->and($plan->duties)->toBe([]); // shore leave — nothing required
})->group('scenario:CO-08');

it('offers bounded catch-up on the weekend when she has fallen behind, never writing', function () {
    $student = dpcStudent();
    $module = SyllabusModule::factory()->create();

    // An unmet target for the current week (Monday 2026-08-17) => behind.
    WeeklyTarget::create([
        'student_id' => $student->id,
        'module_id' => $module->id,
        'week_start_date' => '2026-08-17',
        'is_completed' => false,
    ]);

    $saturday = Carbon::parse('2026-08-22');
    $plan = dpc()->forDay($student->id, $saturday);

    expect(array_keys($plan->duties))->toEqualCanonicalizing(['morning_tide', 'map'])
        ->and($plan->duties)->not->toHaveKey('writing');
})->group('scenario:CO-09');

it('completing every duty closes the day and extends the Voyage streak', function () {
    $student = dpcStudent();
    $wednesday = Carbon::parse('2026-08-19');

    dpc()->forDay($student->id, $wednesday);
    foreach (['morning_tide', 'map', 'writing'] as $duty) {
        dpc()->markDuty($student->id, $duty, $wednesday);
    }

    $completed = app(StreakEconomyService::class)
        ->completeDailyMinimumIfMet($student->id, $wednesday);

    expect($completed)->toBeTrue()
        ->and(StudentStreak::where('student_id', $student->id)->where('type', 'voyage')->value('count'))->toBe(1);
})->group('scenario:CO-07');

// WR-08 — the writing gate never strands her when there is no prompt.
it('stands writing down on a writing day when no prompt is available', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-17 09:00')); // Monday = a writing day

    $student = dpcStudent();
    // No WritingPrompt seeded → WritingPrompt::forWeek() is null.

    $plan = app(DailyPlanComposer::class)->forDay($student->id);

    expect($plan->is_writing_day)->toBeTrue()          // it IS a writing day...
        ->and($plan->duties)->not->toHaveKey('writing'); // ...but writing is stood down, so the gate lifts

    Carbon::setTestNow();
})->group('scenario:WR-08');

it('requires writing on a writing day once a prompt exists', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-17 09:00')); // Monday

    $student = dpcStudent();
    WritingPrompt::create([
        'week_start_date' => Carbon::parse('2026-08-17')->startOfWeek()->toDateString(),
        'title' => 'A day at the market',
        'prompt' => 'Write about a busy morning at the market.',
        'type' => 'narrative',
    ]);

    $plan = app(DailyPlanComposer::class)->forDay($student->id);

    expect($plan->duties)->toHaveKey('writing');

    Carbon::setTestNow();
})->group('scenario:WR-08');

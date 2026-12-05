<?php

use App\Models\DailyPlan;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Motivation\StreakEconomyService;
use Illuminate\Support\Carbon;

function seEconomyStudent(): User
{
    return User::factory()->create(['role' => 'student']);
}

function seEconomy(): StreakEconomyService
{
    return app(StreakEconomyService::class);
}

/**
 * Give the student a current-week target and set whether its module is mastered,
 * so isOnPace() reads true (mastered) or false (behind).
 */
function seSetPace(User $student, bool $onPace, ?Carbon $on = null): void
{
    $on ??= Carbon::today();
    $module = SyllabusModule::create([
        'subject' => 'Math', 'topic' => 'Number: Pace '.uniqid(), 'sea_section' => 'Number',
        'sequence_order' => 1, 'pacing_week' => 1,
    ]);
    WeeklyTarget::create([
        'student_id' => $student->id,
        'module_id' => $module->id,
        'week_start_date' => $on->copy()->startOfWeek()->toDateString(),
        'is_completed' => $onPace,
    ]);
    if ($onPace) {
        StudentProgress::create([
            'student_id' => $student->id,
            'module_id' => $module->id,
            'status' => 'mastered',
            'mastered_at' => $on,
        ]);
    }
}

it('extends the master Voyage streak when the full daily minimum is met', function () {
    $student = seEconomyStudent();
    $today = Carbon::parse('2026-08-17'); // a Monday

    DailyPlan::create([
        'student_id' => $student->id,
        'date' => $today->toDateString(),
        'is_writing_day' => true,
        'duties' => ['vocabulary' => true, 'reading' => true, 'map' => true, 'writing' => true],
    ]);

    $result = seEconomy()->completeDailyMinimumIfMet($student->id, $today);

    expect($result)->toBeTrue();

    $streak = StudentStreak::where('student_id', $student->id)
        ->where('type', 'voyage')->first();

    expect($streak)->not->toBeNull()
        ->and($streak->count)->toBe(1);
})->group('scenario:SE-01');

it('does not complete the day while a required duty is still open', function () {
    $student = seEconomyStudent();
    $today = Carbon::parse('2026-08-18'); // a Tuesday — no writing

    DailyPlan::create([
        'student_id' => $student->id,
        'date' => $today->toDateString(),
        'is_writing_day' => false,
        'duties' => ['vocabulary' => true, 'reading' => false, 'map' => true],
    ]);

    $result = seEconomy()->completeDailyMinimumIfMet($student->id, $today);

    expect($result)->toBeFalse()
        ->and(StudentStreak::where('student_id', $student->id)->where('type', 'voyage')->exists())->toBeFalse();
})->group('scenario:SE-01');

it('advances a thread sub-streak without advancing the master off one thread', function () {
    $student = seEconomyStudent();
    $today = Carbon::parse('2026-08-18'); // Tuesday — no writing

    DailyPlan::create([
        'student_id' => $student->id,
        'date' => $today->toDateString(),
        'is_writing_day' => false,
        'duties' => ['vocabulary' => false, 'reading' => false, 'map' => false],
    ]);

    $sub = seEconomy()->completeThread($student->id, 'reading', $today);

    expect($sub->type)->toBe('reading')
        ->and($sub->count)->toBe(1)
        // The whole minimum is not met, so the master must not have advanced.
        ->and(StudentStreak::where('student_id', $student->id)->where('type', 'voyage')->exists())->toBeFalse();
})->group('scenario:SE-02');

it('reads on pace when this week\'s target is mastered', function () {
    $student = seEconomyStudent();
    seSetPace($student, onPace: true);

    expect(seEconomy()->isOnPace($student->id))->toBeTrue();
})->group('scenario:SE-04');

it('stands the weekend down so the streak is protected on a rest day', function () {
    $student = seEconomyStudent();
    $saturday = Carbon::parse('2026-08-22'); // Saturday
    seSetPace($student, onPace: true, on: $saturday);

    $plan = app(DailyPlanComposer::class)->forDay($student->id, $saturday);

    expect($plan->requiredDuties())->toBe([]); // weekend rest, streak protected
})->group('scenario:SE-05');

it('keeps the weekend working, kindly, when she is behind pace', function () {
    $student = seEconomyStudent();
    $saturday = Carbon::parse('2026-08-22'); // Saturday
    seSetPace($student, onPace: false, on: $saturday);

    $plan = app(DailyPlanComposer::class)->forDay($student->id, $saturday);

    // Behind pace → bounded catch-up duties, but never a writing duty on a weekend.
    expect($plan->requiredDuties())->not->toBe([])
        ->and($plan->requiredDuties())->not->toContain('writing');
})->group('scenario:SE-06');

it('restarts the master streak from zero, kindly, on a missed day', function () {
    $student = seEconomyStudent();

    StudentStreak::create([
        'student_id' => $student->id,
        'type' => 'voyage',
        'count' => 5,
        'last_activity_date' => Carbon::yesterday()->toDateString(),
    ]);

    expect(seEconomy()->registerMiss($student->id))->toBe('reset');

    $streak = StudentStreak::where('student_id', $student->id)->where('type', 'voyage')->first();
    // Never-negative: a missed day honestly restarts the streak at zero — no protection, no rescue.
    expect($streak->count)->toBe(0);
})->group('scenario:SE-12');

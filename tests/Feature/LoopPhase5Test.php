<?php

use App\Filament\Pages\LoopResults;
use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianProgress;
use App\Models\DailyPlan;
use App\Models\StudentJourney;
use App\Models\User;
use App\Services\Practice\HonestProgress;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/** Learning loop v2, Phase 5 — honest measurement (HM-01..03). */
function p5Family(string $name): array
{
    $guardian = User::create(['name' => "Parent of {$name}", 'email' => strtolower($name).'-p5-parent@test.com',
        'password' => 'secret', 'role' => 'guardian', 'email_verified_at' => now()]);
    $student = User::create(['name' => $name, 'email' => strtolower($name).'-p5@test.com', 'password' => 'secret',
        'role' => 'student', 'parent_id' => $guardian->id, 'onboarding_completed_at' => now()]);
    // A child doing daily missions is on her plan, so her grown-up sees the full dashboard.
    StudentJourney::create(['student_id' => $student->id, 'journey_start' => Carbon::today()->subWeeks(3)->toDateString(),
        'exam_date' => Carbon::today()->addWeeks(20)->toDateString()]);

    return [$guardian, $student];
}

/**
 * Two exam-mix answers a day, oldest first. Each entry is how many of that day's two were right.
 *
 * @param  list<int>  $rightPerDay
 */
function p5Missions(User $student, array $rightPerDay): void
{
    foreach ($rightPerDay as $day => $right) {
        DailyPlan::create([
            'student_id' => $student->id,
            'date' => Carbon::today()->subDays(count($rightPerDay) - $day)->toDateString(),
            'duties' => [],
            'mission' => ['recheck' => null, 'level' => null, 'mix' => [1000 + $day * 2, 1001 + $day * 2],
                'mix_answers' => [(string) (1000 + $day * 2) => $right >= 1, (string) (1001 + $day * 2) => $right >= 2]],
        ]);
    }
}

it('shows her grown-up exam-style accuracy against her own start', function () {
    [$guardian, $student] = p5Family('Maya');
    // First fifteen days: 1 of 2 right (50%). Last fifteen days: 2 of 2 (100%).
    p5Missions($student, [...array_fill(0, 15, 1), ...array_fill(0, 15, 2)]);

    expect(app(HonestProgress::class)->forStudent($student))
        ->toMatchArray(['answers' => 60, 'baseline' => 50, 'recent' => 100, 'trend' => 'up']);

    // PU-03: the card moved from Home (no exam % on Home) to Progress.
    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->assertDontSeeText('Exam-style practice questions');
    Livewire::actingAs($guardian)->test(GuardianProgress::class)
        ->assertSeeText('Exam-style practice questions')
        ->assertSeeText('50%')
        ->assertSeeText('100%')
        ->assertSeeText('Up on where Maya started')
        ->assertSeeText('not a predicted SEA score');
})->group('scenario:HM-01');

it('says plainly when she is not progressing', function () {
    [$guardian, $student] = p5Family('Leah');
    p5Missions($student, array_fill(0, 30, 1));

    Livewire::actingAs($guardian)->test(GuardianProgress::class)
        ->assertSeeText('no clear change yet on exam-style questions');
})->group('scenario:HM-01');

it('shows no trend until there are enough answers', function () {
    [$guardian, $student] = p5Family('Nia');
    p5Missions($student, [2, 2, 1]);

    expect(app(HonestProgress::class)->forStudent($student)['trend'])->toBe('not_enough');

    Livewire::actingAs($guardian)->test(GuardianProgress::class)
        ->assertSeeText('6 of 60 answers so far')
        ->assertSeeText('about a month of missions')
        ->assertDontSeeText('First 30:');
})->group('scenario:HM-02');

it('leads the admin Loop results page with the share not progressing, leaving test accounts out', function () {
    [, $up] = p5Family('Asha');
    [, $flat] = p5Family('Bea');
    [, $down] = p5Family('Cleo');
    [, $tester] = p5Family('Qa');
    $tester->forceFill(['is_test' => true])->save();
    p5Family('Dee');   // not enough answers yet

    p5Missions($up, [...array_fill(0, 15, 1), ...array_fill(0, 15, 2)]);
    p5Missions($flat, array_fill(0, 30, 1));
    p5Missions($down, [...array_fill(0, 15, 2), ...array_fill(0, 15, 1)]);
    p5Missions($tester, array_fill(0, 30, 0));

    expect(app(HonestProgress::class)->cohort())->toMatchArray([
        'students' => 4, 'measured' => 3, 'progressing' => 1, 'not_progressing' => 2, 'share_not_progressing' => 67,
        'average_change' => 0,
    ]);

    $admin = User::create(['name' => 'Admin', 'email' => 'admin-p5@test.com', 'password' => 'secret', 'role' => 'admin', 'email_verified_at' => now()]);
    Livewire::actingAs($admin)->test(LoopResults::class)
        ->assertSeeText('67% not progressing')
        ->assertSeeText('2 of 3 measured children are flat or down');
})->group('scenario:HM-03');

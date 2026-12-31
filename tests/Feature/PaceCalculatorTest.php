<?php

use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianProgress;
use App\Livewire\SmoothBriefing;
use App\Models\PracticeAttempt;
use App\Models\StudentJourney;
use App\Models\StudentPause;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Notifications\PaceWarningNotification;
use App\Services\Pacing\CapResolver;
use App\Services\Pacing\PaceCalculator;
use App\Services\Pacing\WeeklyRollover;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Notification;
use Livewire\Livewire;

/**
 * PC — the pace-tailored weekly plan: needed pace (unmastered ÷ teaching weeks left after the
 * review buffer), actual pace (mastered a week over the last 3 weeks), a tailored weekly cap fed
 * through CapResolver, and a guardian-only flag when the needed pace outruns her real pace.
 */
beforeEach(function () {
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00')); // a Monday
    // PC-11: the tailored cap ships switched OFF; these scenarios describe it switched on.
    config(['pacing.tailored_cap' => true, 'pacing.sprints_enabled' => true]);
});

afterEach(function () {
    Carbon::setTestNow();
});

/**
 * A guardian + student with $modules syllabus modules, $mastered of them mastered long ago, an exam
 * $weeksToExam weeks out and a journey that began $weeksSinceStart weeks ago.
 *
 * @return array{guardian: User, student: User, modules: Collection}
 */
function pcSeed(int $modules, int $mastered, int $weeksToExam, int $weeksSinceStart = 6): array
{
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Pia Student']);

    StudentJourney::create([
        'student_id' => $student->id,
        'journey_start' => Carbon::today()->subWeeks($weeksSinceStart)->toDateString(),
        'exam_date' => Carbon::today()->addWeeks($weeksToExam)->toDateString(),
    ]);

    $created = collect();
    for ($i = 1; $i <= $modules; $i++) {
        $created->push(SyllabusModule::factory()->create([
            'subject' => 'Math',
            'pacing_week' => (int) ceil($i / 3),
            'sequence_order' => $i,
        ]));
    }

    foreach ($created->take($mastered) as $module) {
        StudentProgress::create([
            'student_id' => $student->id,
            'module_id' => $module->id,
            'status' => 'mastered',
            'mastered_at' => Carbon::today()->subWeeks(10),
            'confirmed_at' => Carbon::today()->subWeeks(10),
        ]);
    }

    return ['guardian' => $guardian, 'student' => $student, 'modules' => $created];
}

/** Mark the next $count unmastered modules mastered $daysAgo days ago. */
function pcMasterRecently(User $student, int $count, int $daysAgo): void
{
    $done = StudentProgress::where('student_id', $student->id)->pluck('module_id');
    SyllabusModule::whereNotIn('id', $done)->orderBy('sequence_order')->take($count)->get()
        ->each(fn (SyllabusModule $m) => StudentProgress::create([
            'student_id' => $student->id,
            'module_id' => $m->id,
            'status' => 'mastered',
            'mastered_at' => Carbon::today()->subDays($daysAgo),
            'confirmed_at' => Carbon::today()->subDays($daysAgo),
        ]));
}

/** The visible words of a page: no styles, scripts or tags. */
function pcVisibleText(string $html): string
{
    $html = preg_replace('#<(style|script)\b[^>]*>.*?</\1>#si', ' ', $html);

    return strtolower(html_entity_decode(strip_tags((string) $html)));
}

it('spreads her unmastered levels over the teaching weeks left after the review buffer', function () {
    $c = pcSeed(modules: 50, mastered: 10, weeksToExam: 12);

    $pace = app(PaceCalculator::class)->calculate($c['student']);

    expect($pace['unmastered'])->toBe(40)
        ->and($pace['weeks_left'])->toBe(12)
        ->and($pace['buffer_weeks'])->toBe(2)
        ->and($pace['teaching_weeks'])->toBe(10)
        ->and($pace['needed_pace'])->toBe(4.0)
        ->and($pace['effective_cap'])->toBe(4);
})->group('scenario:PC-01');

it('measures her actual pace as levels mastered a week over the last 3 weeks', function () {
    $c = pcSeed(modules: 50, mastered: 5, weeksToExam: 20);
    pcMasterRecently($c['student'], 6, daysAgo: 4);

    $pace = app(PaceCalculator::class)->calculate($c['student']);

    expect($pace['actual_pace'])->toBe(2.0);
})->group('scenario:PC-02');

it('keeps the weekly cap within its bounds, and her daily study time always wins', function () {
    // 200 levels in 10 teaching weeks needs 20 a week — far more than an hour a day fits.
    $c = pcSeed(modules: 200, mastered: 0, weeksToExam: 12);
    $calculator = app(PaceCalculator::class);
    $journey = fn () => StudentJourney::where('student_id', $c['student']->id);

    // H1: one default — 60 planned minutes a day × 6 days ÷ 60 minutes a level.
    expect($calculator->calculate($c['student'])['needed_pace'])->toBe(20.0)
        ->and($calculator->calculate($c['student'])['daily_minutes'])->toBe(60)
        ->and($calculator->calculate($c['student'])['time_ceiling'])->toBe(6)
        ->and($calculator->calculate($c['student'])['effective_cap'])->toBe(6);

    $journey()->update(['daily_minutes' => 90]);
    expect($calculator->calculate($c['student'])['effective_cap'])->toBe(9);

    // More planned time never goes past the 2-hour guided-time cap.
    $journey()->update(['daily_minutes' => 300]);
    expect($calculator->calculate($c['student'])['time_ceiling'])->toBe(12);

    // A light load is lifted to the lower bound…
    $light = pcSeed(modules: 0, mastered: 0, weeksToExam: 30);
    pcMasterRecently($light['student'], 190, daysAgo: 100);   // 10 left over 28 teaching weeks
    expect($calculator->calculate($light['student'])['effective_cap'])->toBe(config('pacing.min_weekly'));

    // …but B2: when her study time fits fewer than the lower bound, her time wins (never below 1).
    StudentJourney::where('student_id', $light['student']->id)->update(['daily_minutes' => 15]);
    expect($calculator->calculate($light['student'])['time_ceiling'])->toBe(1)
        ->and($calculator->calculate($light['student'])['effective_cap'])->toBe(1);
})->group('scenario:PC-03');

it('sets her the tailored number of levels through the rollover and stores the reading', function () {
    $c = pcSeed(modules: 50, mastered: 10, weeksToExam: 12);

    expect(app(CapResolver::class)->resolve($c['student']))->toBe(4);

    $placed = app(WeeklyRollover::class)->runFor($c['student']);

    expect($placed)->toHaveCount(4);

    $journey = StudentJourney::where('student_id', $c['student']->id)->first();
    expect($journey->tailored_weekly_cap)->toBe(4)
        ->and($journey->needed_weekly_pace)->toBe(4.0);
})->group('scenario:PC-04');

it('lets an admin per-child cap win over the tailored pace', function () {
    $c = pcSeed(modules: 50, mastered: 10, weeksToExam: 12);
    $c['student']->update(['weekly_module_cap_override' => 2]);

    $placed = app(WeeklyRollover::class)->runFor($c['student']->fresh());

    expect($placed)->toHaveCount(2)
        ->and(app(CapResolver::class)->resolve($c['student']->fresh()))->toBe(2);
})->group('scenario:PC-05');

it('tells the guardian on Progress when the needed pace outruns her real pace, with three choices', function () {
    // 40 left over 10 teaching weeks = 4 a week; she has managed 1 a week lately.
    $c = pcSeed(modules: 50, mastered: 7, weeksToExam: 12);
    pcMasterRecently($c['student'], 3, daysAgo: 5);

    expect(app(PaceCalculator::class)->calculate($c['student'])['gap'])->toBeTrue();

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('Needs more than Pia')        // PU-05: one pace card
        ->assertSeeText('Add study time')
        ->assertSeeText('Sprint the big topics')      // PU-06: was "Narrow the focus"
        ->assertSeeText('Focus on what fits');        // PU-06: was "Accept partial coverage"

    // Home leads with the same story (the hero), and no second "Plan check" row.
    Livewire::actingAs($c['guardian'])
        ->test(GuardianDashboard::class)
        ->assertSeeText('Pia is behind the plan')
        ->assertDontSeeText('Plan check')
        ->assertDontSeeText('Catch-up plan');
})->group('scenario:PC-06');

it('never tells the child she is behind — her Voyage and briefing show only tasks', function () {
    $c = pcSeed(modules: 50, mastered: 7, weeksToExam: 12);
    pcMasterRecently($c['student'], 3, daysAgo: 5);
    app(WeeklyRollover::class)->runFor($c['student']);
    expect(StudentJourney::where('student_id', $c['student']->id)->value('pace_gap_flagged'))->toBeTrue();

    $student = $c['student']->fresh();
    $student->forceFill(['onboarding_completed_at' => now(), 'welcomed_at' => now()])->save();

    $voyage = pcVisibleText($this->actingAs($student)->get(route('student.voyage'))->assertOk()->getContent());
    $briefing = pcVisibleText(Livewire::actingAs($student)->test(SmoothBriefing::class)->html());

    foreach ([$voyage, $briefing] as $text) {
        expect($text)->not->toMatch('/\b(behind|deficit|catch up|pace|sprint)\b/')
            ->and($text)->not->toMatch('/\d+\s?%/');
    }
})->group('scenario:PC-07');

it('acts on the guardian\'s choice once: more time never lowers the cap and every answer snoozes the note', function () {
    $c = pcSeed(modules: 50, mastered: 7, weeksToExam: 12);
    pcMasterRecently($c['student'], 3, daysAgo: 5);
    $calculator = app(PaceCalculator::class);
    $journey = fn () => StudentJourney::where('student_id', $c['student']->id)->first();
    $capBefore = $calculator->calculate($c['student'])['effective_cap'];

    Livewire::actingAs($c['guardian'])->test(GuardianProgress::class)->call('answerPaceGap', 'more_time');

    expect($journey()->daily_minutes)->toBe(75)
        ->and($journey()->pace_gap_choice)->toBe('more_time')
        ->and($journey()->tailored_weekly_cap)->toBe($calculator->calculate($c['student'])['effective_cap'])   // A-1: stored straight away
        ->and($calculator->calculate($c['student'])['effective_cap'])->toBeGreaterThanOrEqual($capBefore)
        ->and($calculator->calculate($c['student'])['show_gap'])->toBeFalse();

    // M2: a second tap in the quiet weeks changes nothing, and the note is put away.
    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->call('answerPaceGap', 'more_time')
        ->assertDontSeeText('Focus on what fits');
    expect($journey()->daily_minutes)->toBe(75);

    // A narrower focus opens the free plan options — no pricing language.
    $html = Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->call('answerPaceGap', 'narrow_focus')
        ->assertSet('showPlans', true)
        ->assertSeeText('3-month sprint')
        ->html();
    expect(pcVisibleText($html))->not->toMatch('/\b(price|pricing|pay|paid|upgrade|subscribe|tt\$|\$\d)/');

    // After the quiet weeks a gap that is still there comes back; more time stops at the guided-time cap.
    Carbon::setTestNow(Carbon::today()->addWeeks(5));
    expect($calculator->calculate($c['student'])['show_gap'])->toBeTrue();
    StudentJourney::where('student_id', $c['student']->id)->update(['daily_minutes' => 115]);
    $calculator->answerGap($c['student'], 'more_time');
    expect($journey()->daily_minutes)->toBe(120);

    // Accept partial coverage puts it away again.
    Carbon::setTestNow(Carbon::today()->addWeeks(5));
    $calculator->answerGap($c['student'], 'accept_partial');
    expect($journey()->pace_gap_choice)->toBe('accept_partial')
        ->and($calculator->calculate($c['student'])['show_gap'])->toBeFalse();
})->group('scenario:PC-08');

it('does not flag a child who started less than 3 weeks ago', function () {
    $c = pcSeed(modules: 50, mastered: 0, weeksToExam: 12, weeksSinceStart: 2);

    $pace = app(PaceCalculator::class)->calculate($c['student']);

    expect($pace['actual_pace'])->toBe(0.0)
        ->and($pace['enough_history'])->toBeFalse()
        ->and($pace['gap'])->toBeFalse();
})->group('scenario:PC-09');

it('tells the grown-up one pace story — the weekly-plan card replaces the old catch-up plan', function () {
    $c = pcSeed(modules: 50, mastered: 10, weeksToExam: 12);
    pcMasterRecently($c['student'], 12, daysAgo: 5);   // 4 a week lately: on pace

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('Enough for the syllabus')   // polish pass: the weekly number is its own tile…
        ->assertSeeText('topics set weekly')         // …"3 · topics set weekly" (was "Plan: 3 topics a week")
        ->assertDontSeeText('Catch-up plan')
        ->assertDontSeeText('needs more than');

    // With the switch off, the old term-calendar catch-up plan is the only story, as before.
    config(['pacing.tailored_cap' => false]);
    app(PaceCalculator::class)->forget();
    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertDontSeeText('Enough for the syllabus')
        ->assertDontSeeText('needs more than');
})->group('scenario:PC-10');

it('keeps the old weekly cap while the tailored-cap switch is off', function () {
    config(['pacing.tailored_cap' => (bool) env('PACE_TAILORED_CAP', false)]);
    expect(config('pacing.tailored_cap'))->toBeFalse();   // ships OFF

    $c = pcSeed(modules: 50, mastered: 10, weeksToExam: 12);

    expect(app(CapResolver::class)->resolve($c['student']))->toBe(5)   // the admin's weekly cap
        ->and(app(CapResolver::class)->resolveAs($c['student'], true))->toBe(4);

    app(WeeklyRollover::class)->runFor($c['student']);
    expect(StudentJourney::where('student_id', $c['student']->id)->value('tailored_weekly_cap'))->toBeNull();
})->group('scenario:PC-11');

it('keeps a floor of 4 for the accelerated class unless her study time fits fewer', function () {
    $c = pcSeed(modules: 50, mastered: 44, weeksToExam: 12);   // 6 left over 10 weeks
    $c['student']->update(['class_group' => 'accelerated']);
    $calculator = app(PaceCalculator::class);

    expect($calculator->calculate($c['student']->fresh())['floor'])->toBe(4)
        ->and(app(CapResolver::class)->resolve($c['student']->fresh()))->toBe(4);

    StudentJourney::where('student_id', $c['student']->id)->update(['daily_minutes' => 30]);
    expect($calculator->calculate($c['student']->fresh())['effective_cap'])->toBe(3);

    // The Standards 3 & 4 class keeps its own weekly cap (WT-07).
    $c['student']->update(['class_group' => 'foundation']);
    expect(app(CapResolver::class)->resolve($c['student']->fresh()))->toBe(3);
})->group('scenario:PC-12');

it('never counts paused weeks against her actual pace', function () {
    $c = pcSeed(modules: 50, mastered: 7, weeksToExam: 12);
    StudentPause::create(['student_id' => $c['student']->id, 'paused_at' => Carbon::today()->subDays(18), 'resumed_at' => Carbon::today()->subDays(2)]);

    $pace = app(PaceCalculator::class)->calculate($c['student']);

    expect($pace['enough_history'])->toBeFalse()
        ->and($pace['gap'])->toBeFalse();

    // Paused for one week of the three: the two active weeks set her pace.
    StudentPause::query()->delete();
    StudentPause::create(['student_id' => $c['student']->id, 'paused_at' => Carbon::today()->subDays(21), 'resumed_at' => Carbon::today()->subDays(14)]);
    pcMasterRecently($c['student'], 4, daysAgo: 3);
    expect(app(PaceCalculator::class)->calculate($c['student'])['actual_pace'])->toBe(2.0);
})->group('scenario:PC-13');

it('clears the tailored reading once the exam date has passed', function () {
    $c = pcSeed(modules: 50, mastered: 10, weeksToExam: 12);
    app(PaceCalculator::class)->refresh($c['student']);
    expect(StudentJourney::where('student_id', $c['student']->id)->value('tailored_weekly_cap'))->toBe(4);

    StudentJourney::where('student_id', $c['student']->id)->update(['exam_date' => Carbon::today()->subWeek()->toDateString()]);
    app(PaceCalculator::class)->refresh($c['student']);

    $journey = StudentJourney::where('student_id', $c['student']->id)->first();
    expect($journey->tailored_weekly_cap)->toBeNull()
        ->and($journey->needed_weekly_pace)->toBeNull()
        ->and($journey->pace_gap_flagged)->toBeFalse()
        ->and(app(CapResolver::class)->resolve($c['student']))->toBe(5);
})->group('scenario:PC-14');

it('bounds the auto-raise by her study time and never trims a level she has started', function () {
    // 200 left in 10 weeks: WT-03 would raise her pace a lot — her hour a day fits 6.
    $c = pcSeed(modules: 200, mastered: 0, weeksToExam: 12);

    $placed = app(WeeklyRollover::class)->runFor($c['student']);
    expect($placed->count())->toBeLessThanOrEqual(6)
        ->and(app(CapResolver::class)->ceiling($c['student']))->toBe(6);

    // An old, higher pace left 8 this week; she has started the newest one.
    $week = Carbon::today()->startOfWeek()->toDateString();
    WeeklyTarget::where('student_id', $c['student']->id)->delete();
    $modules = SyllabusModule::orderBy('sequence_order')->take(8)->get();
    foreach ($modules as $m) {
        WeeklyTarget::create(['student_id' => $c['student']->id, 'module_id' => $m->id, 'week_start_date' => $week, 'is_completed' => false]);
    }
    PracticeAttempt::factory()->create(['student_id' => $c['student']->id, 'module_id' => $modules->last()->id]);

    app(WeeklyRollover::class)->runFor($c['student']);

    $kept = WeeklyTarget::where('student_id', $c['student']->id)->where('week_start_date', $week)->pluck('module_id');
    expect($kept)->toContain($modules->last()->id)
        ->and($kept->count())->toBeLessThanOrEqual(6);
})->group('scenario:PC-15');

it('tells one honest story once the grown-up has answered the pace note', function () {
    $c = pcSeed(modules: 50, mastered: 7, weeksToExam: 12);
    pcMasterRecently($c['student'], 3, daysAgo: 5);
    app(PaceCalculator::class)->answerGap($c['student'], 'accept_partial', $c['guardian']);

    $reading = app(PaceCalculator::class)->calculate($c['student']);
    expect($reading['gap'])->toBeTrue()->and($reading['show_gap'])->toBeFalse();

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('You chose to focus on what fits on 4 Jan.')   // PU-06 wording
        ->assertSeeText('At this pace, about 10 of the 40 topics left fit before SEA.')   // P4: calmer wording
        ->assertDontSeeText('enough to cover')
        ->assertDontSeeText('Focus on what fits');

    Livewire::actingAs($c['guardian'])
        ->test(GuardianDashboard::class)
        ->assertSeeText('Pia is behind the plan')
        ->assertSeeText('You chose to focus on what fits')
        ->assertDontSeeText('Choose a pace')
        ->assertSeeText('See progress');

    // While the note is asking, Home's one button opens the pace choices (PU-02, was "See your options").
    StudentJourney::where('student_id', $c['student']->id)->update(['pace_gap_choice' => null, 'pace_gap_choice_at' => null]);
    app(PaceCalculator::class)->forget();
    Livewire::actingAs($c['guardian'])->test(GuardianDashboard::class)->assertSeeText('Choose a pace');
})->group('scenario:PC-16');

it('hides "Sprint the big topics" while sprints are switched off', function () {
    config(['pacing.sprints_enabled' => false]);
    $c = pcSeed(modules: 50, mastered: 7, weeksToExam: 12);
    pcMasterRecently($c['student'], 3, daysAgo: 5);

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('Add study time')
        ->assertDontSeeText('Sprint the big topics')
        ->assertDontSeeText('Narrow the focus')
        ->assertDontSeeText('Study plan');
})->group('scenario:PC-08');

it('sends no older-style pace email for a child on the tailored plan or a sprint', function () {
    Notification::fake();
    // 200 left in 10 weeks: far behind on WT-03's measure.
    $c = pcSeed(modules: 200, mastered: 0, weeksToExam: 12, weeksSinceStart: 20);

    app(WeeklyRollover::class)->runFor($c['student']);
    Notification::assertNotSentTo($c['guardian'], PaceWarningNotification::class);

    // With the tailored cap off she gets the WT-03 email as before.
    config(['pacing.tailored_cap' => false]);
    app(PaceCalculator::class)->forget();
    app(WeeklyRollover::class)->runFor($c['student']->fresh());
    Notification::assertSentTo($c['guardian'], PaceWarningNotification::class);
})->group('scenario:PC-17');

it('keeps the weekly run going for every child when one child fails', function () {
    $ok = pcSeed(modules: 20, mastered: 0, weeksToExam: 12);
    $bad = pcSeed(modules: 0, mastered: 0, weeksToExam: 12);

    $this->mock(WeeklyRollover::class, function ($mock) use ($bad) {
        $mock->shouldReceive('runFor')->andReturnUsing(function (User $student) use ($bad) {
            if ($student->id === $bad['student']->id) {
                throw new RuntimeException('mail server down');
            }

            return collect();
        });
    });

    $this->artisan('pace:weekly-recalculation')
        ->expectsOutputToContain('mail server down')
        ->expectsOutputToContain('recalculated for 1 student(s)')
        ->assertSuccessful();
})->group('scenario:PC-17');

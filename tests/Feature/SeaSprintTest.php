<?php

use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianProgress;
use App\Models\PastPaper;
use App\Models\PastPaperQuestion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Notifications\PaceWarningNotification;
use App\Notifications\SprintCompletedNotification;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\CapResolver;
use App\Services\Pacing\IslandLock;
use App\Services\Pacing\PaceCalculator;
use App\Services\Pacing\SprintPlanner;
use App\Services\Pacing\WeeklyRollover;
use App\Services\Practice\DailyMission;
use App\Services\Practice\RecordPracticeAttempt;
use Database\Seeders\ModulePrerequisiteSeeder;
use Database\Seeders\SyllabusModuleSeeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Livewire\Features\SupportLockedProperties\CannotUpdateLockedPropertyException;
use Livewire\Livewire;

/**
 * SS — the SEA Sprint: a guardian-chosen plan mode that narrows the syllabus to the highest
 * exam-yield × weakness topics, opens a sprint route on the Voyage, leans the final weeks toward
 * exam practice, and shows an honest coverage forecast. Mastery rules never change.
 */
beforeEach(function () {
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00')); // a Monday
    $this->seed(SyllabusModuleSeeder::class);
    $this->seed(ModulePrerequisiteSeeder::class);
    config(['pacing.sprints_enabled' => true]);   // SS-13: sprints ship switched off
});

afterEach(function () {
    Carbon::setTestNow();
});

/** Mark modules conquered long ago. */
function ssMaster(User $student, iterable $moduleIds, int $daysAgo = 60): void
{
    foreach ($moduleIds as $id) {
        StudentProgress::updateOrCreate(
            ['student_id' => $student->id, 'module_id' => $id],
            ['status' => 'mastered', 'mastered_at' => now()->subDays($daysAgo), 'confirmed_at' => now()->subDays($daysAgo)],
        );
    }
}

/** Approved past-paper marks on the first $count modules of a subject, $marks each. */
function ssMapMarks(string $subject, int $count, int $marks): void
{
    $paper = PastPaper::create(['title' => "SEA {$subject}", 'subject' => $subject, 'provenance' => 'real', 'is_published' => true]);
    SyllabusModule::where('subject', $subject)->orderBy('sequence_order')->take($count)->get()
        ->each(fn (SyllabusModule $m, int $n) => PastPaperQuestion::create([
            'past_paper_id' => $paper->id, 'syllabus_module_id' => $m->id, 'number' => $n + 1,
            'prompt' => 'Q', 'marks' => $marks, 'qc_status' => 'approved', 'is_withdrawn' => false,
        ]));
}

/** @return array{guardian: User, student: User} */
function ssSeed(int $weeksToExam = 14): array
{
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create([
        'role' => 'student',
        'parent_id' => $guardian->id,
        'name' => 'Sia Student',
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(),
    ]);

    StudentJourney::create([
        'student_id' => $student->id,
        'journey_start' => Carbon::today()->subWeeks(4)->toDateString(),
        'exam_date' => Carbon::today()->addWeeks($weeksToExam)->toDateString(),
    ]);

    return ['guardian' => $guardian, 'student' => $student];
}

it('lets the guardian choose a sprint plan for the journey, and go back to standard', function () {
    $c = ssSeed();

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->call('choosePlan', 'sprint_3m')
        ->assertSeeText('Sprint chosen');

    $journey = StudentJourney::where('student_id', $c['student']->id)->first();
    expect($journey->plan_mode)->toBe('sprint_3m')
        ->and($journey->sprint_module_ids)->toHaveCount(60)
        ->and($journey->plan_changed_by)->toBe($c['guardian']->id)
        ->and($journey->sprint_started_at->toDateString())->toBe('2027-01-04');

    Livewire::actingAs($c['guardian'])->test(GuardianProgress::class)->call('choosePlan', 'standard');

    $journey->refresh();
    expect($journey->plan_mode)->toBe('standard')
        ->and($journey->sprint_module_ids)->toBeNull()
        ->and(WeeklyTarget::where('student_id', $c['student']->id)->exists())->toBeTrue();
})->group('scenario:SS-01');

it('acts only on the child the page was opened for, re-checked as the guardian\'s own', function () {
    $c = ssSeed();
    $stranger = ssSeed();

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSet('studentId', $c['student']->id)
        ->set('studentId', $stranger['student']->id);
})->throws(CannotUpdateLockedPropertyException::class)->group('scenario:SS-01');

it('picks the highest exam-yield topics weighted toward her weak areas, never ones she has mastered', function () {
    $c = ssSeed();
    $math = SyllabusModule::where('subject', 'Math')->orderBy('sequence_order')->get();
    $weak = $math->last();       // a late Math topic she is struggling with
    $mastered = $math->first();
    StudentProgress::create(['student_id' => $c['student']->id, 'module_id' => $weak->id, 'status' => 'needs_work']);
    ssMaster($c['student'], [$mastered->id]);

    $planner = app(SprintPlanner::class);
    $three = $planner->select($c['student'], 'sprint_3m');
    $one = $planner->select($c['student'], 'sprint_1m');

    expect($three)->toHaveCount(60)
        ->and($one)->toHaveCount(25)
        ->and($three)->not->toContain($mastered->id)
        ->and($one)->toContain($weak->id);

    // Within Math (equal yield today), her weak topic ranks above every untouched Math topic.
    $ranked = $planner->ranked($c['student'])->pluck('module_id')->values();
    $weakAt = $ranked->search($weak->id);
    $otherMathAt = $math->slice(1, -1)->map(fn ($m) => $ranked->search($m->id))->min();
    expect($weakAt)->toBeLessThan($otherMathAt);
})->group('scenario:SS-02');

it('takes exam yield from mapped past-paper marks, else the subject\'s configured weight', function () {
    $math = SyllabusModule::where('subject', 'Math')->orderBy('sequence_order')->get();
    $planner = app(SprintPlanner::class);

    // No mapped marks yet: every Math topic shares Math's 50% evenly.
    $even = $planner->yieldByModule();
    expect($even[$math[0]->id])->toEqualWithDelta(50 / $math->count(), 0.001)
        ->and(array_sum($even))->toEqualWithDelta(100, 0.05);

    $paper = PastPaper::create(['title' => 'SEA 2024', 'subject' => 'Math', 'provenance' => 'real', 'is_published' => true]);
    foreach ([[$math[0]->id, 30], [$math[1]->id, 10]] as $n => [$moduleId, $marks]) {
        PastPaperQuestion::create([
            'past_paper_id' => $paper->id, 'syllabus_module_id' => $moduleId, 'number' => $n + 1,
            'prompt' => 'Q', 'marks' => $marks, 'qc_status' => 'approved', 'is_withdrawn' => false,
        ]);
    }

    $mapped = $planner->yieldByModule();
    expect($mapped[$math[0]->id])->toEqualWithDelta(37.5, 0.001)
        ->and($mapped[$math[1]->id])->toEqualWithDelta(12.5, 0.001)
        ->and($mapped[$math[2]->id])->toEqual(0.0);
})->group('scenario:SS-03');

it('sets a sprint child only her sprint topics, with the same mastery climb', function () {
    $c = ssSeed(weeksToExam: 5);
    $journey = app(SprintPlanner::class)->choose($c['student'], 'sprint_1m');
    $sprintIds = $journey->sprint_module_ids;

    $thisWeek = app(WeeklyRollover::class)->runFor($c['student']->fresh());
    $allPlanned = WeeklyTarget::where('student_id', $c['student']->id)->pluck('module_id');

    expect($thisWeek)->not->toBeEmpty()
        ->and($allPlanned->diff($sprintIds))->toBeEmpty();

    // One right answer on a sprint level does not master it — the climb is unchanged.
    $moduleId = $sprintIds[0];
    $question = PracticeQuestion::create([
        'module_id' => $moduleId, 'subject' => 'Math', 'sea_section' => 'Number', 'strand' => 'Number', 'difficulty' => 1, 'sequence_order' => 1,
        'prompt' => '2 + 2 = ?', 'options' => ['3', '4', '5', '6'], 'correct_index' => 1, 'is_active' => true,
    ]);
    $progress = app(RecordPracticeAttempt::class)->handle($c['student']->id, $question->id, 1);

    expect($progress->status)->not->toBe('mastered');
})->group('scenario:SS-04');

it('opens the islands holding her sprint topics once the guardian chooses a sprint, while a standard child keeps the strict order', function () {
    $sprinter = ssSeed();
    $standard = ssSeed();
    $map = app(AdventureMapBuilder::class);

    // SS-05 via the real choice (M8): the guardian chooses, the planner picks.
    $sprintIds = app(SprintPlanner::class)->choose($sprinter['student'], 'sprint_3m', $sprinter['guardian'])->sprint_module_ids;

    $standardIslands = $map->buildVoyage($standard['student']);
    $index = collect($standardIslands)->search(fn (array $island): bool => $island['state'] === 'locked'
        && collect($island['levels'])->pluck('id')->intersect($sprintIds)->isNotEmpty());
    expect($index)->not->toBeFalse();
    $sprintModule = collect($standardIslands[$index]['levels'])->pluck('id')->intersect($sprintIds)->first();

    expect($map->buildVoyage($sprinter['student']->fresh())[$index]['state'])->not->toBe('locked')
        ->and(app(IslandLock::class)->lockedMessageFor($sprinter['student']->fresh(), $sprintModule))->toBeNull();

    // The standard child with the same (empty) progress still finds it locked.
    expect($map->buildVoyage($standard['student'])[$index]['state'])->toBe('locked')
        ->and(app(IslandLock::class)->lockedMessageFor($standard['student'], $sprintModule))->not->toBeNull();
})->group('scenario:SS-05');

it('shows the guardian an honest readiness forecast as a range, quoting a paper share only when enough marks are mapped', function () {
    $c = ssSeed();
    $planner = app(SprintPlanner::class);

    $sprint = $planner->forecast($c['student'], 'sprint_3m');
    expect($sprint['weeks'])->toBe(13)
        ->and($sprint['minutes_per_day'])->toBe(60)
        ->and($sprint['basis'])->toBe('time')           // no real pace yet: her planned time
        ->and($sprint['low'])->toBeGreaterThan(0)->toBeLessThan($sprint['high'])
        ->and($sprint['high'])->toBeLessThanOrEqual(60)
        ->and($sprint['paper_share'])->toBeNull();      // nothing mapped: no paper share quoted

    // The full plan is the syllabus in order — its pool is every topic she has left.
    $standard = $planner->forecast($c['student'], 'standard');
    expect($standard['pool'])->toBe(SyllabusModule::count());

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('3-month sprint')
        ->assertSeeText('About '.$sprint['low'].'–'.$sprint['high'].' of')   // fix pass: numbers first, a bar
        ->assertSeeText('Based on the planned study time')
        ->assertDontSeeText("typical paper's weight")
        ->assertSeeText('not a predicted score')
        ->assertDontSeeText('will score');

    // Once enough marks are mapped the share is quoted; once she has a real pace it drives the range.
    ssMapMarks('Math', 10, 10);
    ssMapMarks('ELA', 10, 10);
    StudentProgress::query()->delete();
    $done = SyllabusModule::orderBy('sequence_order')->take(6)->pluck('id');
    foreach ($done as $id) {
        StudentProgress::create(['student_id' => $c['student']->id, 'module_id' => $id, 'status' => 'mastered', 'mastered_at' => now()->subDays(3), 'confirmed_at' => now()->subDays(3)]);
    }
    app(PaceCalculator::class)->forget();

    $withPace = $planner->forecast($c['student'], 'sprint_3m');
    expect($withPace['basis'])->toBe('pace')
        ->and($withPace['paper_share'])->toBeInt()->toBeGreaterThan(0)->toBeLessThanOrEqual(100);
    Livewire::actingAs($c['guardian'])->test(GuardianProgress::class)->assertSeeText("of a typical paper's weight", false);
})->group('scenario:SS-06');

it('leans a sprint\'s final review weeks toward exam practice — sprint children only', function () {
    $c = ssSeed(weeksToExam: 1);
    app(SprintPlanner::class)->choose($c['student'], 'sprint_1m');
    $calculator = app(PaceCalculator::class);

    expect($calculator->inExamWindow($c['student']))->toBeTrue()
        ->and(app(DailyMission::class)->mixSizeFor($c['student']->id))->toBe(config('pacing.exam_window_mix_size'))
        ->and($calculator->calculate($c['student'])['effective_cap'])->toBe(config('pacing.exam_window_weekly'));

    expect(app(WeeklyRollover::class)->runFor($c['student']->fresh()))->toHaveCount(config('pacing.exam_window_weekly'));

    // M7: a child on the full syllabus a week from the exam keeps the usual two.
    $standard = ssSeed(weeksToExam: 1);
    expect(app(DailyMission::class)->mixSizeFor($standard['student']->id))->toBe(DailyMission::MIX_SIZE);
})->group('scenario:SS-07');

it('goes back to the full syllabus when every sprint topic is conquered, and tells the grown-up', function () {
    Notification::fake();
    $c = ssSeed(weeksToExam: 5);
    $sprintIds = app(SprintPlanner::class)->choose($c['student'], 'sprint_1m')->sprint_module_ids;
    ssMaster($c['student'], $sprintIds, daysAgo: 1);

    $placed = app(WeeklyRollover::class)->runFor($c['student']->fresh());

    $journey = StudentJourney::where('student_id', $c['student']->id)->first();
    expect($journey->plan_mode)->toBe('standard')
        ->and($journey->sprint_module_ids)->toBeNull()
        ->and($journey->sprint_completed_at)->not->toBeNull()
        ->and($placed->pluck('module_id')->diff($sprintIds))->not->toBeEmpty();   // new full-syllabus topics

    Notification::assertSentTo($c['guardian'], SprintCompletedNotification::class);

    Livewire::actingAs($c['guardian'])->test(GuardianProgress::class)->assertSeeText('finished the sprint');
})->group('scenario:SS-08');

it('opens sprints only near the exam and sizes the sprint cap to the sprint', function () {
    $far = ssSeed(weeksToExam: 20);
    $planner = app(SprintPlanner::class);

    expect($planner->eligibility($far['student'], 'sprint_3m'))->toBe(['eligible' => false, 'reason' => 'Available from 16 weeks before the exam.'])
        ->and($planner->eligibility($far['student'], 'sprint_1m')['eligible'])->toBeFalse();
    expect(fn () => $planner->choose($far['student'], 'sprint_3m'))->toThrow(DomainException::class);

    Livewire::actingAs($far['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('Available from 16 weeks before the exam.')
        ->call('choosePlan', 'sprint_1m')
        ->assertSeeText('Available from 6 weeks before the exam.');
    expect(StudentJourney::where('student_id', $far['student']->id)->value('plan_mode'))->toBe('standard');

    // 5 weeks out: the 1-month sprint opens and never sets more than 8 a week, even with lots of time —
    // and it applies even with the tailored-cap switch off.
    $near = ssSeed(weeksToExam: 5);
    StudentJourney::where('student_id', $near['student']->id)->update(['daily_minutes' => 120]);
    $planner->choose($near['student'], 'sprint_1m');
    expect(config('pacing.tailored_cap'))->toBeFalse()
        ->and(app(PaceCalculator::class)->calculate($near['student'])['needed_pace'])->toBeGreaterThan(8)
        ->and(app(CapResolver::class)->resolve($near['student']->fresh()))->toBe(8);

    // 16 weeks out: a 3-month sprint is sized to its 13 weeks, not the 16 to the exam.
    $edge = ssSeed(weeksToExam: 16);
    $planner->choose($edge['student'], 'sprint_3m');
    $reading = app(PaceCalculator::class)->calculate($edge['student']);
    expect($reading['weeks_left'])->toBe(16)
        ->and($reading['plan_weeks'])->toBe(13)
        ->and($reading['teaching_weeks'])->toBe(10);
})->group('scenario:SS-09');

it('gives every subject its share by paper weight, with the topics each pick builds on', function () {
    $c = ssSeed();
    $math = SyllabusModule::where('subject', 'Math')->orderBy('sequence_order')->get();
    $weak = $math->last();
    StudentProgress::create(['student_id' => $c['student']->id, 'module_id' => $weak->id, 'status' => 'needs_work']);
    $planner = app(SprintPlanner::class);

    $picked = SyllabusModule::whereIn('id', $planner->select($c['student'], 'sprint_1m'))->get();
    $writing = $picked->whereIn('id', config('pacing.writing_module_ids'));
    $maths = $picked->where('subject', 'Math')->whereNotIn('id', config('pacing.writing_module_ids'));
    $english = $picked->where('subject', '!=', 'Math')->whereNotIn('id', config('pacing.writing_module_ids'));

    // 25 topics at 50/30/20: Writing has only 4 modules, so its spare place passes on.
    expect($picked)->toHaveCount(25)
        ->and($writing)->toHaveCount(4)
        ->and($maths->count())->toBeGreaterThanOrEqual(12)
        ->and($english->count())->toBeGreaterThanOrEqual(7);

    // Her weak topic comes with the topics it builds on that she hasn't mastered.
    $direct = DB::table('module_prerequisites')->where('module_id', $weak->id)->pluck('prerequisite_module_id');
    expect($direct)->not->toBeEmpty()
        ->and($picked->pluck('id'))->toContain($weak->id)
        ->and($picked->pluck('id')->intersect($direct))->not->toBeEmpty();

    // Writing modules come from config, not code.
    config(['pacing.writing_module_ids' => []]);
    expect($planner->ranked($c['student'])->where('group', 'Writing'))->toBeEmpty();
})->group('scenario:SS-10');

it('never takes away a level she has started when the plan changes, and choosing it twice changes nothing', function () {
    Notification::fake();
    $c = ssSeed(weeksToExam: 5);
    $math = SyllabusModule::where('subject', 'Math')->orderBy('sequence_order')->get();
    $week = Carbon::today()->startOfWeek()->toDateString();

    // Two late Math levels she half-knows (low priority for a sprint): one started, one untouched.
    [$started, $untouched] = [$math[$math->count() - 1], $math[$math->count() - 2]];
    foreach ([$started, $untouched] as $m) {
        StudentProgress::create(['student_id' => $c['student']->id, 'module_id' => $m->id, 'status' => 'inferred_mastered']);
        WeeklyTarget::create(['student_id' => $c['student']->id, 'module_id' => $m->id, 'week_start_date' => $week, 'is_completed' => false]);
    }
    PracticeAttempt::factory()->create(['student_id' => $c['student']->id, 'module_id' => $started->id, 'is_correct' => false]);

    $planner = app(SprintPlanner::class);
    $first = $planner->choose($c['student'], 'sprint_1m', $c['guardian']);
    expect($first->sprint_module_ids)->not->toContain($started->id)->not->toContain($untouched->id);

    $week0 = WeeklyTarget::where('student_id', $c['student']->id)->where('week_start_date', $week)->pluck('module_id');
    expect($week0)->toContain($started->id)
        ->and($week0)->not->toContain($untouched->id);

    // A double tap: same plan again — nothing moves.
    $targetsBefore = WeeklyTarget::where('student_id', $c['student']->id)->orderBy('id')->pluck('id')->all();
    Carbon::setTestNow(now()->addMinute());
    $second = $planner->choose($c['student'], 'sprint_1m', $c['guardian']);
    expect($second->plan_changed_at->eq($first->plan_changed_at))->toBeTrue()
        ->and($second->sprint_module_ids)->toBe($first->sprint_module_ids)
        ->and(WeeklyTarget::where('student_id', $c['student']->id)->orderBy('id')->pluck('id')->all())->toBe($targetsBefore);

    Notification::assertNotSentTo($c['guardian'], PaceWarningNotification::class);
})->group('scenario:SS-11');

it('says the exam date has passed and offers no forecast or plan choice', function () {
    $c = ssSeed(weeksToExam: -1);

    expect(app(SprintPlanner::class)->forecast($c['student'], 'standard')['passed'])->toBeTrue()
        ->and(app(SprintPlanner::class)->eligibility($c['student'], 'sprint_1m')['reason'])->toBe('The exam date on file has passed.');

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('has passed, so there is nothing to forecast')
        ->assertDontSeeText('topics left in')
        ->assertDontSeeText('Choose');
})->group('scenario:SS-12');

it('offers no sprint until sprints are switched on', function () {
    config(['pacing.sprints_enabled' => (bool) env('PACE_SPRINTS_ENABLED', false)]);
    expect(config('pacing.sprints_enabled'))->toBeFalse();
    $c = ssSeed();

    expect(app(SprintPlanner::class)->eligibility($c['student'], 'sprint_3m')['eligible'])->toBeFalse();
    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertDontSeeText('3-month sprint')
        ->call('choosePlan', 'sprint_3m');
    expect(StudentJourney::where('student_id', $c['student']->id)->value('plan_mode'))->toBe('standard');
})->group('scenario:SS-13');

it('falls back the moment the last sprint topic is mastered mid-week', function () {
    Notification::fake();
    $c = ssSeed(weeksToExam: 5);
    $sprintIds = app(SprintPlanner::class)->choose($c['student'], 'sprint_1m')->sprint_module_ids;
    ssMaster($c['student'], array_slice($sprintIds, 0, -1), daysAgo: 1);

    // The last one is learned through the competency check's own mastery path.
    StudentProgress::create(['student_id' => $c['student']->id, 'module_id' => end($sprintIds), 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);
    app(SprintPlanner::class)->afterMastery($c['student']->id);

    expect(StudentJourney::where('student_id', $c['student']->id)->value('plan_mode'))->toBe('standard');
    $week = WeeklyTarget::where('student_id', $c['student']->id)->where('week_start_date', Carbon::today()->startOfWeek()->toDateString())->pluck('module_id');
    expect($week->diff($sprintIds))->not->toBeEmpty();
    Notification::assertSentTo($c['guardian'], SprintCompletedNotification::class);
})->group('scenario:SS-08');

it('puts a sprint back on the full syllabus once the exam date has passed', function () {
    $c = ssSeed(weeksToExam: 2);
    app(SprintPlanner::class)->choose($c['student'], 'sprint_1m');

    app(WeeklyRollover::class)->runFor($c['student']->fresh(), Carbon::today()->addWeeks(3));

    $journey = StudentJourney::where('student_id', $c['student']->id)->first();
    expect($journey->plan_mode)->toBe('standard')
        ->and($journey->sprint_module_ids)->toBeNull();
})->group('scenario:SS-12');

it('clears the pace note when a sprint is chosen', function () {
    $c = ssSeed(weeksToExam: 5);
    StudentJourney::where('student_id', $c['student']->id)->update(['pace_gap_flagged' => true]);

    app(SprintPlanner::class)->choose($c['student'], 'sprint_1m');

    expect(StudentJourney::where('student_id', $c['student']->id)->value('pace_gap_flagged'))->toBeFalse();
})->group('scenario:SS-11');

it('says plainly when a sprint would cover no more than the full syllabus', function () {
    $c = ssSeed(weeksToExam: 5);   // 1-month sprint: 4 weeks; the full plan has 5

    $sprint = app(SprintPlanner::class)->forecast($c['student'], 'sprint_1m');
    $standard = app(SprintPlanner::class)->forecast($c['student'], 'standard');
    expect($sprint['high'])->toBeLessThanOrEqual($standard['high']);

    Livewire::actingAs($c['guardian'])
        ->test(GuardianProgress::class)
        ->assertSeeText('the full syllabus covers about as many topics');

    // A plan she can't choose yet shows only when it opens — no forecast is worked out for it.
    $far = ssSeed(weeksToExam: 20);
    expect(app(SprintPlanner::class)->forecast($far['student'], 'sprint_3m'))->toMatchArray(['eligible' => false, 'pool' => 0, 'basis' => 'none']);
})->group('scenario:SS-06');

it('stops offering the 3-month sprint once the 1-month window applies — only the 1-month sprint then', function () {
    $planner = app(SprintPlanner::class);

    // 10 weeks out: both windows don't overlap yet — the 3-month sprint is open, the 1-month not yet.
    $mid = ssSeed(weeksToExam: 10);
    expect($planner->eligibility($mid['student'], 'sprint_3m')['eligible'])->toBeTrue()
        ->and($planner->eligibility($mid['student'], 'sprint_1m')['eligible'])->toBeFalse();

    // 5 weeks out (inside the 1-month window of 6): the 3-month sprint can't be chosen.
    $late = ssSeed(weeksToExam: 5);
    expect($planner->eligibility($late['student'], 'sprint_3m'))->toBe(['eligible' => false, 'reason' => 'Too close to the exam for 3 months — the 1-month sprint fits.'])
        ->and($planner->eligibility($late['student'], 'sprint_1m')['eligible'])->toBeTrue();
    expect(fn () => $planner->choose($late['student'], 'sprint_3m'))->toThrow(DomainException::class);

    Livewire::actingAs($late['guardian'])->test(GuardianProgress::class)
        ->assertSeeText('Too close to the exam for 3 months')
        ->call('choosePlan', 'sprint_3m')
        ->assertSeeText('Too close to the exam for 3 months');
    expect(StudentJourney::where('student_id', $late['student']->id)->value('plan_mode'))->toBe('standard');

    // The window follows the 1-month sprint's admin setting.
    config(['pacing.sprints.sprint_1m.eligible_weeks' => 4]);
    expect($planner->eligibility($late['student'], 'sprint_3m')['eligible'])->toBeTrue();
})->group('scenario:SS-14');

it('does not offer a sprint, and still renders the guardian pages, for a child with no journey yet', function () {
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Nia New']);

    $eligibility = app(SprintPlanner::class)->eligibility($student, 'sprint_1m');

    expect($eligibility['eligible'])->toBeFalse()
        ->and($eligibility['reason'])->not->toBeNull()
        ->and(app(SprintPlanner::class)->canSprint($student))->toBeFalse();

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->assertOk();
    Livewire::actingAs($guardian)->test(GuardianProgress::class)->assertOk();
})->group('scenario:SS-15');

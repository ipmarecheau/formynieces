<?php

use App\Livewire\ModuleEntry;
use App\Models\ObjectiveReview;
use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\PastPaperQuestion;
use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\PastPapers\ObjectiveSchedule;
use App\Services\PastPapers\SeaAttemptService;
use App\Services\PastPapers\SeaReadiness;
use App\Services\PastPapers\SeaReviewPicker;
use App\Services\Practice\CompetencyCheck;
use App\Services\Practice\DailyMission;
use App\Services\Practice\MaintenanceDecay;
use Illuminate\Support\Carbon;

/*
 * RQ-01..17 — real-question readiness, the adaptive objective schedule that replaces the 14-day
 * review, and the interleaved picker behind the mission's real questions and the weekly tide.
 * Built on the 2019 paper, e.g. Q7 tests #56 (MATH-013) alone; Q25 tests #57 (MATH-013) and
 * #68 (MATH-016); Q17 tests #111, #112 (MATH-029) and #124 (MATH-030); Q26's #25 sits in MATH-007 or MATH-008.
 */

beforeEach(function () {
    Carbon::setTestNow(Carbon::parse('2026-12-16 09:00:00'));
    $this->modules = seaMathModules();
    importSeaBank([2019]);
    $this->student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);
    $this->q = fn (int $number): PastPaperQuestion => PastPaperQuestion::query()
        ->whereHas('paper', fn ($p) => $p->where('year', 2019)->where('provenance', PastPaper::SEA_REPLICA))
        ->where('number', $number)->firstOrFail();
});

afterEach(fn () => Carbon::setTestNow());

/** Conquer the named levels (codes like 'MATH-013'). */
function rqConquer(object $test, array $codes, ?Carbon $at = null): void
{
    conquerSeaLevels($test->student, collect($codes)->map(fn (string $code) => $test->modules[$code]), $at);
}

/** Answer one mission item and check it. */
function rqAnswer(PastPaperAttempt $attempt, int $position, bool $right, int $seconds = 30): void
{
    $item = $attempt->items()->where('position', $position)->with('version.question')->firstOrFail();
    $item->update(['response' => $right ? seaCorrect($item) : 'zzz', 'seconds_spent' => $seconds]);
    app(SeaAttemptService::class)->checkItem($attempt->fresh(), $position);
}

function rqRow(User $student, int $objectiveId): ?ObjectiveReview
{
    return ObjectiveReview::where('student_id', $student->id)->where('sea_objective_id', $objectiveId)->first();
}

// ---------------------------------------------------------------------------
// Readiness

it('makes a question ready only when every objective it tests is covered', function () {
    $q25 = ($this->q)(25);
    rqConquer($this, ['MATH-013']);

    expect(app(SeaReadiness::class)->isReady($this->student->id, $q25->id))->toBeFalse()
        ->and(app(SeaReadiness::class)->isReady($this->student->id, ($this->q)(7)->id))->toBeTrue();

    rqConquer($this, ['MATH-016']);
    expect(app(SeaReadiness::class)->isReady($this->student->id, $q25->id))->toBeTrue();
})->group('scenario:RQ-01');

it('covers an objective taught in two levels when either one is conquered', function () {
    rqConquer($this, ['MATH-008', 'MATH-021']);

    expect(app(SeaReadiness::class)->isReady($this->student->id, ($this->q)(26)->id))->toBeTrue();
})->group('scenario:RQ-01');

it('says which level unlocks the questions one objective short', function () {
    rqConquer($this, ['MATH-013']);

    $unlock = app(SeaReadiness::class)->nextUnlock($this->student->id);
    expect($unlock)->not->toBeNull()
        ->and($unlock['count'])->toBeGreaterThanOrEqual(1);

    $this->actingAs($this->student)->get(route('student.past-papers'))
        ->assertOk()
        ->assertSee('data-testid="review-unlock"', false)
        ->assertSee('more real questions unlock');
})->group('scenario:RQ-02');

it('drills only ready questions and says which level a topic needs first', function () {
    rqConquer($this, ['MATH-013']);
    $readiness = app(SeaReadiness::class);

    $attempt = app(SeaAttemptService::class)->startDrill($this->student, $this->modules['MATH-013'], null);
    $attempt->items()->with('version')->get()->each(
        fn ($item) => expect($readiness->isReady($this->student->id, $item->version->past_paper_question_id))->toBeTrue()
    );

    $this->actingAs($this->student)->post(route('student.past-papers.drill'), ['module_id' => $this->modules['MATH-016']->id])
        ->assertSessionHas('status', fn (string $message) => str_contains($message, 'first'));
    $this->actingAs($this->student)->get(route('student.past-papers'))
        ->assertSee('first</option>', false)
        // MATH-020's questions (Q4, Q21) wait only on MATH-020 itself.
        ->assertSee($this->modules['MATH-020']->topic.' — conquer this level first', false)
        ->assertDontSee($this->modules['MATH-020']->topic.' — needs '.$this->modules['MATH-020']->topic, false);
})->group('scenario:RQ-03');

it('serves only ready questions in a level exam check', function () {
    rqConquer($this, ['MATH-013']);

    $attempt = app(SeaAttemptService::class)->startCheck($this->student, $this->modules['MATH-013']);
    $readiness = app(SeaReadiness::class);

    expect($attempt->items()->count())->toBeGreaterThan(0);
    $attempt->items()->with('version')->get()->each(
        fn ($item) => expect($readiness->isReady($this->student->id, $item->version->past_paper_question_id))->toBeTrue()
    );
    expect($attempt->items()->with('version')->get()->pluck('version.past_paper_question_id'))->not->toContain(($this->q)(25)->id);
})->group('scenario:RQ-04');

// ---------------------------------------------------------------------------
// The schedule

it('puts covered objectives on her schedule in box 1, no more than 4 due a day', function () {
    rqConquer($this, $this->modules->keys()->all());

    $added = app(ObjectiveSchedule::class)->sync($this->student->id);
    $rows = ObjectiveReview::where('student_id', $this->student->id)->get();

    expect($added)->toBeGreaterThan(4)
        ->and($rows)->toHaveCount($added)
        ->and($rows->every(fn ($r) => $r->box === 1))->toBeTrue()
        ->and($rows->groupBy(fn ($r) => $r->due_at->toDateString())->max(fn ($day) => $day->count()))->toBeLessThanOrEqual(4)
        ->and($rows->min('due_at')->toDateString())->toBe(now()->addDays(3)->toDateString());
    // A second sync adds nothing.
    expect(app(ObjectiveSchedule::class)->sync($this->student->id))->toBe(0);
})->group('scenario:RQ-05');

it('drops the 14-day review for a Mastered level its objectives review, and keeps it for others', function () {
    rqConquer($this, ['MATH-013'], now()->subDays(30));
    $plain = SyllabusModule::factory()->create(['subject' => 'ELA', 'topic' => 'Commas', 'sequence_order' => 90]);
    conquerSeaLevels($this->student, [$plain], now()->subDays(30));

    app(ObjectiveSchedule::class)->sync($this->student->id);
    $reviewed = StudentProgress::where('student_id', $this->student->id)->where('module_id', $this->modules['MATH-013']->id)->first();
    $kept = StudentProgress::where('student_id', $this->student->id)->where('module_id', $plain->id)->first();

    expect($reviewed->isReviewedByObjectives())->toBeTrue()
        ->and($reviewed->reviewDueAt())->toBeNull()
        ->and($reviewed->hasDecayed())->toBeFalse()
        ->and($kept->isReviewedByObjectives())->toBeFalse()
        ->and($kept->reviewDueAt()->toDateString())->toBe(now()->subDays(16)->toDateString())
        ->and($kept->hasDecayed())->toBeTrue();

    app(MaintenanceDecay::class)->run();
    expect($reviewed->fresh()->status)->toBe('mastered')
        ->and($kept->fresh()->status)->toBe('mastered_review');

    // The level page (its island open: the levels before it conquered too) says real questions keep it fresh.
    rqConquer($this, $this->modules->keys()->take(12)->all(), now()->subDays(30));
    $this->actingAs($this->student);
    Livewire\Livewire::test(ModuleEntry::class, ['module' => $this->modules['MATH-013']])
        ->assertSet('reviewedByObjectives', true)
        ->assertSee('data-testid="reviewed-by-objectives"', false);
})->group('scenario:RQ-06');

it('moves a due objective up a box on a right, on-time answer', function () {
    rqConquer($this, ['MATH-013']);
    app(ObjectiveSchedule::class)->sync($this->student->id);
    rqRow($this->student, 56)->update(['due_at' => now()->subHour(), 'box' => 1]);

    $attempt = app(SeaAttemptService::class)->startMission($this->student, [($this->q)(7)->id]);
    rqAnswer($attempt, 1, right: true, seconds: 40);

    $row = rqRow($this->student, 56);
    expect($row->box)->toBe(2)
        ->and($row->due_at->toDateString())->toBe(now()->addDays(7)->toDateString())
        ->and($row->right_count)->toBe(1);
})->group('scenario:RQ-07');

it('keeps a due objective in its box when the right answer is slow', function () {
    rqConquer($this, ['MATH-013']);
    app(ObjectiveSchedule::class)->sync($this->student->id);
    rqRow($this->student, 56)->update(['due_at' => now()->subHour(), 'box' => 2]);

    $attempt = app(SeaAttemptService::class)->startMission($this->student, [($this->q)(7)->id]);
    rqAnswer($attempt, 1, right: true, seconds: 200);

    $row = rqRow($this->student, 56);
    expect($row->box)->toBe(2)
        ->and($row->due_at->toDateString())->toBe(now()->addDays(7)->toDateString());
})->group('scenario:RQ-07');

it('only refreshes the last-seen date on a right answer before the objective is due', function () {
    rqConquer($this, ['MATH-013']);
    app(ObjectiveSchedule::class)->sync($this->student->id);
    $before = rqRow($this->student, 56);

    $attempt = app(SeaAttemptService::class)->startMission($this->student, [($this->q)(7)->id]);
    rqAnswer($attempt, 1, right: true);

    $row = rqRow($this->student, 56);
    expect($row->box)->toBe(1)
        ->and($row->due_at->eq($before->due_at))->toBeTrue()
        ->and($row->last_seen_at->eq(now()))->toBeTrue();
})->group('scenario:RQ-07');

it('sends every objective of a missed question back to box 1, due tomorrow', function () {
    rqConquer($this, ['MATH-029', 'MATH-030']);
    app(ObjectiveSchedule::class)->sync($this->student->id);
    ObjectiveReview::where('student_id', $this->student->id)->whereIn('sea_objective_id', [111, 112, 124])->update(['box' => 3]);

    $attempt = app(SeaAttemptService::class)->startMission($this->student, [($this->q)(17)->id]);
    rqAnswer($attempt, 1, right: false);

    foreach ([111, 112, 124] as $objectiveId) {
        $row = rqRow($this->student, $objectiveId);
        expect($row->box)->toBe(1)
            ->and($row->due_at->toDateString())->toBe(now()->addDay()->toDateString())
            ->and($row->misses_in_row)->toBe(1);
    }
})->group('scenario:RQ-08');

it('sends a level back for a polish after two misses in a row, and restarts it when polished', function () {
    rqConquer($this, ['MATH-013']);
    app(ObjectiveSchedule::class)->sync($this->student->id);
    $progress = StudentProgress::where('student_id', $this->student->id)->where('module_id', $this->modules['MATH-013']->id)->first();

    foreach ([1, 2] as $n) {
        $attempt = app(SeaAttemptService::class)->startMission($this->student, [($this->q)(7)->id]);
        rqAnswer($attempt, 1, right: false);
    }

    expect($progress->fresh()->status)->toBe('mastered_review')
        ->and($progress->fresh()->keepsStar())->toBeTrue()
        ->and(app(DailyMission::class)->for($this->student)['parts'][0]['key'])->toBe('recheck');

    foreach ([0, 1, 2] as $i) {
        PracticeQuestion::create([
            'module_id' => $this->modules['MATH-013']->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => 5,
            'prompt' => "Tricky {$i}", 'options' => ['a', 'b', 'c', 'd'], 'correct_index' => 1, 'explanation' => 'Because.', 'is_active' => true,
        ]);
    }
    $check = app(CompetencyCheck::class);
    $served = $check->serveMaintenance($this->student->id, $this->modules['MATH-013']->id);
    expect($check->gradeMaintenance($this->student->id, $this->modules['MATH-013']->id, $served, $served->mapWithKeys(fn ($q) => [$q->id => 1])->all()))->toBeTrue();

    $row = rqRow($this->student, 56);
    expect($progress->fresh()->status)->toBe('mastered')
        ->and($row->box)->toBe(1)
        ->and($row->misses_in_row)->toBe(0)
        ->and($row->due_at->toDateString())->toBe(now()->addDays(3)->toDateString());
})->group('scenario:RQ-09');

it('never spaces an objective further than 15% of the days left to SEA', function () {
    StudentJourney::create(['student_id' => $this->student->id, 'journey_start' => now()->subMonths(6), 'exam_date' => now()->addDays(40)->toDateString()]);
    $schedule = app(ObjectiveSchedule::class);

    expect($schedule->capDays($this->student->id))->toBe(6)
        ->and($schedule->gapDays($this->student->id, 1))->toBe(3)
        ->and($schedule->gapDays($this->student->id, 4))->toBe(6)
        ->and($schedule->gapDays($this->student->id, 2, atLeast: 30))->toBe(6);
})->group('scenario:RQ-10');

it('counts every auto-marked answer once — drill checks, papers — and never a written answer', function () {
    rqConquer($this, $this->modules->keys()->all());
    app(ObjectiveSchedule::class)->sync($this->student->id);

    // A drill answer counts when checked, and not again when the drill is handed in.
    $drill = app(SeaAttemptService::class)->startDrill($this->student, $this->modules['MATH-013'], null);
    rqAnswer($drill, 1, right: true);
    $item = $drill->items()->where('position', 1)->first();
    $objective = app(SeaReadiness::class)->questionObjectives()[$item->version->past_paper_question_id][0];
    app(SeaAttemptService::class)->submit($drill->fresh());
    expect(rqRow($this->student, $objective)->right_count)->toBe(1)
        ->and($item->fresh()->scheduled_at)->not->toBeNull();

    // A full paper: every auto-marked item is recorded; the written (open) answers are not.
    $paper = app(SeaAttemptService::class)->startExam($this->student, PastPaper::where('year', 2019)->firstOrFail(), PastPaperAttempt::STRATEGY_ORIGINAL);
    app(SeaAttemptService::class)->submit($paper);
    $items = $paper->items()->with('version.question')->get();
    $open = $items->filter(fn ($i) => $i->version->question->answer_type === 'open_rubric');

    expect($open->every(fn ($i) => $i->scheduled_at === null))->toBeTrue()
        ->and($items->reject(fn ($i) => $open->contains($i))->every(fn ($i) => $i->scheduled_at !== null))->toBeTrue()
        ->and(rqRow($this->student, 74)->miss_count)->toBe(0);   // #74 is tested only by Q27, a written answer
})->group('scenario:RQ-11');

it('earns at least the gap she survived when she remembers after a long one', function () {
    rqConquer($this, ['MATH-013']);
    app(ObjectiveSchedule::class)->sync($this->student->id);
    rqRow($this->student, 56)->update(['box' => 2, 'last_seen_at' => now()->subDays(30), 'due_at' => now()->subDays(23)]);

    $attempt = app(SeaAttemptService::class)->startMission($this->student, [($this->q)(7)->id]);
    rqAnswer($attempt, 1, right: true);

    $row = rqRow($this->student, 56);
    expect($row->box)->toBe(3)
        ->and($row->due_at->toDateString())->toBe(now()->addDays(30)->toDateString());
})->group('scenario:RQ-12');

it('picks the question covering the most overdue objective first and never two in a row from one level', function () {
    rqConquer($this, $this->modules->keys()->all());
    app(ObjectiveSchedule::class)->sync($this->student->id);
    ObjectiveReview::where('student_id', $this->student->id)->update(['due_at' => now()->addDays(5)]);
    rqRow($this->student, 56)->update(['due_at' => now()->subDays(6)]);

    $picked = app(SeaReviewPicker::class)->pick($this->student->id, 10);
    $readiness = app(SeaReadiness::class);
    $levelOf = fn (int $id): int => $readiness->objectiveModules()[$readiness->questionObjectives()[$id][0]][0];

    expect($picked[0])->toBe(($this->q)(7)->id)
        ->and($picked)->toHaveCount(10)
        ->and(PastPaperQuestion::whereIn('id', $picked)->where('answer_type', 'open_rubric')->exists())->toBeFalse();
    foreach (array_slice($picked, 1) as $i => $id) {
        expect($levelOf($id))->not->toBe($levelOf($picked[$i]));
    }
})->group('scenario:RQ-13');

it('makes the mission exam mix real SEA questions answered in the booklet', function () {
    rqConquer($this, $this->modules->keys()->all());

    $mission = app(DailyMission::class)->for($this->student);
    $part = collect($mission['parts'])->firstWhere('key', 'mix');

    expect($part['label'])->toBe('Real SEA questions')
        ->and($mission['mix'])->toBe([]);

    $this->actingAs($this->student)->get(route('student.mission.sea'))->assertRedirect();
    $attempt = PastPaperAttempt::where('mode', PastPaperAttempt::MODE_MISSION)->firstOrFail();
    expect($attempt->items()->count())->toBe(DailyMission::MIX_SIZE);
    // Opening it again keeps the same attempt.
    $this->actingAs($this->student)->get(route('student.mission.sea'))->assertRedirect(route('student.past-papers.attempt', $attempt));
    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))
        ->assertOk()->assertSee('Check answer')->assertSee("Today's mission");
})->group('scenario:RQ-14');

it('keeps the bank exam mix for a child with no ready real questions', function () {
    $module = SyllabusModule::factory()->create(['subject' => 'ELA', 'topic' => 'Nouns', 'sequence_order' => 95]);
    foreach ([0, 1, 2] as $i) {
        PracticeQuestion::create(['module_id' => $module->id, 'subject' => 'ELA', 'sea_section' => 'A', 'difficulty' => 3,
            'prompt' => "Q{$i}", 'options' => ['a', 'b'], 'correct_index' => 0, 'explanation' => 'x', 'is_active' => true]);
    }
    conquerSeaLevels($this->student, [$module]);

    $mission = app(DailyMission::class)->for($this->student);
    expect($mission['mix'])->not->toBeEmpty()
        ->and(collect($mission['parts'])->firstWhere('key', 'mix')['label'])->toBe('Exam mix');
})->group('scenario:RQ-14');

it('ticks the real-question part once both questions are checked', function () {
    rqConquer($this, $this->modules->keys()->all());
    $attempt = app(DailyMission::class)->seaAttempt($this->student);

    rqAnswer($attempt, 1, right: true);
    expect(collect(app(DailyMission::class)->for($this->student)['parts'])->firstWhere('key', 'mix')['done'])->toBeFalse();

    rqAnswer($attempt, 2, right: false);
    expect(collect(app(DailyMission::class)->for($this->student)['parts'])->firstWhere('key', 'mix')['done'])->toBeTrue();
})->group('scenario:RQ-15');

it('runs a timed weekly mixed tide, one a week', function () {
    rqConquer($this, $this->modules->keys()->all());

    $this->actingAs($this->student)->post(route('student.past-papers.tide'))->assertRedirect();
    $tide = PastPaperAttempt::where('mode', PastPaperAttempt::MODE_TIDE)->firstOrFail();
    $marks = $tide->items()->sum('max_marks');

    expect($tide->items()->count())->toBe(SeaAttemptService::TIDE_SIZE)
        ->and($tide->time_limit_seconds)->toBe(max(300, $marks * 90));
    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $tide))->assertSee('data-testid="timer"', false)->assertSee('Hand in paper');

    // Starting again carries on the same tide; once handed in, the next one waits for Monday.
    $this->actingAs($this->student)->post(route('student.past-papers.tide'))->assertRedirect(route('student.past-papers.attempt', $tide));
    $this->actingAs($this->student)->post(route('student.past-papers.submit', $tide));
    $this->actingAs($this->student)->post(route('student.past-papers.tide'))->assertSessionHas('status', fn ($m) => str_contains($m, 'Monday'));
    $this->actingAs($this->student)->get(route('student.past-papers'))->assertSee('data-testid="tide-done"', false);

    Carbon::setTestNow(now()->next(Carbon::MONDAY)->setTime(9, 0));
    $this->actingAs($this->student)->post(route('student.past-papers.tide'));
    expect(PastPaperAttempt::where('mode', PastPaperAttempt::MODE_TIDE)->count())->toBe(2);
})->group('scenario:RQ-16');

it('shows her review at a glance on the hub', function () {
    rqConquer($this, ['MATH-013']);
    app(ObjectiveSchedule::class)->sync($this->student->id);
    rqRow($this->student, 56)->update(['due_at' => now()->subDay()]);

    $ready = count(app(SeaReadiness::class)->readyQuestionIds($this->student->id));

    $this->actingAs($this->student)->get(route('student.past-papers'))
        ->assertOk()
        ->assertSeeInOrder(['data-testid="review-due">', '1</b>'], false)
        ->assertSeeInOrder(['data-testid="review-ready">', $ready.'</b>'], false)
        ->assertSee('data-testid="review-unlock"', false);
})->group('scenario:RQ-17');

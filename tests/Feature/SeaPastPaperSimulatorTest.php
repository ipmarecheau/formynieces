<?php

use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\PastPaperQuestionVersion;
use App\Models\SeaObjective;
use App\Models\StudentProgress;
use App\Models\User;
use App\Services\PastPapers\ExamReadiness;
use App\Services\PastPapers\SeaAttemptService;
use App\Services\PastPapers\SeaQuestionPool;
use App\Services\PastPapers\SeaReadiness;
use Illuminate\Support\Carbon;

/*
 * PB-05..16, PB-20..23 — the exam simulator, drills and the exam-grade mastery check.
 */

beforeEach(function () {
    Carbon::setTestNow(now()->startOfSecond());
    $this->modules = seaMathModules();
    importSeaBank([2019]);
    $this->paper = PastPaper::where('year', 2019)->firstOrFail();
    $this->guardian = User::factory()->create(['role' => 'guardian']);
    $this->student = User::factory()->create(['role' => 'student', 'parent_id' => $this->guardian->id]);
});

it('lists every paper newest first with her best score', function () {
    importSeaBank([2018]);
    $paper2018 = PastPaper::where('year', 2018)->first();
    PastPaperAttempt::create([
        'student_id' => $this->student->id, 'mode' => 'exam', 'past_paper_id' => $paper2018->id,
        'started_at' => now()->subHour(), 'submitted_at' => now(), 'score' => 60, 'auto_marks' => 80,
    ]);

    $this->actingAs($this->student)->get(route('student.past-papers'))
        ->assertOk()
        ->assertSeeInOrder(['2019', '2018'])
        ->assertSeeText('Best 75%')
        ->assertSee('data-testid="best-2018"', false)
        ->assertSeeText('61 versions of every question');
})->group('scenario:PB-05');

it('opens the original paper as the real booklet with a 75-minute clock', function () {
    $this->actingAs($this->student)
        ->post(route('student.past-papers.start', $this->paper), ['strategy' => 'original'])
        ->assertRedirect();

    $attempt = PastPaperAttempt::firstOrFail();
    $q1 = $this->paper->questions()->where('number', 1)->first()->versions()->where('version', 0)->first();

    expect($attempt->time_limit_seconds)->toBe(75 * 60)
        ->and($attempt->items()->count())->toBe(45)
        ->and($attempt->items->pluck('version.version')->unique()->all())->toBe([0]);

    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))
        ->assertOk()
        ->assertSee('class="exam-page"', false)
        ->assertSee('<div class="section-heading">SECTION 1</div>', false)
        ->assertSee('class="exam-box"', false)
        ->assertSee('GO ON TO THE NEXT PAGE')
        ->assertSee('04234011/T&amp;T SEA 2019', false)
        ->assertSee($q1->prompt_html, false)
        ->assertSee('data-testid="timer"', false)
        ->assertSee('75:00')
        ->assertSee('css/sea-exam.css', false);
})->group('scenario:PB-06');

it('serves the repo stylesheet unchanged', function () {
    expect(file_get_contents(public_path('css/sea-exam.css')))
        ->toBe(file_get_contents(resource_path('sea-papers/framework/exam_styles.css')));
})->group('scenario:PB-06');

it('gives a fresh version of drill versions she has not seen', function () {
    // She has already seen versions 1..59 of every question; only 60 is unseen.
    $seenAttempt = PastPaperAttempt::create(['student_id' => $this->student->id, 'mode' => 'drill', 'started_at' => now()]);
    $seen = PastPaperQuestionVersion::whereBetween('version', [1, 59])->get();
    $seen->values()->each(fn ($v, $i) => $seenAttempt->items()->create(['past_paper_question_version_id' => $v->id, 'position' => $i + 1, 'max_marks' => 1]));

    $this->actingAs($this->student)->post(route('student.past-papers.start', $this->paper), ['strategy' => 'fresh']);

    $attempt = PastPaperAttempt::where('mode', 'exam')->firstOrFail();
    expect($attempt->version_strategy)->toBe('fresh')
        ->and($attempt->items()->with('version')->get()->pluck('version.version')->unique()->all())->toBe([60]);
})->group('scenario:PB-07');

it('keeps answers and worked solutions out of the page until it is handed in', function () {
    $this->actingAs($this->student)->post(route('student.past-papers.start', $this->paper), ['strategy' => 'original']);
    $attempt = PastPaperAttempt::firstOrFail();

    $html = $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))->getContent();

    $attempt->items()->with('version')->get()->each(function ($item) use ($html) {
        expect($html)->not->toContain($item->version->solution_html);
    });
    expect($html)->not->toContain('sym-sol')
        ->and($html)->not->toContain('"answer"');
})->group('scenario:PB-08');

it('saves each answer with the seconds spent on it, and resumes where she left off', function () {
    $this->actingAs($this->student)->post(route('student.past-papers.start', $this->paper), ['strategy' => 'original']);
    $attempt = PastPaperAttempt::firstOrFail();

    $this->actingAs($this->student)
        ->postJson(route('student.past-papers.save', $attempt), ['position' => 3, 'response' => '47', 'seconds' => 40])
        ->assertOk()->assertJson(['saved' => true, 'submitted' => false]);

    $item = $attempt->items()->where('position', 3)->first();
    expect($item->response)->toBe('47')->and($item->seconds_spent)->toBe(40);

    // Coming back resumes the same sitting with her answer in place and the clock still running.
    Carbon::setTestNow(now()->addMinutes(10));
    $this->actingAs($this->student)->post(route('student.past-papers.start', $this->paper), ['strategy' => 'original']);
    expect(PastPaperAttempt::count())->toBe(1);
    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))
        ->assertSee('value="47"', false)
        ->assertSee('65:00');
})->group('scenario:PB-09');

it("won't let another child open or save to her paper", function () {
    $this->actingAs($this->student)->post(route('student.past-papers.start', $this->paper), ['strategy' => 'original']);
    $attempt = PastPaperAttempt::firstOrFail();
    $other = User::factory()->create(['role' => 'student']);

    $this->actingAs($other)->get(route('student.past-papers.attempt', $attempt))->assertNotFound();
    $this->actingAs($other)->postJson(route('student.past-papers.save', $attempt), ['position' => 1, 'response' => '1', 'seconds' => 1])->assertNotFound();
})->group('scenario:PB-09');

it('marks the handed-in paper on the server with a strand breakdown and worked solutions', function () {
    $this->actingAs($this->student)->post(route('student.past-papers.start', $this->paper), ['strategy' => 'original']);
    $attempt = PastPaperAttempt::firstOrFail();
    $items = $attempt->items()->with('version.question')->get();

    // Right on the first 10 auto-marked questions, wrong on the next one, the rest blank.
    $auto = $items->reject(fn ($i) => $i->version->question->answer_type === 'open_rubric')->values();
    $auto->take(10)->each(fn ($i) => $i->update(['response' => seaCorrect($i)]));
    $wrong = $auto[10];
    $wrong->update(['response' => '999999']);

    $this->actingAs($this->student)->post(route('student.past-papers.submit', $attempt))->assertRedirect();
    $attempt->refresh();
    $expectedScore = $auto->take(10)->sum('max_marks');

    expect($attempt->isSubmitted())->toBeTrue()
        ->and($attempt->score)->toBe($expectedScore)
        ->and($attempt->auto_marks + $attempt->open_marks)->toBe(90)
        ->and(array_sum(array_column($attempt->strand_breakdown, 'earned')))->toBe($expectedScore)
        ->and($wrong->fresh()->is_correct)->toBeFalse()
        ->and($wrong->fresh()->marks_awarded)->toBe(0);

    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))
        ->assertOk()
        ->assertSee('data-testid="score-banner"', false)
        ->assertSee("{$expectedScore} / {$attempt->auto_marks}")
        ->assertSee('grade-badge ok', false)
        ->assertSee('grade-badge err', false)
        ->assertSee($wrong->version->solution_html, false)
        ->assertSee('Show me how');
})->group('scenario:PB-10');

it('hands the paper in for her when the 75 minutes run out', function () {
    $this->actingAs($this->student)->post(route('student.past-papers.start', $this->paper), ['strategy' => 'original']);
    $attempt = PastPaperAttempt::firstOrFail();
    $first = $attempt->items()->where('position', 1)->first();
    $first->update(['response' => seaCorrect($first)]);

    Carbon::setTestNow(now()->addMinutes(76));

    $this->actingAs($this->student)
        ->postJson(route('student.past-papers.save', $attempt), ['position' => 2, 'response' => '5', 'seconds' => 5])
        ->assertJson(['saved' => false, 'submitted' => true]);

    $attempt->refresh();
    expect($attempt->isSubmitted())->toBeTrue()
        ->and($attempt->score)->toBe($first->max_marks)
        ->and($attempt->seconds_used)->toBe(75 * 60)
        ->and($attempt->items()->where('position', 2)->first()->response)->toBeNull();
})->group('scenario:PB-11');

it('reports written explanations as self-checked, outside the auto score', function () {
    $paperWithOpen = PastPaper::seaReplica()->whereHas('questions', fn ($q) => $q->where('answer_type', 'open_rubric'))->first();
    if (! $paperWithOpen) {
        importSeaBank([]);
        $paperWithOpen = PastPaper::seaReplica()->whereHas('questions', fn ($q) => $q->where('answer_type', 'open_rubric'))->firstOrFail();
    }
    $this->actingAs($this->student)->post(route('student.past-papers.start', $paperWithOpen), ['strategy' => 'original']);
    $attempt = PastPaperAttempt::firstOrFail();
    $open = $attempt->items()->whereHas('version.question', fn ($q) => $q->where('answer_type', 'open_rubric'))->first();
    $open->update(['response' => ['Because the sides are equal', '', '']]);

    $this->actingAs($this->student)->post(route('student.past-papers.submit', $attempt));

    expect($open->fresh()->is_correct)->toBeNull()
        ->and($attempt->fresh()->open_marks)->toBeGreaterThanOrEqual($open->max_marks);
    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))
        ->assertSee('Self-check ('.$open->max_marks.'m) — see solution')
        ->assertSee('Written Self-Check');
})->group('scenario:PB-12');

it('drills five real questions from one of her topics', function () {
    conquerSeaLevels($this->student, $this->modules);   // RQ-03: drills serve ready questions
    $module = $this->modules['MATH-013'];

    $this->actingAs($this->student)->post(route('student.past-papers.drill'), ['module_id' => $module->id])->assertRedirect();

    $attempt = PastPaperAttempt::where('mode', 'drill')->firstOrFail();
    $poolIds = app(SeaQuestionPool::class)->forModule($module->id)->pluck('id');
    $items = $attempt->items()->with('version')->get();

    expect($items)->toHaveCount(min(5, $poolIds->count()))
        ->and($items->every(fn ($i) => $poolIds->contains($i->version->past_paper_question_id)))->toBeTrue();
    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))
        ->assertOk()->assertSee('class="exam-page"', false)->assertSee('Check answer')
        ->assertSee('/60</span>', false)
        ->assertDontSee('/15</span>', false);
})->group('scenario:PB-13');

it('drills one MOE objective', function () {
    conquerSeaLevels($this->student, $this->modules);   // RQ-03: drills serve ready questions
    importSeaBank([]);
    $objective = SeaObjective::find(58);

    $this->actingAs($this->student)->post(route('student.past-papers.drill'), ['objective_id' => 58])->assertRedirect();

    $attempt = PastPaperAttempt::where('mode', 'drill')->firstOrFail();
    expect($attempt->sea_objective_id)->toBe(58)
        ->and($attempt->items)->not->toBeEmpty();
    $attempt->items()->with('version.question.objectives')->get()->each(
        fn ($i) => expect($i->version->question->objectives->pluck('id'))->toContain($objective->id)
    );
})->group('scenario:PB-14');

it('serves versions she has not seen first in a drill', function () {
    conquerSeaLevels($this->student, $this->modules);   // RQ-03: drills serve ready questions
    $module = $this->modules['MATH-013'];
    $first = app(SeaAttemptService::class)->startDrill($this->student, $module, null);
    $seenIds = $first->items()->pluck('past_paper_question_version_id');

    $second = app(SeaAttemptService::class)->startDrill($this->student, $module, null);

    expect($second->items()->pluck('past_paper_question_version_id')->intersect($seenIds))->toBeEmpty();
})->group('scenario:PB-15');

it('marks a drill question at once and reveals its worked solution', function () {
    conquerSeaLevels($this->student, $this->modules);   // RQ-03: drills serve ready questions
    $attempt = app(SeaAttemptService::class)->startDrill($this->student, $this->modules['MATH-013'], null);
    $item = $attempt->items()->with('version.question')->first();

    $this->actingAs($this->student)->postJson(route('student.past-papers.save', $attempt), ['position' => 1, 'response' => seaCorrect($item), 'seconds' => 12]);
    $this->actingAs($this->student)->postJson(route('student.past-papers.check-item', [$attempt, 1]))
        ->assertOk()
        ->assertJson(['correct' => true, 'solution_html' => $item->version->solution_html]);

    expect($item->fresh()->checked_at)->not->toBeNull()
        ->and($item->fresh()->marks_awarded)->toBe($item->max_marks);
    // A checked answer can no longer be changed.
    $this->actingAs($this->student)->postJson(route('student.past-papers.save', $attempt), ['position' => 1, 'response' => 'x', 'seconds' => 1])
        ->assertJson(['saved' => false]);
})->group('scenario:PB-16');

it('offers an exam check of 3 unseen real questions once a level is mastered', function () {
    $module = $this->modules['MATH-013'];
    StudentProgress::create(['student_id' => $this->student->id, 'module_id' => $module->id, 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);

    expect(app(ExamReadiness::class)->forModule($this->student->id, $module->id)['status'])->toBe(ExamReadiness::DUE);

    $this->actingAs($this->student)->post(route('practice.exam-check', $module))->assertRedirect();
    $attempt = PastPaperAttempt::where('mode', 'check')->firstOrFail();

    $ids = app(SeaQuestionPool::class)->forModule($module->id)->where('answer_type', '!=', 'open_rubric')->pluck('id')->all();
    // RQ-04: only questions whose every objective is taught by a level she has conquered.
    expect($attempt->items()->count())->toBe(min(3, app(SeaReadiness::class)->statusOf($this->student->id, $ids)['ready']))
        ->and($attempt->time_limit_seconds)->toBeGreaterThan(0);
})->group('scenario:PB-20');

it('does not offer the exam check before the level is conquered', function () {
    $module = $this->modules['MATH-013'];

    expect(app(ExamReadiness::class)->forModule($this->student->id, $module->id)['status'])->toBe(ExamReadiness::LOCKED);
})->group('scenario:PB-20');

it('marks the level exam-ready when she gets 2 of the 3 right', function () {
    $module = $this->modules['MATH-013'];
    $progress = StudentProgress::create(['student_id' => $this->student->id, 'module_id' => $module->id, 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);
    $attempt = app(SeaAttemptService::class)->startCheck($this->student, $module);
    $attempt->items()->with('version.question')->get()->take(2)->each(fn ($i) => $i->update(['response' => seaCorrect($i)]));

    $this->actingAs($this->student)->post(route('student.past-papers.submit', $attempt));

    expect($attempt->fresh()->passed)->toBeTrue()
        ->and($progress->fresh()->exam_ready_at)->not->toBeNull()
        ->and(app(ExamReadiness::class)->forModule($this->student->id, $module->id)['status'])->toBe(ExamReadiness::READY);
})->group('scenario:PB-21');

it('keeps her star and offers help when she misses the exam check', function () {
    $module = $this->modules['MATH-013'];
    $progress = StudentProgress::create(['student_id' => $this->student->id, 'module_id' => $module->id, 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);
    $attempt = app(SeaAttemptService::class)->startCheck($this->student, $module);

    $this->actingAs($this->student)->post(route('student.past-papers.submit', $attempt));

    $state = app(ExamReadiness::class)->forModule($this->student->id, $module->id);
    expect($attempt->fresh()->passed)->toBeFalse()
        ->and($progress->fresh()->status)->toBe('mastered')
        ->and($progress->fresh()->exam_ready_at)->toBeNull()
        ->and($state['status'])->toBe(ExamReadiness::DUE)
        ->and($state['missed'])->toBeTrue();
    $this->actingAs($this->student)->get(route('student.past-papers.attempt', $attempt))
        ->assertSee('Not exam-ready yet.')->assertSee('Show me how');

    // The retry draws fresh questions.
    $retry = app(SeaAttemptService::class)->startCheck($this->student, $module);
    expect($retry->items()->pluck('past_paper_question_version_id')->intersect($attempt->items()->pluck('past_paper_question_version_id')))->toBeEmpty();
})->group('scenario:PB-22');

it('makes the exam check due again 14 days after she became exam-ready', function () {
    $module = $this->modules['MATH-013'];
    StudentProgress::create(['student_id' => $this->student->id, 'module_id' => $module->id, 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now(), 'exam_ready_at' => now()]);

    expect(app(ExamReadiness::class)->forModule($this->student->id, $module->id)['status'])->toBe(ExamReadiness::READY);

    Carbon::setTestNow(now()->addDays(14)->addMinute());

    expect(app(ExamReadiness::class)->forModule($this->student->id, $module->id)['status'])->toBe(ExamReadiness::DUE);
})->group('scenario:PB-23');

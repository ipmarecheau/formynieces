<?php

use App\Models\PastPaper;
use App\Models\PastPaperQuestion;
use App\Models\User;
use App\Services\PastPapers\SeaAnswerMarker;
use App\Services\PastPapers\SeaAttemptService;

/*
 * PB-01, PB-05..09 — every SEA paper, not only 2019, has the full feature set: complete data,
 * the booklet with an answer control for every question, server marking and worked solutions.
 */

beforeEach(function () {
    seaMathModules();
});

dataset('sea years', [2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2025]);

it('gives every question 61 versions, a level, objectives and a worked solution', function (int $year) {
    importSeaBank([$year]);
    $paper = PastPaper::where('year', $year)->firstOrFail();

    $questions = $paper->questions()->withCount('versions', 'objectives')->with('versions')->get();

    expect($questions)->not->toBeEmpty()
        ->and($paper->duration_minutes)->toBe(75)
        ->and($paper->total_marks)->toBe($questions->sum('marks'));
    $questions->each(function (PastPaperQuestion $q) use ($year) {
        expect($q->versions_count)->toBe(61, "{$year} Q{$q->number} versions")
            ->and($q->objectives_count)->toBeGreaterThan(0, "{$year} Q{$q->number} objectives")
            ->and($q->syllabus_module_id)->not->toBeNull()
            ->and(filled($q->render_source))->toBeTrue();
        $q->versions->each(fn ($v) => expect(filled($v->solution_html))->toBeTrue("{$year} Q{$q->number} v{$v->version} solution")
            ->and(filled($v->prompt_html) || filled($v->diagram_html))->toBeTrue("{$year} Q{$q->number} v{$v->version} has nothing to show"));
    });
})->with('sea years')->group('scenario:PB-01');

it('sits the paper in the booklet, marks full answers full marks and shows every worked solution', function (int $year) {
    importSeaBank([$year]);
    $paper = PastPaper::where('year', $year)->firstOrFail();
    $student = User::factory()->create(['role' => 'student', 'parent_id' => User::factory()->create(['role' => 'guardian'])->id, 'onboarding_completed_at' => now()]);
    $service = app(SeaAttemptService::class);
    $marker = app(SeaAnswerMarker::class);

    foreach (['original', 'fresh'] as $strategy) {
        $attempt = $service->startExam($student, $paper, $strategy);
        $items = $attempt->items()->with('version.question')->get();
        $count = $paper->questions()->count();

        $html = $this->actingAs($student)->get(route('student.past-papers.attempt', $attempt))->assertOk()->getContent();
        expect(substr_count($html, 'data-testid="question"'))->toBe($count, "{$year} {$strategy} booklet")
            ->and($html)->not->toContain('sym-sol');

        $items->each(fn ($i) => $i->update(['response' => $marker->correctResponse($i->version->question->answer_type, $i->version->answer, $i->version->sample_text)]));
        $service->submit($attempt->refresh());
        $attempt->refresh();

        $autoMarks = $items->reject(fn ($i) => $i->version->question->answer_type === 'open_rubric')->sum('max_marks');
        expect($attempt->score)->toBe($autoMarks, "{$year} {$strategy} score")
            ->and($attempt->auto_marks)->toBe($autoMarks);

        $review = $this->get(route('student.past-papers.attempt', $attempt))->assertOk()->assertSee('data-testid="score-banner"', false)->getContent();
        expect(substr_count($review, 'class="solution-drawer"></div>'))->toBe(0, "{$year} {$strategy} missing solutions");
    }
})->with('sea years')->group('scenario:PB-05');

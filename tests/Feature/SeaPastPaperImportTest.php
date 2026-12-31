<?php

use App\Models\PaperSitting;
use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\PastPaperQuestion;
use App\Models\PastPaperQuestionVersion;
use App\Models\PracticeQuestion;
use App\Models\SeaObjective;
use App\Models\User;
use App\Services\PastPapers\PastPaperService;
use App\Services\PastPapers\SeaAnswerMarker;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

/*
 * PB-01..04 — importing the SEA past paper bank (resources/sea-papers) faithfully and linking it
 * to our syllabus.
 */

beforeEach(function () {
    $this->modules = seaMathModules();
});

it('imports all 20 papers, 923 questions and 56,303 versions', function () {
    $result = importSeaBank([]);

    expect($result['papers'])->toBe(20)
        ->and($result['questions'])->toBe(923)
        ->and($result['versions'])->toBe(56303)
        ->and(PastPaper::seaReplica()->count())->toBe(20)
        ->and(PastPaperQuestion::where('provenance', PastPaper::SEA_REPLICA)->count())->toBe(923)
        ->and(PastPaperQuestionVersion::count())->toBe(56303);
})->group('scenario:PB-01');

it("keeps the repo's own HTML, answer and worked solution for every version", function () {
    importSeaBank([2025]);

    $paper = PastPaper::where('year', 2025)->firstOrFail();
    $q1 = $paper->questions()->where('spec_key', 'q1')->firstOrFail();
    $original = $q1->versions()->where('version', 0)->firstOrFail();

    // 2025 Q1: the six-rod abacus showing 306 243 (spec variant 0 = [3,0,6,2,4,3]).
    expect($paper->exam_code)->toBe('04234011/T&T SEA 2025')
        ->and($paper->duration_minutes)->toBe(75)
        ->and($paper->total_marks)->toBe(75)
        ->and($q1->section)->toBe(1)
        ->and($q1->answer_type)->toBe('number')
        ->and($q1->render_source)->toContain('render(digits)')
        ->and($q1->versions()->count())->toBe(61)
        ->and($original->params)->toBe([3, 0, 6, 2, 4, 3])
        ->and($original->prompt_html)->toBe('<p class="q-text">Write the numeral represented below.</p>')
        ->and($original->diagram_html)->toContain('aria-label="Six-rod abacus"')
        ->and($original->answer)->toBe(306243)
        ->and($original->solution_html)->toContain('<b>306 243</b>');
})->group('scenario:PB-01');

it("marks every version's own answer right, the way the repo's auditor does", function () {
    importSeaBank([]);
    $marker = app(SeaAnswerMarker::class);
    $wrong = [];

    PastPaperQuestionVersion::with('question.paper')->chunkById(2000, function ($versions) use ($marker, &$wrong) {
        foreach ($versions as $version) {
            $q = $version->question;
            $response = $marker->correctResponse($q->answer_type, $version->answer, $version->sample_text);
            $result = $marker->isCorrect($q->answer_type, $response, $version->answer, $q->answer_meta ?? []);
            if ($result === false) {
                $wrong[] = "{$q->paper->year} {$q->spec_key} v{$version->version}";
            }
        }
    });

    expect($wrong)->toBe([]);
})->group('scenario:PB-01');

it('links every question to MOE objectives and every objective to a Math module', function () {
    $result = importSeaBank([2019]);

    expect($result['objectives'])->toBe(189)
        ->and(SeaObjective::count())->toBe(189)
        ->and(SeaObjective::doesntHave('modules')->count())->toBe(0)
        ->and(PastPaperQuestion::doesntHave('objectives')->count())->toBe(0)
        ->and(PastPaperQuestion::whereNull('syllabus_module_id')->count())->toBe(0);

    // Objective #58 "Calculate fractions of a collection or set" is taught by MATH-015.
    expect(SeaObjective::find(58)->modules->pluck('code')->all())->toContain('MATH-015');
})->group('scenario:PB-02');

it("puts a Section 3 question in its strand's multi-step Section III module", function () {
    importSeaBank([2019]);

    $sectionThree = PastPaperQuestion::where('section', 3)->with('objectives', 'module')->get();

    expect($sectionThree)->not->toBeEmpty();
    $sectionThree->each(function (PastPaperQuestion $q) {
        $expected = [
            'Number' => 'MATH-027', 'Geometry' => 'MATH-035',
            'Measurement' => 'MATH-045', 'Statistics' => 'MATH-051',
        ][$q->objectives->first()->strand];
        expect($q->module->code)->toBe($expected);
    });
})->group('scenario:PB-02');

it('re-imports without duplicates and keeps attempts and admin mapping edits', function () {
    importSeaBank([2019]);
    $student = User::factory()->create(['role' => 'student']);
    $version = PastPaperQuestionVersion::firstOrFail();
    $attempt = PastPaperAttempt::create([
        'student_id' => $student->id, 'mode' => 'exam', 'past_paper_id' => $version->question->past_paper_id,
        'started_at' => now(),
    ]);
    $attempt->items()->create(['past_paper_question_version_id' => $version->id, 'position' => 1, 'max_marks' => 1, 'response' => '12']);
    $version->update(['solution_steps' => [['id' => 's1']], 'steps_status' => 'verified']);

    // An admin re-points objective #58 at MATH-016 only.
    DB::table('sea_objective_module')->where('sea_objective_id', 58)->delete();
    DB::table('sea_objective_module')->insert(['sea_objective_id' => 58, 'syllabus_module_id' => $this->modules['MATH-016']->id, 'is_primary' => true]);

    importSeaBank([2019]);

    expect(PastPaper::seaReplica()->count())->toBe(1)
        ->and(PastPaperQuestion::count())->toBe(45)
        ->and(PastPaperQuestionVersion::count())->toBe(2745)
        ->and($attempt->items()->first()->version->is($version))->toBeTrue()
        ->and($version->fresh()->steps_status)->toBe('verified')
        ->and(SeaObjective::find(58)->modules->pluck('code')->all())->toBe(['MATH-016']);
})->group('scenario:PB-04');

it('upgrades an old 16-version bank to 61 versions without touching what she has done', function () {
    importSeaBank([2019]);
    // The bank as it was before the repo grew from 15 to 60 drills.
    PastPaperQuestionVersion::where('version', '>', 15)->delete();
    $student = User::factory()->create(['role' => 'student']);
    $version = PastPaperQuestionVersion::where('version', 7)->firstOrFail();
    $attempt = PastPaperAttempt::create([
        'student_id' => $student->id, 'mode' => 'drill', 'started_at' => now(),
    ]);
    $attempt->items()->create(['past_paper_question_version_id' => $version->id, 'position' => 1, 'max_marks' => 1, 'response' => '12']);
    $version->update(['solution_steps' => [['id' => 's1']], 'steps_status' => 'verified']);
    expect(PastPaperQuestionVersion::count())->toBe(720);

    importSeaBank([2019]);

    $question = $version->question;
    expect(PastPaperQuestionVersion::count())->toBe(2745)
        ->and($question->versions()->pluck('version')->all())->toBe(range(0, 60))
        ->and($attempt->items()->first()->version->is($version))->toBeTrue()
        ->and($version->fresh()->steps_status)->toBe('verified');
})->group('scenario:PB-04');

it('re-imports a paper whose written-answer questions have no fixed answer', function () {
    importSeaBank([2001]);
    $version = PastPaperQuestionVersion::whereHas('question', fn ($q) => $q->where('spec_key', 'q36'))->where('version', 0)->firstOrFail();
    expect($version->answer)->toBeNull();

    importSeaBank([2001]);

    expect(PastPaperQuestionVersion::count())->toBe(2684)
        ->and($version->fresh()->answer)->toBeNull();
})->group('scenario:PB-04');

it('keeps the SEA replica papers out of the printable paper composer', function () {
    importSeaBank([2019]);
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);
    $student->progress()->create(['module_id' => $this->modules['MATH-001']->id, 'status' => 'mastered']);

    expect(fn () => app(PastPaperService::class)->compose($student, 'Math'))
        ->toThrow(ModelNotFoundException::class);
    expect(PaperSitting::count())->toBe(0);
})->group('scenario:PB-01');

it("never touches the school's own past papers or the practice question bank", function () {
    $own = PastPaper::create(['title' => 'Our mock paper', 'subject' => 'Math', 'is_published' => true, 'source_ref' => 'mock_2024']);
    $ownQuestion = $own->questions()->create(['number' => 1, 'prompt' => 'What is 2 + 2?', 'correct_answer' => '4', 'syllabus_module_id' => $this->modules['MATH-001']->id]);
    $practice = PracticeQuestion::factory()->create();

    importSeaBank([2019]);
    importSeaBank([2019]);

    expect($own->fresh()->only('title', 'provenance', 'source_ref'))->toBe(['title' => 'Our mock paper', 'provenance' => 'real', 'source_ref' => 'mock_2024'])
        ->and($ownQuestion->fresh()->prompt)->toBe('What is 2 + 2?')
        ->and($own->questions()->count())->toBe(1)
        ->and(PracticeQuestion::count())->toBe(1)
        ->and($practice->fresh()->updated_at->equalTo($practice->updated_at))->toBeTrue();
})->group('scenario:PB-04');

it('refuses to take over a non-SEA paper that uses the same reference', function () {
    $own = PastPaper::create(['title' => 'Our 2019 copy', 'subject' => 'Math', 'is_published' => true, 'source_ref' => 'sea_2019_math']);

    expect(fn () => importSeaBank([2019]))->toThrow(RuntimeException::class, 'already uses the reference sea_2019_math');
    expect($own->fresh()->title)->toBe('Our 2019 copy')
        ->and($own->fresh()->provenance)->toBe('real')
        ->and(PastPaperQuestion::count())->toBe(0);
})->group('scenario:PB-04');

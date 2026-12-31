<?php

use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\PastPaperQuestionVersion;
use App\Models\User;
use App\Services\LlmBudget;
use App\Services\PastPapers\SeaAttemptService;
use Illuminate\Support\Facades\Http;

/*
 * PB-17..19 — "Show me how": verified step-by-step walks built from each question's stored logic.
 */

beforeEach(function () {
    seaMathModules();
    importSeaBank([2025]);
    $this->paper = PastPaper::where('year', 2025)->firstOrFail();
    $this->student = User::factory()->create(['role' => 'student']);
    config(['services.llm.base_url' => 'https://llm.example/v1']);

    // A handed-in sitting of the original 2025 paper; Q1 (the abacus, answer 306 243) left wrong.
    $this->attempt = app(SeaAttemptService::class)->startExam($this->student, $this->paper, 'original');
    $this->attempt->items()->where('position', 1)->update(['response' => json_encode('360243')]);
    app(SeaAttemptService::class)->submit($this->attempt);
    $this->version = $this->attempt->items()->where('position', 1)->first()->version;
});

function fakeLlm(array|string $content): void
{
    Http::fake(['https://llm.example/v1/chat/completions' => Http::response([
        'choices' => [['message' => ['content' => is_string($content) ? $content : json_encode($content)]]],
        'usage' => ['prompt_tokens' => 100, 'completion_tokens' => 50],
    ])]);
}

function abacusSteps(int $final = 306243): array
{
    return [
        'steps' => [
            ['title' => 'Read the hundred thousands rod', 'ask' => 'How many beads are on the first rod?', 'hint' => 'Count the dots on the left rod.', 'working' => 'The first rod has 3 beads, so 300 000.', 'value' => '3'],
            ['title' => 'Read every rod in order', 'ask' => 'What numeral do the six rods make?', 'hint' => 'Write one digit per rod, left to right.', 'working' => '3, 0, 6, 2, 4, 3 makes 306 243.', 'value' => (string) $final],
        ],
        'final_answer' => $final,
    ];
}

it('walks her through the exact version step by step, built from its stored logic', function () {
    fakeLlm(abacusSteps());

    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$this->attempt, 1]))
        ->assertOk()
        ->assertJson(['mode' => 'steps'])
        ->assertJsonPath('steps.0.title', 'Read the hundred thousands rod')
        ->assertJsonPath('answer', '306,243');

    Http::assertSent(function ($request) {
        $prompt = $request['messages'][1]['content'];

        return str_contains($prompt, 'render(digits)')        // the stored render logic
            && str_contains($prompt, '[3,0,6,2,4,3]')          // this version's numbers
            && str_contains($prompt, 'Correct answer: 306,243');
    });
})->group('scenario:PB-17');

it('only opens the walk once the question has been marked', function () {
    $open = app(SeaAttemptService::class)->startExam($this->student, PastPaper::where('year', 2025)->first(), 'fresh');

    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$open, 1]))->assertForbidden();
})->group('scenario:PB-17');

it('keeps verified steps so a version is generated only once', function () {
    fakeLlm(abacusSteps());

    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$this->attempt, 1]))->assertOk();
    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$this->attempt, 1]))->assertOk();

    Http::assertSentCount(1);
    expect($this->version->fresh()->steps_status)->toBe(PastPaperQuestionVersion::STEPS_VERIFIED)
        ->and($this->version->fresh()->solution_steps)->toHaveCount(2);
})->group('scenario:PB-18');

it('throws away steps that reach the wrong answer and shows the stored worked solution', function () {
    fakeLlm(abacusSteps(final: 360243));

    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$this->attempt, 1]))
        ->assertOk()
        ->assertJson(['mode' => 'solution', 'solution_html' => $this->version->solution_html]);

    expect($this->version->fresh()->steps_status)->toBe(PastPaperQuestionVersion::STEPS_FAILED)
        ->and($this->version->fresh()->solution_steps)->toBeNull();
})->group('scenario:PB-18');

it('closes a sound walk that stops short of the answer with a final step', function () {
    $steps = abacusSteps();
    array_pop($steps['steps']);   // the walk ends after reading the first rod
    fakeLlm($steps);

    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$this->attempt, 1]))
        ->assertOk()
        ->assertJson(['mode' => 'steps'])
        ->assertJsonPath('steps.1.title', 'Put it together')
        ->assertJsonPath('steps.1.value', '306243');

    expect($this->version->fresh()->steps_status)->toBe(PastPaperQuestionVersion::STEPS_VERIFIED);
})->group('scenario:PB-18');

it('throws away a walk with a wrong calculation in it, even when it ends on the right answer', function () {
    $steps = abacusSteps();
    $steps['steps'][0]['working'] = 'Each bead is 100 000, and 3 × 100000 = 30000.';
    fakeLlm($steps);

    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$this->attempt, 1]))
        ->assertOk()
        ->assertJson(['mode' => 'solution']);

    Http::assertSentCount(2);   // asked twice before falling back
    expect($this->version->fresh()->steps_status)->toBe(PastPaperQuestionVersion::STEPS_FAILED);
})->group('scenario:PB-18');

it('asks the AI a second time when the first walk does not check out', function () {
    $body = fn (array $content): array => ['choices' => [['message' => ['content' => json_encode($content)]]], 'usage' => ['prompt_tokens' => 100, 'completion_tokens' => 50]];
    Http::fake(['https://llm.example/v1/chat/completions' => Http::sequence()
        ->push($body(abacusSteps(final: 360243)))
        ->push($body(abacusSteps()))]);

    $this->actingAs($this->student)->postJson(route('student.past-papers.guide', [$this->attempt, 1]))
        ->assertOk()
        ->assertJson(['mode' => 'steps']);

    Http::assertSentCount(2);
    expect($this->version->fresh()->steps_status)->toBe(PastPaperQuestionVersion::STEPS_VERIFIED);
})->group('scenario:PB-18');

it('confirms a right step without the AI and nudges a wrong one about that step only', function () {
    $this->version->update(['solution_steps' => abacusSteps()['steps'], 'steps_status' => 'verified']);
    fakeLlm('Look again at the third rod — how many beads sit on it?');

    $this->actingAs($this->student)
        ->postJson(route('student.past-papers.guide-reply', [$this->attempt, 1]), ['step' => 0, 'message' => '3'])
        ->assertJson(['correct' => true, 'ai' => false]);
    Http::assertNothingSent();

    $this->actingAs($this->student)
        ->postJson(route('student.past-papers.guide-reply', [$this->attempt, 1]), ['step' => 1, 'message' => '360243'])
        ->assertJson(['correct' => false, 'ai' => true, 'reply' => 'Look again at the third rod — how many beads sit on it?']);

    Http::assertSent(function ($request) {
        $system = $request['messages'][0]['content'];

        return str_contains($system, 'Read every rod in order')
            && ! str_contains($system, 'Read the hundred thousands rod')
            && str_contains($system, 'never mention any later step');
    });
})->group('scenario:PB-19');

it('stops the AI once her allowance is used up', function () {
    $this->version->update(['solution_steps' => abacusSteps()['steps'], 'steps_status' => 'verified']);
    config(['services.llm.monthly_soft_cap_usd' => 0.01]);
    app(LlmBudget::class)->record($this->student->id, 1, 1, 0.05);
    Http::fake();

    $this->actingAs($this->student)
        ->postJson(route('student.past-papers.guide-reply', [$this->attempt, 1]), ['step' => 1, 'message' => '1'])
        ->assertJson(['correct' => false, 'ai' => false, 'reply' => 'Hint: Write one digit per rod, left to right.']);

    Http::assertNothingSent();
    expect(PastPaperAttempt::count())->toBe(1);
})->group('scenario:PB-19');

<?php

namespace App\Livewire;

use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\SyllabusModule;
use App\Services\GuidedTime;
use App\Services\LlmService;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Practice\LearningGate;
use App\Services\Practice\PracticeQuestions;
use App\Services\Practice\QuestionExposure;
use App\Services\Practice\StuckLadder;
use App\Services\Practice\WorkedExampleGenerator;
use App\Support\OptionShuffler;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * TutorialWalk — the tutorial stage of the loop (TU-01..04).
 *
 * Smooth walks the student through THREE worked examples, tutorial-style: he reveals
 * each solution a step at a time, then hands her the wheel — she predicts the answer,
 * and Smooth reacts in a warm, lightly AI-written line before showing the result. It
 * is NEVER scored (no practice attempt, no progress change) and can be revisited
 * freely. Once all three are done she moves on to practise.
 */
#[Layout('components.layouts.diagnostic')]
class TutorialWalk extends Component
{
    /** How many worked examples make up the tutorial. */
    public const EXAMPLE_COUNT = 3;

    #[Locked]
    public int $moduleId;

    public string $topic;

    /**
     * @var array<int, array{problem:string, steps:list<string>, options:list<string>, correctIndex:int, answer:string}>
     */
    public array $examples = [];

    public int $exampleIndex = 0;

    /** Steps of the current example revealed so far (the final step stays hidden until she predicts). */
    public int $revealed = 1;

    /** 'walk' (revealing steps) | 'predict' (her turn to guess) | 'reveal' (answer + Smooth's reaction) | 'done'. */
    public string $phase = 'walk';

    public ?int $picked = null;

    public bool $pickedCorrect = false;

    /** F9: how many of the examples' predictions she got right — the finish line is honest about it. */
    public int $predictionsRight = 0;

    public string $remark = '';

    /** The island this level lives on, for the way back (LL-38). */
    public ?string $islandSlug = null;

    /** True once her 2-hour daily guided pool is spent — the tutorial locks for the day (AG-06). */
    public bool $guidedLocked = false;

    public function mount(SyllabusModule $module): void
    {

        $this->moduleId = $module->id;
        $this->topic = $module->childTitle();   // #14: the child-facing short name (config/module_titles.php)
        $this->islandSlug = app(AdventureMapBuilder::class)->islandSlugForModule(auth()->user(), $module->id);

        // Sequence gate (LE-03): worked examples stay locked until she has finished the lesson.
        $gate = app(LearningGate::class);
        if (! $gate->workedExamplesUnlocked(auth()->id(), $module->id)) {
            session()->flash('lockMessage', $gate->lockMessage(ModuleStageCompletion::STAGE_TUTORIAL));
            $this->redirectRoute('practice.enter', ['module' => $module->id]);

            return;
        }

        // Lock before any worked-example generation, so a spent pool costs nothing. The examples a rested
        // level reopens with are help she was sent to, so the guided cap never blocks them (LL-52/56).
        $reopening = app(StuckLadder::class)->pendingReopenStep(auth()->id(), $module->id) === StuckLadder::REOPEN_EXAMPLES;
        $this->guidedLocked = ! $reopening && app(GuidedTime::class)->isExhausted(auth()->id());
        if ($this->guidedLocked) {
            return;
        }

        $this->examples = $this->buildExamples($module->id);

        // If nothing could be built, there is no tutorial content to gate on.
        if ($this->examples === []) {
            app(StuckLadder::class)->finishReopenStep(auth()->id(), $module->id, StuckLadder::REOPEN_EXAMPLES);

            return;
        }

        // A worked example with a single step is fully shown on arrival — go straight to her turn.
        if (count($this->currentExample()['steps']) <= 1) {
            $this->phase = 'predict';
        }
    }

    /**
     * Pick up to three easiest-rung (D1) questions and build a walkable worked example
     * for each. Tutorials may recycle (never scored), so there is always something to teach.
     *
     * @return array<int, array{problem:string, steps:list<string>, options:list<string>, correctIndex:int, answer:string}>
     */
    private function buildExamples(int $moduleId): array
    {
        $pool = app(PracticeQuestions::class)->forModule($moduleId)->where('difficulty', 1)->values();
        $exposure = app(QuestionExposure::class);
        $generator = app(WorkedExampleGenerator::class);

        $examples = [];
        $usedIds = [];
        for ($i = 0; $i < self::EXAMPLE_COUNT; $i++) {
            $candidates = $pool->reject(fn (PracticeQuestion $q) => in_array($q->id, $usedIds, true))->values();
            // Once the fresh pool is exhausted, recycle so we still reach three examples.
            $question = $exposure->pickUnseen(auth()->id(), $candidates->isNotEmpty() ? $candidates : $pool, allowRecycle: true);
            if ($question === null) {
                break;
            }
            $usedIds[] = $question->id;
            $exposure->record(auth()->id(), $question->content_hash, 'tutorial');

            $options = array_values(array_map(fn ($o) => (string) $o, $question->options ?? []));
            $correctIndex = (int) $question->correct_index;

            $examples[] = [
                'problem' => strip_tags((string) $question->prompt),
                'steps' => self::holdBackAnswer(
                    self::withoutPraise($generator->forQuestion($question, auth()->user())->steps),
                    $options[$correctIndex] ?? '',
                    (string) $question->prompt,
                ),
                'options' => $options,
                // LL-45: shown shuffled like practice; predict() still receives the original index.
                'order' => OptionShuffler::displayOrder(count($options), auth()->id().':tutorial:'.$question->id),
                'correctIndex' => $correctIndex,
                'answer' => $options[$correctIndex] ?? '',
            ];
        }

        return $examples;
    }

    /**
     * Level climb audit: the steps before her turn must not say the answer. Any step that states it
     * (and everything after) moves into the final step, which is only shown once she has picked.
     *
     * @param  list<string>  $steps
     * @return list<string>
     */
    public static function holdBackAnswer(array $steps, string $answer, string $problem = ''): array
    {
        $needle = self::normaliseForMatch($answer);
        if ($needle === '' || count($steps) < 2) {
            return $steps;
        }

        // LL-45: a "which one" question names every option, so the answer appearing in the problem
        // doesn't mean it can't leak — hold back the step that CONCLUDES it ("So, 13 is prime!").
        if (self::states($problem, $needle)) {
            return self::holdBackConclusion($steps, $needle);
        }

        $last = count($steps) - 1;
        foreach ($steps as $i => $step) {
            if ($i === $last) {
                break;
            }
            if (self::states($step, $needle)) {
                $before = array_slice($steps, 0, $i);
                $reveal = implode(' ', array_slice($steps, $i));

                return $before === []
                    ? ['Read the question carefully — what is it asking you to find?', $reveal]
                    : [...$before, $reveal];
            }
        }

        return $steps;
    }

    /**
     * For a question whose options are all in its text: move the first step that states the answer
     * as a conclusion (so / therefore / that means / is the answer / ends with "!") — and everything
     * after it — into the final, held-back step.
     *
     * @param  list<string>  $steps
     * @return list<string>
     */
    private static function holdBackConclusion(array $steps, string $needle): array
    {
        $last = count($steps) - 1;
        foreach ($steps as $i => $step) {
            if ($i === $last) {
                break;
            }
            $plain = self::normaliseForMatch($step);
            // N8: an "= answer" sum is a conclusion too ("45,300 + 0 = 45,300" gave it away before "Your turn").
            $concludes = (bool) preg_match('/\b(so|therefore|that means|which means|the answer|is correct|must be)\b|!|=/u', $plain);
            if ($concludes && self::states($step, $needle)) {
                $before = array_slice($steps, 0, $i);
                $reveal = implode(' ', array_slice($steps, $i));

                return $before === []
                    ? ['Look at each choice in turn — which one fits?', $reveal]
                    : [...$before, $reveal];
            }
        }

        return $steps;
    }

    /**
     * LL-45: generated steps sometimes end "Great job!" whatever she picks — praise belongs to
     * Smooth's reaction to her actual answer, so it is stripped from the steps.
     *
     * @param  list<string>  $steps
     * @return list<string>
     */
    public static function withoutPraise(array $steps): array
    {
        $praise = '/\s*(great job|well done|nice work|good job|awesome|you did it|you got it|great work|fantastic)[!.]*\s*(🎉|⭐|🐢)?\s*$/iu';
        // N8: …and at the start of a step ("Great job! The 3 is in…").
        $leadingPraise = '/^\s*(great job|well done|nice work|good job|awesome|you did it|you got it|great work|fantastic)[!.,]*\s*(🎉|⭐|🐢)?\s*/iu';

        return array_values(array_filter(
            array_map(fn (string $step): string => trim((string) preg_replace([$praise, $leadingPraise], '', $step)), $steps),
            fn (string $step): bool => $step !== '',
        ));
    }

    /** Whether the text states the (normalised) answer as a whole word or number. */
    private static function states(string $text, string $needle): bool
    {
        return (bool) preg_match('/(?<![\w.])'.preg_quote($needle, '/').'(?![\w]|\.\d)/u', self::normaliseForMatch($text));
    }

    /** Lower-case, tags stripped, and thousands separators dropped between digits ("1 000" = "1,000" = "1000"). */
    private static function normaliseForMatch(string $text): string
    {
        $text = mb_strtolower(trim(strip_tags($text)));

        return (string) preg_replace('/(?<=\d)[\s,\x{00A0}\x{202F}](?=\d{3})/u', '', $text);
    }

    /**
     * @return array{problem:string, steps:list<string>, options:list<string>, correctIndex:int, answer:string}
     */
    public function currentExample(): array
    {
        return $this->examples[$this->exampleIndex];
    }

    /** Reveal the next step; when only the final (answer) step remains, hand her the wheel. */
    public function nextStep(): void
    {
        $steps = $this->currentExample()['steps'];
        if ($this->revealed < count($steps) - 1) {
            $this->revealed++;

            return;
        }

        $this->phase = 'predict';
    }

    /** Her turn — she predicts the answer (never scored); Smooth reacts warmly, then reveals it. */
    public function predict(int $index): void
    {
        if ($this->phase !== 'predict') {
            return;
        }

        $this->picked = $index;
        $this->pickedCorrect = $index === $this->currentExample()['correctIndex'];
        $this->predictionsRight += $this->pickedCorrect ? 1 : 0;
        $this->revealed = count($this->currentExample()['steps']); // show the final step now
        $this->remark = $this->smoothRemark($this->currentExample(), $index, $this->pickedCorrect);
        $this->phase = 'reveal';
    }

    /** Move to the next worked example, or finish the tutorial after the third. */
    public function continueExample(): void
    {
        if ($this->exampleIndex < count($this->examples) - 1) {
            $this->exampleIndex++;
            $this->revealed = 1;
            $this->phase = count($this->currentExample()['steps']) <= 1 ? 'predict' : 'walk';
            $this->picked = null;
            $this->remark = '';

            return;
        }

        $this->phase = 'done';
        if ($this->predictionsRight * 2 < count($this->examples)) {
            session([PracticeWalk::clueFirstKey($this->moduleId) => true]);   // F9: practice offers its clue early
        }
        app(StuckLadder::class)->finishReopenStep(auth()->id(), $this->moduleId, StuckLadder::REOPEN_EXAMPLES);   // LL-56
        app(LearningGate::class)->markCompleted(
            auth()->id(),
            $this->moduleId,
            ModuleStageCompletion::STAGE_TUTORIAL,
        );
    }

    /**
     * A short, warm, conversational line from Smooth about her guess — a touch of AI,
     * always with a safe fallback so it works with no LLM budget.
     *
     * @param  array{problem:string, answer:string}  $example
     */
    private function smoothRemark(array $example, int $picked, bool $correct): string
    {
        $guess = $this->currentExample()['options'][$picked] ?? '';

        try {
            // N8: a wrong guess is never "close" or "try again" (there is no retry here) — Smooth names
            // what she picked and why it doesn't fit.
            $line = trim(app(LlmService::class)->complete(
                'You are Smooth, a friendly turtle tutor for a 10-year-old. Reply with ONE short, warm sentence (max 16 words) reacting to her guess. Never scold. No preamble. '
                .'If her guess is wrong, NEVER say "close", "almost", "nearly", "try again", "great job" or "well done", and never praise the guess: '
                .'kindly name what she picked and why it does not fit.',
                "Problem: {$example['problem']}\nCorrect answer: {$example['answer']}\nHer guess: {$guess} (".($correct ? 'correct' : 'not correct').')',
                maxTokens: 40,
                studentId: auth()->id(),
            ));

            $praisesWrong = ! $correct && preg_match('/\b(close|almost|nearly|try again|great job|well done|good job|nice work|spot on|exactly)\b/iu', $line) === 1;
            if ($line !== '' && ! $praisesWrong && ! str_contains(strtolower($line), 'unable to generate')) {
                return rtrim($line, '.').' 🐢';
            }
        } catch (\Throwable) {
            // fall through to the safe line
        }

        return $correct
            ? "Yes — that's exactly it! 🎉"
            : ($guess !== '' ? "You picked {$guess}. Let's see why the answer is {$example['answer']} 🐢" : "Let's see how it works out together 🐢");
    }

    public function render()
    {
        return view('livewire.tutorial-walk');
    }
}

<?php

namespace App\Livewire;

use App\Models\Lesson;
use App\Models\ReteachSession;
use App\Models\SyllabusModule;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Practice\Remediation;
use App\Services\Practice\StuckLadder;
use App\Support\AnswerMatcher;
use Illuminate\Support\Facades\Cache;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * ReteachWalk — the PROVE stage of an AI-assisted re-teach (LL-15/LL-16).
 *
 * After re-walking the lesson, she shows she's got it: she TYPES the answer to a few more of the
 * lesson's OWN practice words (same rules as the lesson taught — never off-lesson bank content, LL-24).
 *
 * Learning loop audit:
 *  - it only opens once the lesson part of the re-teach is done (LL-31);
 *  - typed answers are marked fairly (AnswerMatcher, LL-34) and shown as a readable question;
 *  - a first miss gives the rule as a hint and another go; a second shows the answer (LL-33);
 *  - two right answers end it, and she goes back to the rung she left (LL-30/33).
 */
#[Layout('components.layouts.diagnostic')]
class ReteachWalk extends Component
{
    #[Locked]
    public int $moduleId;

    public string $topic;

    public string $subject;

    /**
     * The current proof word as shown: {prompt, question, rule, numeric}. The answer stays on the
     * server (looked up by $questionIndex), so it is never in the page (LL-39).
     */
    public ?array $question = null;

    public int $questionIndex = 0;

    public string $typed = '';

    /** @var array{correct:bool, answer:string, rule:string, revealed:bool}|null */
    public ?array $feedback = null;

    /** Wrong tries on the current proof word — a hint after one, the answer after two (LL-33). */
    public int $tries = 0;

    public int $proofsDone = 0;

    public int $proofTarget = ReteachSession::PROOF_TARGET;

    /** The island this level lives on, for the way back (LL-38). */
    public ?string $islandSlug = null;

    /** The open re-teach — its proof position is remembered against it (N4). */
    public ?int $sessionId = null;

    /** LL-58: the re-teach ended without landing (five proof words, fewer than two right). */
    public bool $ended = false;

    /** LL-58: proof words she may try before the re-teach ends and the level rests. */
    public const PROOF_MAX_WORDS = 5;

    /** Where the number of proof words she has missed is remembered (LL-58). */
    public static function proofMissesKey(int $sessionId): string
    {
        return "reteach-proof-misses:{$sessionId}";
    }

    /** How long a re-teach remembers which proof word she is on. */
    private const PROOF_MEMORY_DAYS = 30;

    /** Where the proof word she is on is remembered, so a return never repeats one she got right (N4). */
    public static function proofIndexKey(int $sessionId): string
    {
        return "reteach-proof-index:{$sessionId}";
    }

    /** The practice prompts Smooth already used in this re-teach's chat — the proof starts elsewhere (N4). */
    public static function chatUsedKey(int $sessionId): string
    {
        return "reteach-chat-used:{$sessionId}";
    }

    public function mount(SyllabusModule $module): void
    {
        $session = app(Remediation::class)->activeSession(auth()->id(), $module->id);

        // Only reachable inside an open re-teach; otherwise back to the module entry.
        if ($session === null) {
            $this->redirectRoute('practice.enter', ['module' => $module->id]);

            return;
        }

        // LL-31: the proof is the end of the re-teach — it can't be opened before the lesson part.
        if (! $session->lessonDone()) {
            $this->redirectRoute('practice.lesson', ['module' => $module->id]);

            return;
        }

        $this->moduleId = $module->id;
        $this->topic = $module->childTitle();   // #14: the child-facing short name (config/module_titles.php)
        $this->subject = $module->subject;
        $this->proofsDone = $session->correct_count;
        $this->sessionId = $session->id;
        $this->islandSlug = app(AdventureMapBuilder::class)->islandSlugForModule(auth()->user(), $module->id);

        // No practice words authored: there is nothing to prove, so the re-teach ends here
        // rather than leaving her stuck on an empty page.
        if ($this->lessonItems() === []) {
            app(Remediation::class)->finishWithoutProof($session);
            session()->flash('reteachResumed', true);
            $this->redirectRoute('practice.walk', ['module' => $module->id]);

            return;
        }

        $this->loadQuestion();
    }

    /** Grade her typed answer; enough right answers end the re-teach (LL-16/30/33). */
    public function submit(): void
    {
        if ($this->ended || $this->question === null || ($this->feedback !== null && ! $this->awaitingRetry())) {
            return;
        }

        $item = $this->lessonItems()[$this->questionIndex] ?? null;
        if ($item === null) {
            return;
        }

        $correct = AnswerMatcher::matches($this->typed, $item['answer'], $item['prompt'], $item['accept']);

        if (! $correct) {
            $this->tries++;
            $revealed = $this->tries >= 2;
            $this->feedback = [
                'correct' => false,
                'answer' => $revealed ? $item['answer'] : '',
                'rule' => $item['rule'],
                'revealed' => $revealed,
            ];

            if ($revealed) {
                $this->rememberIndex(($this->questionIndex + 1) % max(1, count($this->lessonItems())));
                $this->countMissedWord();
            }

            return;
        }

        $this->feedback = ['correct' => true, 'answer' => $item['answer'], 'rule' => $item['rule'], 'revealed' => false];
        $this->rememberIndex(($this->questionIndex + 1) % max(1, count($this->lessonItems())));

        $session = app(Remediation::class)->activeSession(auth()->id(), $this->moduleId);
        if ($session !== null) {
            $session = app(Remediation::class)->recordCorrectProof($session);
            $this->proofsDone = $session->correct_count;
            $this->sessionId = $session->id;

            // Understanding proven — back to practice on the rung she left, told so (LL-30).
            if ($session->isComplete()) {
                session()->flash('reteachResumed', true);
                $this->redirectRoute('practice.walk', ['module' => $this->moduleId]);
            }
        }
    }

    /**
     * LL-58: a missed proof word counts toward the cap. Five words tried without two right ends the
     * re-teach — it counts as stuck again, and the level rests until tomorrow (never an endless proof).
     */
    private function countMissedWord(): void
    {
        if ($this->sessionId === null) {
            return;
        }

        $misses = (int) Cache::get(self::proofMissesKey($this->sessionId), 0) + 1;
        Cache::put(self::proofMissesKey($this->sessionId), $misses, now()->addDays(self::PROOF_MEMORY_DAYS));

        if ($misses + $this->proofsDone >= self::PROOF_MAX_WORDS) {
            $session = ReteachSession::find($this->sessionId);
            if ($session !== null && ! $session->isComplete()) {
                app(StuckLadder::class)->reteachDidNotLand($session);
            }
            $this->ended = true;
        }
    }

    /** After a first miss she types again on the same word (LL-33). */
    public function awaitingRetry(): bool
    {
        return $this->feedback !== null && ! $this->feedback['correct'] && ! $this->feedback['revealed'];
    }

    public function nextQuestion(): void
    {
        $this->loadQuestion();
    }

    /** Load the next lesson practice word, advancing through the pool (wrapping) so words don't repeat back-to-back. */
    private function loadQuestion(): void
    {
        $items = $this->lessonItems();
        $this->feedback = null;
        $this->typed = '';
        $this->tries = 0;

        if ($items === []) {
            $this->question = null;

            return;
        }

        $count = count($items);
        if ($this->question === null) {
            // A return picks up at the word she was on (never one she already got right), and a
            // fresh start skips the word Smooth just used in the chat (loop re-audit 2, N4).
            $saved = $this->sessionId !== null ? Cache::get(self::proofIndexKey($this->sessionId)) : null;
            $idx = is_int($saved) ? $saved % $count : $this->firstUnusedIndex($items);
        } else {
            $idx = ($this->questionIndex + 1) % $count;
        }

        $this->questionIndex = $idx;
        $this->rememberIndex($idx);
        $this->question = [
            'prompt' => $items[$idx]['prompt'],
            'question' => $items[$idx]['question'],
            'rule' => $items[$idx]['rule'],
            'numeric' => $items[$idx]['numeric'],
        ];
    }

    /** @param  array<int, array{prompt:string}>  $items */
    private function firstUnusedIndex(array $items): int
    {
        $used = $this->sessionId !== null ? (array) Cache::get(self::chatUsedKey($this->sessionId), []) : [];
        foreach ($items as $index => $item) {
            if (! in_array($item['prompt'], $used, true)) {
                return $index;
            }
        }

        return 0;
    }

    private function rememberIndex(int $index): void
    {
        if ($this->sessionId !== null) {
            Cache::put(self::proofIndexKey($this->sessionId), $index, now()->addDays(self::PROOF_MEMORY_DAYS));
        }
    }

    /**
     * The lesson's OWN practice items (all interactive blocks, flattened) — the proof stays coherent
     * with what the lesson taught, and gives additional same-rule words (LL-24).
     *
     * @return array<int, array{prompt:string, question:string, answer:string, accept:list<string>, rule:string, numeric:bool}>
     */
    private function lessonItems(): array
    {
        $lesson = Lesson::where('module_id', $this->moduleId)->where('is_published', true)->first();

        $items = [];
        foreach ($lesson?->blocks ?? [] as $block) {
            foreach (array_values($block['practiceItems'] ?? []) as $it) {
                $answer = (string) ($it['answer'] ?? '');
                $items[] = [
                    'prompt' => (string) ($it['prompt'] ?? ''),
                    'question' => AnswerMatcher::questionFor((string) ($it['prompt'] ?? '')),
                    'answer' => $answer,
                    'accept' => array_values(array_map('strval', (array) ($it['accept'] ?? []))),
                    'rule' => (string) ($block['rule'] ?? ''),
                    'numeric' => AnswerMatcher::isNumeric($answer),
                ];
            }
        }

        return $items;
    }

    public function render()
    {
        return view('livewire.reteach-walk');
    }
}

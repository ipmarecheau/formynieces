<?php

namespace App\Livewire;

use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\ReteachSession;
use App\Models\SyllabusModule;
use App\Services\GuidedTime;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\IslandLock;
use App\Services\Practice\LearningGate;
use App\Services\Practice\Remediation;
use App\Services\Practice\StuckLadder;
use App\Support\AnswerMatcher;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Attributes\On;
use Livewire\Component;

/**
 * LessonWalk (LE-01) — the interactive, self-contained lesson.
 *
 * The lesson is revealed one block at a time (chunking): she taps "next" to move on, and
 * where a block is a CHECK she must answer it correctly to continue (retrieval practice +
 * gating). Practice unlocks only once she's worked all the way through. A placeholder
 * lesson (none authored yet) simply shows the blurb with practice open.
 */
#[Layout('components.layouts.diagnostic')]
class LessonWalk extends Component
{
    /** Block types she must answer correctly before "next" reveals the following block (gating). */
    public const INTERACTIVE_TYPES = ['check', 'fillblank', 'markwords', 'matchpairs', 'ordersteps'];

    #[Locked]
    public int $moduleId;

    public string $topic;

    public string $subject;

    public ?string $description = null;

    public array $resources = [];

    /** True once her 2-hour daily guided pool is spent — the lesson locks for the day (AG-06). */
    public bool $guidedLocked = false;

    /** The authored interactive lesson (LE-01), or null until one is authored. */
    public ?string $lessonTitle = null;

    public array $lessonBlocks = [];

    /** SEA objective codes this lesson teaches directly / reinforces indirectly (TR/§6 objective badge). */
    public array $objectivesDirect = [];

    public array $objectivesIndirect = [];

    /** How many blocks have been revealed so far (chunked step-through). */
    public int $revealed = 1;

    /** Per-check-block outcome: block index => true (correct) | false (missed, retry). */
    public array $checkResults = [];

    /** True once she's worked through the whole lesson (or there's no authored lesson). */
    public bool $lessonComplete = false;

    /**
     * F13: the right answer of a check (shown option index) or blank (text), sent to the page only once
     * she has answered it correctly or been shown it — never before.
     *
     * @var array<int, int|string>
     */
    public array $answerKeys = [];

    /** F9: the lesson's checks went mostly wrong — the finish line says so honestly, and practice offers its clue early. */
    public bool $roughLesson = false;

    /** @var array<int, bool> F9: interactive blocks she missed at least once. */
    public array $missedOnce = [];

    /** True when this module runs the gated sequence — the lesson leads to worked examples next (LE-03). */
    public bool $gatedSequence = false;

    /** True when this lesson is being re-walked as the relearn stage of an AI-assisted re-teach (LL-14/15). */
    public bool $reteach = false;

    /**
     * Admin preview: 'student' walks the lesson exactly as a student, 'reteach' walks it in the
     * re-teach flow. In preview nothing is recorded — no guided-time lock, no stage completion,
     * no student progress — so an admin can verify a lesson repeatedly without side effects (LE-11).
     */
    public ?string $previewMode = null;

    /** CL-19: the teacher is presenting this lesson in class (screen share) — no admin banner. */
    public bool $presenting = false;

    /** In a re-teach: true once she has missed ANY interaction (kept for record/telemetry). */
    public bool $hadFailure = false;

    /** In a re-teach: the lesson is FROZEN while Smooth's chat drives remediation or the final examples. */
    public bool $paused = false;

    /** The interaction block index she must re-answer once remediation finishes, or null. */
    public ?int $pausedBlock = null;

    /** Guards the one-time end-of-lesson hand-off to the typed proof. */
    public bool $finalTriggered = false;

    /** True once the re-teach lesson part is done — the proof popup appears (LL-31/33). */
    public bool $finalDone = false;

    /**
     * LL-35: what to show under a missed lesson step — the authored coaching line for her mistake,
     * the block's rule, or (after a second miss on a check or blank) the full explanation.
     *
     * @var array<int, string>
     */
    public array $coach = [];

    /** @var array<int, bool> Blocks whose answer was shown after a second miss — she carries on (LL-35). */
    public array $revealedAnswers = [];

    /** @var array<int, list<int>> Options she already picked wrongly on each check — turned off (LL-35). */
    public array $wrongPicks = [];

    /** The island this level lives on, for the way back (LL-38). */
    public ?string $islandSlug = null;

    /** Block types whose answer is shown after a second miss, so tapping through options can't "earn" green. */
    private const REVEAL_TYPES = ['check', 'fillblank'];

    /** In a re-teach: a brief hand-off splash shown right after a miss, BEFORE the chat takes focus (LL-15). */
    public bool $handoffSplash = false;

    /** In a re-teach: wrong-answer count per interaction block — she gets TWO tries before Smooth steps in. */
    public array $blockAttempts = [];

    /** Same-rule remediation cycles done on the current block (LL-26); three → the lesson is left in progress. */
    public int $remediationCycle = 0;

    /** True once a block has survived three remediation cycles — the lesson is left "in progress" (LL-27). */
    public bool $lessonInProgress = false;

    /** The correct answer of the block she couldn't land — shown kindly on the "in progress" screen (LL-27). */
    public string $inProgressAnswer = '';

    /** Same-rule remediation cycles a block gets before the lesson is left "in progress" (LL-27). */
    private const MAX_REMEDIATION_CYCLES = 3;

    public function mount(SyllabusModule $module, ?string $mode = null): void
    {
        $this->previewMode = in_array($mode, ['student', 'reteach'], true) ? $mode : null;
        $this->presenting = $this->previewMode === 'student' && request()->boolean('present');

        // Journey audit: a level on a locked island doesn't open by link unless she was sent to it.
        if ($this->previewMode === null && auth()->user()?->isStudent()
            && ($islandLocked = app(IslandLock::class)->lockedMessageFor(auth()->user(), $module->id))) {
            session()->flash('lockMessage', $islandLocked);
            $this->redirectRoute('student.voyage');

            return;
        }

        $this->moduleId = $module->id;
        $this->topic = $module->childTitle();   // #14: the child-facing short name (config/module_titles.php)
        $this->subject = $module->subject;
        $this->description = $module->description;
        $this->resources = $module->resources ?? [];
        if ($this->previewMode === null && auth()->user()?->isStudent()) {
            $this->islandSlug = app(AdventureMapBuilder::class)->islandSlugForModule(auth()->user(), $module->id);
        }
        // In preview the guided-time cap and remediation-session lookups are bypassed; the re-teach
        // flow is driven by the chosen mode rather than a real student's active session.
        $this->gatedSequence = app(LearningGate::class)->gated($module->id);
        $reteachSession = $this->previewMode === null
            ? app(Remediation::class)->activeSession(auth()->id(), $module->id)
            : null;
        // LL-52: a re-teach is help she is already inside — the daily guided cap never locks her out of it.
        $this->guidedLocked = $this->previewMode === null && $reteachSession === null
            && app(GuidedTime::class)->isExhausted(auth()->id());
        $this->reteachSessionId = $reteachSession?->id;
        $this->reteach = $this->previewMode !== null
            ? $this->previewMode === 'reteach'
            : $reteachSession !== null;

        $lesson = Lesson::where('module_id', $module->id)->where('is_published', true)->first();
        $this->lessonTitle = $lesson?->title;
        // F13: the page gets the blocks WITHOUT their answers; grading reads them on the server (fullBlock).
        $this->lessonBlocks = self::withoutAnswers($this->shuffleChoiceBlocks($lesson?->blocks ?? []));
        $this->objectivesDirect = $lesson?->objectives_direct ?? [];
        $this->objectivesIndirect = $lesson?->objectives_indirect ?? [];

        $this->restoreProgress();

        // Level climb audit: a re-teach opens the whole lesson at once, so she goes straight to the
        // idea she missed instead of tapping through every step again. The checks still need
        // answering before Smooth's final question.
        if ($this->reteach && $this->lessonBlocks !== []) {
            $this->revealed = count($this->lessonBlocks);
            $this->reteachOpenAll = true;
        }

        // A no-lesson placeholder, or a lesson already at its last block, unlocks practice.
        $this->refreshCompletion();
    }

    /** @var array<int, int> The option last tapped on each check block (child-day audit: mark a wrong pick). */
    public array $lastPicks = [];

    /** The block a returning child picks up at, so the page scrolls to it (null on a fresh start). */
    public ?int $resumedAt = null;

    /** Level climb audit: this re-teach shows every step at once. */
    public bool $reteachOpenAll = false;

    /** Level climb audit: she finished this lesson on an earlier visit, so it opens saying so. */
    public bool $finishedBefore = false;

    /** How long an unfinished lesson remembers where the child stopped. */
    private const RESUME_DAYS = 30;

    /** The open re-teach this lesson is the relearn stage of, so its progress is kept apart (N3). */
    public ?int $reteachSessionId = null;

    private function progressKey(): string
    {
        // Loop re-audit 2 (N3): a re-teach keeps its own place, keyed to that re-teach, so a reload
        // never wipes it and an old re-teach's answers never leak into the ordinary lesson.
        return $this->reteach
            ? 'lesson-reteach-progress:'.auth()->id().':'.$this->moduleId.':'.$this->reteachSessionId
            : 'lesson-progress:'.auth()->id().':'.$this->moduleId;
    }

    /** Whether this sitting is a real child's lesson (ordinary or re-teach), not an admin preview. */
    private function tracksProgress(): bool
    {
        return $this->previewMode === null && auth()->check() && $this->lessonBlocks !== []
            && (! $this->reteach || $this->reteachSessionId !== null);
    }

    /**
     * Child-day audit: a child who leaves mid-lesson picks up at the block she reached, with the
     * interactive blocks she already got right still counted, instead of starting again at block 1.
     */
    private function restoreProgress(): void
    {
        if (! $this->tracksProgress()) {
            return;
        }

        $saved = Cache::get($this->progressKey());
        if (! is_array($saved)) {
            if (! $this->reteach) {
                $this->finishedBefore = app(LearningGate::class)
                    ->stageCompleted((int) auth()->id(), $this->moduleId, ModuleStageCompletion::STAGE_LESSON);
            }

            return;
        }

        $this->revealed = max(1, min(count($this->lessonBlocks), (int) ($saved['revealed'] ?? 1)));
        $this->resumedAt = $this->revealed > 1 ? $this->revealed - 1 : null;
        foreach ($saved['passed'] ?? [] as $index) {
            if (is_int($index) && $index < $this->revealed) {
                $this->checkResults[$index] = true;
                $this->exposeAnswerIfEarned($index, $this->fullBlock($index) ?? []);
            }
        }
        // Loop re-audit 2 (N16): an answer shown after two misses comes back as shown ("The answer
        // is …"), never as a "Yes! 🎉" she didn't earn.
        foreach ($saved['shown'] ?? [] as $index) {
            if (is_int($index) && $index < $this->revealed && isset($this->lessonBlocks[$index])) {
                $block = $this->lessonBlocks[$index];
                $this->checkResults[$index] = true;
                $this->revealedAnswers[$index] = true;
                $explain = trim((string) ($block['explain'] ?? ''));
                $this->coach[$index] = $explain !== '' ? $explain : (string) ($block['rule'] ?? '');
                $this->exposeAnswerIfEarned($index, $this->fullBlock($index) ?? []);
            }
        }
    }

    private function saveProgress(): void
    {
        if (! $this->tracksProgress()) {
            return;
        }

        if ($this->lessonComplete) {
            Cache::forget($this->progressKey());   // a finished lesson starts fresh next time

            return;
        }

        $shown = array_keys(array_filter($this->revealedAnswers));
        Cache::put($this->progressKey(), [
            'revealed' => $this->revealed,
            'passed' => array_values(array_diff(
                array_keys(array_filter($this->checkResults, fn ($result): bool => $result === true)),
                $shown,
            )),
            'shown' => $shown,
        ], now()->addDays(self::RESUME_DAYS));

        // N12: working on a re-teach keeps it fresh — it expires days after her last visit, not its start.
        if ($this->reteach && $this->reteachSessionId !== null) {
            ReteachSession::whereKey($this->reteachSessionId)->update(['updated_at' => now()]);
        }
    }

    /**
     * Randomise each check/fillblank's option order so the correct answer is never a fixed or
     * default choice, and remap the check's `answer` index to the option's new position. Done once
     * at mount so the order is stable through the lesson but varies from one sitting to the next.
     * (markwords/matchpairs/ordersteps already present shuffled.)
     *
     * @param  array<int, array<string, mixed>>  $blocks
     * @return array<int, array<string, mixed>>
     */
    private function shuffleChoiceBlocks(array $blocks): array
    {
        foreach ($blocks as $i => $block) {
            $type = $block['type'] ?? '';
            $options = $block['options'] ?? null;

            if (! is_array($options) || count($options) < 2) {
                continue;
            }

            if ($type === 'check') {
                $order = array_keys($options);
                shuffle($order);
                $correct = (int) ($block['answer'] ?? 0);
                $blocks[$i]['options'] = array_map(fn ($k) => $options[$k], $order);
                $blocks[$i]['answer'] = array_search($correct, $order, true);
                $blocks[$i]['optionOrder'] = $order;   // shown position => authored position (N7)
            } elseif ($type === 'fillblank') {
                // fillblank matches on the typed/tapped string, so order-only shuffle is safe.
                shuffle($options);
                $blocks[$i]['options'] = $options;
            }
        }

        return $blocks;
    }

    /** Reveal the next block, once the current one isn't a still-unanswered check. */
    public function next(): void
    {
        if (! $this->canAdvance()) {
            return;
        }

        if ($this->revealed < count($this->lessonBlocks)) {
            $this->revealed++;
        }

        $this->refreshCompletion();
        $this->saveProgress();
        $this->maybeHandOffFinal();
    }

    /** A short plain-text snippet of a block, for Smooth's remediation in a re-teach. */
    private function blockSnippet(array $block): string
    {
        $snippet = $block['content']
            ?? $block['question']
            ?? $block['prompt']
            ?? $block['instruction']
            ?? $this->topic;

        return Str::limit(strip_tags((string) $snippet), 160);
    }

    /** Answer an inline check block (unscored — pure retrieval practice). */
    public function answerCheck(int $index, int $choice): void
    {
        if ($this->paused) {
            return;   // frozen while the chat drives — inputs are ignored
        }

        $block = $this->fullBlock($index);
        if ($block === null || ($block['type'] ?? '') !== 'check') {
            return;
        }

        if (in_array($choice, $this->wrongPicks[$index] ?? [], true) || ($this->checkResults[$index] ?? false) === true) {
            return;   // LL-35: a pick already marked wrong (or a solved check) can't be tapped again
        }

        $this->checkResults[$index] = ($choice === (int) ($block['answer'] ?? -1));
        $this->lastPicks[$index] = $choice;   // so a wrong pick can be marked on the option itself
        if (! $this->checkResults[$index]) {
            $this->wrongPicks[$index][] = $choice;
        }
        $this->afterCheck($index, $block);
    }

    /** Whether "next" is allowed: not paused for the chat, and the current block is not an unanswered/failed interaction. */
    public function canAdvance(): bool
    {
        if ($this->paused || $this->handoffSplash) {
            return false;   // the hand-off splash is up, or the chat is driving
        }

        $current = $this->lessonBlocks[$this->revealed - 1] ?? null;
        if ($current !== null && in_array($current['type'] ?? '', self::INTERACTIVE_TYPES, true)) {
            return ($this->checkResults[$this->revealed - 1] ?? false) === true;
        }

        return true;
    }

    /** Answer a fill-in-the-blank block — correct on a trimmed, case-insensitive match (LE-07). */
    public function answerFillBlank(int $index, string $value): void
    {
        if ($this->paused) {
            return;   // frozen while the chat drives — inputs are ignored
        }

        $block = $this->fullBlock($index);
        if ($block === null || ($block['type'] ?? '') !== 'fillblank') {
            return;
        }

        if (($this->checkResults[$index] ?? false) === true) {
            return;
        }

        // LL-34: marked fairly — case, stray punctuation and number formats don't make a right answer wrong.
        $accept = array_values(array_map('strval', (array) ($block['accept'] ?? [])));
        $this->checkResults[$index] = AnswerMatcher::matches($value, (string) ($block['answer'] ?? ''), (string) ($block['prompt'] ?? ''), $accept);
        if (! $this->checkResults[$index]) {
            $this->lastPicks[$index] = $value;
        }
        $this->afterCheck($index, $block);
    }

    /** Answer a mark-the-words block — correct when the tapped tokens are exactly the targets (LE-08). */
    public function answerMarkWords(int $index, array $selected): void
    {
        if ($this->paused) {
            return;   // frozen while the chat drives — inputs are ignored
        }

        $block = $this->lessonBlocks[$index] ?? null;
        if ($block === null || ($block['type'] ?? '') !== 'markwords') {
            return;
        }

        $targets = self::markWordTargets((string) ($block['text'] ?? ''));
        $chosen = array_map('intval', array_values($selected));
        sort($chosen);
        sort($targets);
        $this->checkResults[$index] = ($targets !== [] && $chosen === $targets);
        $this->afterCheck($index, $block);
    }

    /** Answer a match-pairs block — correct when every left maps to its authored right value (LE-09). */
    public function answerMatchPairs(int $index, array $mapping): void
    {
        if ($this->paused) {
            return;   // frozen while the chat drives — inputs are ignored
        }

        $block = $this->lessonBlocks[$index] ?? null;
        if ($block === null || ($block['type'] ?? '') !== 'matchpairs') {
            return;
        }

        $pairs = array_values($block['pairs'] ?? []);
        $ok = $pairs !== [];
        foreach ($pairs as $i => $pair) {
            if (($mapping[$i] ?? null) !== ($pair['right'] ?? null)) {
                $ok = false;
                break;
            }
        }
        $this->checkResults[$index] = $ok;
        $this->afterCheck($index, $block);
    }

    /** Answer an order-the-steps block — correct when her sequence matches the authored order (LE-10). */
    public function answerOrderSteps(int $index, array $order): void
    {
        if ($this->paused) {
            return;   // frozen while the chat drives — inputs are ignored
        }

        $block = $this->lessonBlocks[$index] ?? null;
        if ($block === null || ($block['type'] ?? '') !== 'ordersteps') {
            return;
        }

        $items = array_values($block['items'] ?? []);
        $this->checkResults[$index] = ($items !== [] && array_values($order) === $items);
        $this->afterCheck($index, $block);
    }

    /**
     * After any interactive answer in a re-teach (LL-15/24/26/27):
     *  - first encounter: TWO tries, then a hand-off splash → Smooth's same-rule remediation;
     *  - a RE-ASK after remediation: correct resolves it; wrong reveals the answer and remediates the
     *    same rule with the NEXT word — until three cycles leave the lesson "in progress".
     */
    private function afterCheck(int $index, array $block): void
    {
        $correct = ($this->checkResults[$index] ?? false) === true;

        if ($correct) {
            unset($this->coach[$index]);
        } else {
            $this->missedOnce[$index] = true;
            $this->coachAfterMiss($index, $block);
        }

        if ($this->reteach && $correct && $this->remediationCycle > 0) {
            $this->remediationCycle = 0;   // a correct re-ask resolves the remediation
        } elseif ($this->reteach && ! $correct && $this->remediationCycle > 0) {
            if ($this->remediationCycle >= self::MAX_REMEDIATION_CYCLES) {
                $this->inProgressAnswer = $this->correctAnswerText($block);
                $this->markInProgress();
            } else {
                $this->remediationCycle++;
                $this->dispatchRemediation($block);   // reveal the answer + remediate the next same-rule word
            }
        } elseif ($this->reteach && ! $correct) {
            // First encounter: two tries in the lesson, then Smooth steps in on the second miss.
            $this->blockAttempts[$index] = ($this->blockAttempts[$index] ?? 0) + 1;
            if ($this->blockAttempts[$index] >= 2) {
                $this->hadFailure = true;
                $this->pausedBlock = $index;
                $this->handoffSplash = true;   // gentle tap-through splash before the chat takes focus
                $this->dispatch('reteach-splash');
            }
        }

        $this->exposeAnswerIfEarned($index, $block);
        $this->refreshCompletion();
        $this->saveProgress();
        $this->maybeHandOffFinal();
    }

    /** F13: once a check or blank is solved (or its answer shown), the page may know its answer. */
    private function exposeAnswerIfEarned(int $index, array $block): void
    {
        if (($this->checkResults[$index] ?? false) !== true && ! ($this->revealedAnswers[$index] ?? false)) {
            return;
        }

        $type = $block['type'] ?? '';
        if ($type === 'check' && array_key_exists('answer', $block)) {
            $this->answerKeys[$index] = (int) $block['answer'];
        } elseif ($type === 'fillblank' && array_key_exists('answer', $block)) {
            $this->answerKeys[$index] = (string) $block['answer'];
        }
    }

    /** Block types whose answer is a hidden key (the others' answers ARE their interaction). */
    private const SECRET_TYPES = ['check', 'fillblank'];

    /**
     * F13: strip what would give a check or blank away. A blank keeps only whether its answer is a number,
     * so the phone shows the number pad.
     *
     * @param  array<int, array<string, mixed>>  $blocks
     * @return array<int, array<string, mixed>>
     */
    public static function withoutAnswers(array $blocks): array
    {
        foreach ($blocks as $i => $block) {
            if (! in_array($block['type'] ?? '', self::SECRET_TYPES, true)) {
                continue;
            }
            if (($block['type'] ?? '') === 'fillblank') {
                $blocks[$i]['numeric'] = AnswerMatcher::isNumeric((string) ($block['answer'] ?? ''));
            }
            unset($blocks[$i]['answer'], $blocks[$i]['accept']);
        }

        return $blocks;
    }

    /** @var array<int, array<string, mixed>>|null the authored blocks, loaded once per request */
    private ?array $authoredBlocks = null;

    /**
     * F13: a block as shown, with its answer put back from the authored lesson on the server. A check's
     * answer is remapped to the shuffled position through its optionOrder (shown => authored).
     *
     * @return array<string, mixed>|null
     */
    private function fullBlock(int $index): ?array
    {
        $block = $this->lessonBlocks[$index] ?? null;
        if ($block === null || ! in_array($block['type'] ?? '', self::SECRET_TYPES, true)) {
            return $block;
        }

        $this->authoredBlocks ??= Lesson::where('module_id', $this->moduleId)->where('is_published', true)->value('blocks') ?? [];
        $authored = $this->authoredBlocks[$index] ?? [];

        if (($block['type'] ?? '') === 'check') {
            $authoredAnswer = (int) ($authored['answer'] ?? 0);
            $order = $block['optionOrder'] ?? null;
            $block['answer'] = is_array($order) ? array_search($authoredAnswer, $order, true) : $authoredAnswer;
        } else {
            $block['answer'] = $authored['answer'] ?? '';
            if (array_key_exists('accept', $authored)) {
                $block['accept'] = $authored['accept'];
            }
        }

        return $block;
    }

    /**
     * LL-35 (research: elaborated feedback beats "try again"; capped tries stop guessing):
     *  - first miss: the authored coaching line that fits her pick, else the block's rule;
     *  - second miss on a check or blank (outside a re-teach): the answer and its explanation,
     *    and she carries on — no more tapping through every option to reach green.
     */
    private function coachAfterMiss(int $index, array $block): void
    {
        if ($this->reteach) {
            $this->coach[$index] = $this->coachLine($block, $index);

            return;   // the re-teach has its own two-tries-then-Smooth flow (LL-15)
        }

        $this->blockAttempts[$index] = ($this->blockAttempts[$index] ?? 0) + 1;

        if ($this->blockAttempts[$index] >= 2 && in_array($block['type'] ?? '', self::REVEAL_TYPES, true)) {
            $this->revealedAnswers[$index] = true;
            $this->checkResults[$index] = true;   // resolved: she has the answer and why, and moves on
            $explain = trim((string) ($block['explain'] ?? ''));
            $this->coach[$index] = $explain !== '' ? $explain : (string) ($block['rule'] ?? '');

            return;
        }

        $this->coach[$index] = $this->blockAttempts[$index] >= 2 && trim((string) ($block['explain'] ?? '')) !== ''
            ? (string) $block['explain']
            : $this->coachLine($block, $index);
    }

    /** The authored coaching line that best fits the option she picked, else the block's rule. */
    private function coachLine(array $block, int $index): string
    {
        if (($block['type'] ?? '') === 'check') {
            $coach = self::checkMisconceptionCoach($block, (int) ($this->lastPicks[$index] ?? -1));
            if ($coach !== '') {
                return $coach;
            }
            $rule = trim((string) ($block['rule'] ?? ''));

            return $rule !== '' ? 'Remember: '.$rule : '';
        }

        $picked = (string) ($this->lastPicks[$index] ?? '');

        $best = '';
        $bestScore = 0;
        foreach ((array) ($block['misconceptions'] ?? []) as $misconception) {
            $score = self::wordOverlap((string) ($misconception['if'] ?? ''), $picked);
            if ($score > $bestScore && trim((string) ($misconception['coach'] ?? '')) !== '') {
                $best = (string) $misconception['coach'];
                $bestScore = $score;
            }
        }

        if ($best !== '') {
            return $best;
        }

        $rule = trim((string) ($block['rule'] ?? ''));

        return $rule !== '' ? 'Remember: '.$rule : '';
    }

    /**
     * Loop re-audit 2 (N7): the coaching line for the option she picked on a check. Each authored
     * misconception belongs to one wrong option: an explicit `option` (its text) or `index` (its
     * authored position) wins; then a clear word match; the rest pair up with the remaining wrong
     * options in authored order (lessons author one misconception per wrong option, in order).
     * The old word-overlap-only match left over half of the authored lines unreachable.
     *
     * @param  array<string, mixed>  $block  a shuffled check block (with `optionOrder`)
     */
    public static function checkMisconceptionCoach(array $block, int $shownPick): string
    {
        $shown = array_values((array) ($block['options'] ?? []));
        $order = array_values((array) ($block['optionOrder'] ?? array_keys($shown)));
        if (! isset($shown[$shownPick], $order[$shownPick])) {
            return '';
        }

        // Authored options and answer, back in authored order.
        $authored = [];
        foreach ($order as $position => $authoredIndex) {
            $authored[(int) $authoredIndex] = (string) ($shown[$position] ?? '');
        }
        ksort($authored);
        $answer = (int) ($order[(int) ($block['answer'] ?? -1)] ?? -1);
        $wrong = array_values(array_filter(array_keys($authored), fn (int $i): bool => $i !== $answer));

        $misconceptions = array_values(array_filter(
            (array) ($block['misconceptions'] ?? []),
            fn ($m): bool => is_array($m) && trim((string) ($m['coach'] ?? '')) !== '',
        ));

        $assigned = [];   // authored option index => coach
        $unplaced = [];
        foreach ($misconceptions as $k => $m) {
            $target = null;
            if (isset($m['index']) && in_array((int) $m['index'], $wrong, true)) {
                $target = (int) $m['index'];
            } elseif (isset($m['option'])) {
                $found = array_search(mb_strtolower(trim((string) $m['option'])), array_map(fn (string $o): string => mb_strtolower(trim($o)), $authored), true);
                $target = $found !== false && in_array($found, $wrong, true) ? (int) $found : null;
            }
            if ($target !== null && ! isset($assigned[$target])) {
                $assigned[$target] = (string) $m['coach'];
            } else {
                $unplaced[$k] = $m;
            }
        }

        // A clear (single best, non-zero) word match.
        foreach ($unplaced as $k => $m) {
            $scores = [];
            foreach ($wrong as $i) {
                if (! isset($assigned[$i])) {
                    $scores[$i] = self::wordOverlap((string) ($m['if'] ?? ''), $authored[$i]);
                }
            }
            if ($scores === []) {
                break;
            }
            $top = max($scores);
            if ($top > 0 && count(array_keys($scores, $top, true)) === 1) {
                $assigned[(int) array_search($top, $scores, true)] = (string) $m['coach'];
                unset($unplaced[$k]);
            }
        }

        // The rest, in authored order.
        $free = array_values(array_filter($wrong, fn (int $i): bool => ! isset($assigned[$i])));
        foreach (array_values($unplaced) as $n => $m) {
            if (isset($free[$n])) {
                $assigned[$free[$n]] = (string) $m['coach'];
            }
        }

        return $assigned[(int) $order[$shownPick]] ?? '';
    }

    /** How many meaningful words two short texts share. */
    private static function wordOverlap(string $a, string $b): int
    {
        $words = fn (string $t): array => array_unique(array_filter(
            preg_split('/[^\p{L}\p{N}\']+/u', mb_strtolower($t)) ?: [],
            fn (string $w): bool => mb_strlen($w) > 2 && ! in_array($w, ['the', 'and', 'it', 'is', 'are', 'that', 'this', 'picks', 'chooses', 'with', 'for', 'not', 'one'], true),
        ));

        return count(array_intersect($words($a), $words($b)));
    }

    /** She tapped through the hand-off splash — start the first same-rule remediation cycle (LL-15). */
    public function enterRemediation(): void
    {
        if (! $this->handoffSplash || $this->pausedBlock === null) {
            return;
        }

        $this->handoffSplash = false;
        $this->remediationCycle = 1;
        $this->dispatchRemediation($this->fullBlock($this->pausedBlock) ?? []);
    }

    /** Freeze the lesson and hand the block's rule + this cycle's same-rule word to Smooth's chat (LL-24). */
    private function dispatchRemediation(array $block): void
    {
        $this->paused = true;
        $item = $this->practiceItemFor($block, $this->remediationCycle - 1);
        // N4: the typed proof later starts on a word Smooth hasn't just asked in the chat.
        if ($this->reteachSessionId !== null && $item['prompt'] !== '') {
            $key = ReteachWalk::chatUsedKey($this->reteachSessionId);
            Cache::put($key, array_values(array_unique([...(array) Cache::get($key, []), $item['prompt']])), now()->addDays(30));
        }
        $this->dispatch('reteach-miss',
            rule: (string) ($block['rule'] ?? ''),
            item: $item,
            reveal: $this->remediationCycle > 1 ? $this->correctAnswerText($block) : '',
        );
        $this->dispatch('reteach-splash');   // bring the chat into view
    }

    /**
     * The same-rule word to remediate with for a given cycle — from the block's authored practiceItems,
     * clamped so it never overruns, and falling back to the block's own answer if none are authored.
     *
     * @return array{prompt:string, answer:string}
     */
    private function practiceItemFor(array $block, int $cycleIndex): array
    {
        $items = array_values($block['practiceItems'] ?? []);
        if ($items === []) {
            return ['prompt' => $this->blockSnippet($block), 'answer' => $this->correctAnswerText($block)];
        }
        $item = $items[min($cycleIndex, count($items) - 1)];

        return ['prompt' => (string) ($item['prompt'] ?? ''), 'answer' => (string) ($item['answer'] ?? '')];
    }

    /** The correct answer text for a block, for the kind reveal after a wrong re-ask (LL-26). */
    private function correctAnswerText(array $block): string
    {
        return match ($block['type'] ?? '') {
            'check' => (string) (($block['options'] ?? [])[(int) ($block['answer'] ?? -1)] ?? ''),
            'fillblank' => (string) ($block['answer'] ?? ''),
            default => $this->blockSnippet($block),
        };
    }

    /** Three cycles didn't land: leave the lesson "in progress" and let her move on (LL-27). */
    private function markInProgress(): void
    {
        $this->lessonInProgress = true;
        $this->paused = false;
        $this->pausedBlock = null;

        $session = app(Remediation::class)->activeSession(auth()->id(), $this->moduleId);
        if ($session !== null) {
            $session->update(['remediation_cycles' => self::MAX_REMEDIATION_CYCLES, 'left_in_progress_at' => now()]);
            // LL-58: the re-teach ends here and counts as stuck again — the level rests until tomorrow
            // and reopens a different way, instead of every door looping her back into this lesson.
            app(StuckLadder::class)->reteachDidNotLand($session);
        }

        $this->dispatch('lesson-resumed');
    }

    /**
     * When a re-teach lesson finishes, record it (so the level page and the proof know, LL-31) and go
     * straight to the "prove it" popup. The old three-example chat review is gone: the proof tests
     * the same lesson words, so it only made the detour longer (LL-33).
     */
    private function maybeHandOffFinal(): void
    {
        if ($this->reteach && $this->lessonComplete && ! $this->finalTriggered) {
            $this->finalTriggered = true;
            if ($this->previewMode === null) {
                $session = app(Remediation::class)->activeSession(auth()->id(), $this->moduleId);
                if ($session !== null) {
                    app(Remediation::class)->markLessonDone($session);
                }
            }
            $this->finalDone = true;
            $this->paused = false;
        }
    }

    /** Smooth's chat finished this remediation step — unfreeze and re-ask the SAME block she missed (LL-15/26). */
    #[On('remediation-return')]
    public function onRemediationReturn(): void
    {
        if ($this->pausedBlock !== null) {
            unset($this->checkResults[$this->pausedBlock]);   // she must answer it again to advance
            unset($this->wrongPicks[$this->pausedBlock]);     // a fresh go: every option is open again
        }
        $this->paused = false;
        $this->refreshCompletion();
        // LL-42: scroll to the check she has to answer again, not the top of the lesson.
        $this->dispatch('lesson-resumed', block: $this->pausedBlock);
    }

    /** LL-42: in a re-teach the whole lesson is open, so progress counts the checks, not the steps. */
    public function checksProgress(): array
    {
        $total = 0;
        $done = 0;
        foreach ($this->lessonBlocks as $index => $block) {
            if (in_array($block['type'] ?? '', self::INTERACTIVE_TYPES, true)) {
                $total++;
                $done += ($this->checkResults[$index] ?? false) === true ? 1 : 0;
            }
        }

        return ['done' => $done, 'total' => $total];
    }

    /**
     * The token indices (in a whitespace split) of the *asterisk-marked* target words in a
     * mark-the-words block. The renderer strips the asterisks for display but keeps the same split,
     * so tapped indices line up with these targets.
     *
     * @return array<int, int>
     */
    public static function markWordTargets(string $text): array
    {
        $tokens = preg_split('/\s+/', trim($text)) ?: [];
        $targets = [];
        foreach ($tokens as $i => $token) {
            if (str_contains($token, '*')) {
                $targets[] = $i;
            }
        }

        return $targets;
    }

    /**
     * Child-day audit: a text block's "Quick words: digit means … place means …" glossary reads as
     * one long run-on paragraph. Split it off into word/meaning pairs to show as a short list.
     *
     * @return array{text: string, words: list<array{word: string, meaning: string}>}
     */
    public static function splitGlossary(string $content): array
    {
        $at = strpos($content, 'Quick words:');
        if ($at === false) {
            return ['text' => $content, 'words' => []];
        }

        $glossary = trim(substr($content, $at + strlen('Quick words:')));
        preg_match_all('/([^.]+?)\s+means\s+(.+?)(?:\.(?=\s|$)|$)/u', $glossary, $matches, PREG_SET_ORDER);

        $words = array_map(fn (array $m): array => ['word' => trim($m[1]), 'meaning' => trim($m[2])], $matches);
        if ($words === []) {
            return ['text' => $content, 'words' => []];
        }

        return ['text' => rtrim(substr($content, 0, $at)), 'words' => $words];
    }

    /** F9: at least half of the lesson's checks were missed at least once (or answered for her). */
    private function wentMostlyWrong(): bool
    {
        $interactive = collect($this->lessonBlocks)
            ->filter(fn (array $block): bool => in_array($block['type'] ?? '', self::INTERACTIVE_TYPES, true))
            ->keys();
        if ($interactive->isEmpty()) {
            return false;
        }

        $missed = $interactive->filter(fn (int $index): bool => ($this->missedOnce[$index] ?? false) || ($this->revealedAnswers[$index] ?? false));

        return $missed->count() * 2 >= $interactive->count();
    }

    private function refreshCompletion(): void
    {
        $atEnd = $this->revealed >= count($this->lessonBlocks);

        // Every revealed interactive block must be answered correctly.
        foreach ($this->lessonBlocks as $index => $block) {
            if ($index >= $this->revealed) {
                break;
            }
            if (in_array($block['type'] ?? '', self::INTERACTIVE_TYPES, true) && ($this->checkResults[$index] ?? false) !== true) {
                $this->lessonComplete = false;

                return;
            }
        }

        $this->lessonComplete = $atEnd;

        // Finishing an authored lesson records the 'lesson' stage — the first gate in the
        // lesson -> worked examples -> practice sequence (LE-03). Placeholder (no authored
        // blocks) never records: an ungated module has nothing to unlock.
        if ($this->lessonComplete) {
            $this->roughLesson = $this->wentMostlyWrong();
            if ($this->roughLesson && $this->previewMode === null && ! $this->reteach) {
                session([PracticeWalk::clueFirstKey($this->moduleId) => true]);
            }
        }

        if ($this->lessonComplete && $this->lessonBlocks !== [] && $this->previewMode === null) {
            app(LearningGate::class)->markCompleted(
                auth()->id(),
                $this->moduleId,
                ModuleStageCompletion::STAGE_LESSON,
            );
        }
    }

    public function render()
    {
        return view('livewire.lesson-walk');
    }
}

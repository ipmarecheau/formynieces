<?php

namespace App\Livewire;

use App\Models\Lesson;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\WeeklyTarget;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\IslandLock;
use App\Services\Practice\LearningGate;
use App\Services\Practice\PracticeQuestions;
use App\Services\Practice\QuestionExposure;
use App\Services\Practice\RecordPracticeAttempt;
use App\Services\Practice\Remediation;
use App\Services\Practice\StuckLadder;
use App\Support\OptionShuffler;
use App\Support\QuestionStem;
use Illuminate\Support\Carbon;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

#[Layout('components.layouts.diagnostic')]
class PracticeWalk extends Component
{
    #[Locked]
    public int $moduleId;

    public string $topic;

    public int $currentRung = 1;

    /** Display ordinal 1..3 for the difficulty rung (1->1, 3->2, 5->3). */
    public int $rungOrdinal = 1;

    /** Level climb audit: the practice rungs' names (a "level" is a stop on an island). */
    private const RUNG_NAMES = [1 => 'Easy', 2 => 'Medium', 3 => 'Tricky'];

    public int $currentStreak = 0;

    public bool $isMastered = false;

    /** Attempts used on the current question (a student gets two). */
    public int $attemptsUsed = 0;

    /** True after a first-try miss, while she takes her second attempt. */
    public bool $awaitingRetry = false;

    /** After a re-teach trigger: show the warm hand-off splash before routing to the lesson (LL-14). */
    public bool $reteachSplash = false;

    /** LL-55: stuck again — the level is resting until tomorrow, with no question served. */
    public bool $resting = false;

    /** LL-55: the rung she comes back on after the rest, for the resting message. */
    public string $rungName = 'Easy';

    /** LL-31: the splash is for picking up a re-teach she left part-way, not starting one. */
    public bool $reteachResuming = false;

    /**
     * The question as shown. LL-39: the right answer and its worked solution stay on the server
     * (looked up when she answers) — they are never in the page.
     */
    public ?array $question = null;

    public ?array $feedback = null;

    /** LL-36: the option she picked on her first try, struck through and turned off for try 2. */
    public ?int $firstPick = null;

    /**
     * LL-64..66: help that fades as she climbs. After a first-try miss, Easy shows a clue, Medium
     * offers one if she wants it, and Tricky gives none — there she shows it's hers.
     */
    public ?string $clue = null;

    public bool $clueShown = false;

    /** LL-37: said when an answer just restarted her in-a-row count, so progress never vanishes silently. */
    public ?string $streakNote = null;

    /** Audit v2 #14: why the stuck ladder stepped in — a wheel-spin cap gets its own words. */
    public ?string $stuckTrigger = null;

    /** Audit v2 #13: a cleared Tricky makes the level Learned; only the no-help re-check makes it Mastered. */
    public bool $isConfirmed = false;

    /** LL-30: shown on arrival after a re-teach — which rung she is back on and what it takes to climb. */
    public ?string $resumeNotice = null;

    /** The island this level lives on, for the way back (LL-38). */
    public ?string $islandSlug = null;

    /** LL-38: the next level to sail to after mastering this one (null when none is open). */
    public ?int $nextLevelId = null;

    /** LL-38: the mastery line names only the rungs she actually climbed here. */
    public string $climbedText = '';

    /** A milestone celebration to play over the flow: ['type'=>'levelup'|'mastery', ...]. */
    public ?array $celebration = null;

    public function mount(SyllabusModule $module): void
    {
        $this->moduleId = $module->id;
        $this->topic = $module->childTitle();   // #14: the child-facing short name (config/module_titles.php)

        // Sequence gate (LE-03): practice stays locked until she has finished the worked examples.
        // Send her back to the module entry with a kind message (LE-06) rather than in.
        $gate = app(LearningGate::class);
        if (! $gate->practiceUnlocked(auth()->id(), $module->id)) {
            session()->flash('lockMessage', $gate->lockMessage('practice'));
            $this->redirectRoute('practice.enter', ['module' => $module->id]);

            return;
        }

        $progress = StudentProgress::query()
            ->where('student_id', auth()->id())
            ->where('module_id', $module->id)
            ->first();

        $this->currentRung = $progress->current_rung ?? 1;
        $this->rungOrdinal = $this->ordinalFor($this->currentRung);
        $this->currentStreak = $progress->current_streak ?? 0;
        $this->isMastered = ($progress->status ?? null) === 'mastered';
        $this->isConfirmed = $this->isMastered && $progress?->confirmed_at !== null;
        $this->islandSlug = app(AdventureMapBuilder::class)->islandSlugForModule(auth()->user(), $module->id);

        if (session('reteachResumed')) {
            $rung = self::RUNG_NAMES[$this->rungOrdinal];
            $this->resumeNotice = "You're back on {$rung} — get 3 in a row to climb. You've got this!";
        }

        $this->rungName = self::RUNG_NAMES[$this->rungOrdinal];

        // LL-55/56: a resting level shows its rest; once rested it reopens a different way in —
        // the warm-up, then the worked examples — before practice.
        if (! $this->isMastered && $progress?->isParked()) {
            $this->showResting();

            return;
        }
        $reopen = $this->isMastered ? null : app(StuckLadder::class)->pendingReopenStep(auth()->id(), $module->id);
        if ($reopen === StuckLadder::REOPEN_WARMUP) {
            $this->redirectRoute('practice.warmup', ['module' => $module->id]);

            return;
        }
        if ($reopen === StuckLadder::REOPEN_EXAMPLES) {
            $this->redirectRoute('practice.tutorial', ['module' => $module->id]);

            return;
        }

        // LL-31: an unfinished re-teach comes first — she picks it up where she left it.
        if (! $this->isMastered && app(Remediation::class)->activeSession(auth()->id(), $module->id) !== null) {
            $this->reteachSplash = true;
            $this->reteachResuming = true;

            return;
        }

        if ($this->isMastered) {
            $this->prepareMasteryExits();
        }

        $this->loadQuestion();
    }

    private function loadQuestion(): void
    {
        if ($this->isMastered) {
            $this->question = null;   // mastered: nothing to serve, celebration shows

            return;
        }

        $usedInStreak = StudentProgress::query()
            ->where('student_id', auth()->id())
            ->where('module_id', $this->moduleId)
            ->value('streak_question_ids') ?? [];
        if (is_string($usedInStreak)) {
            $usedInStreak = json_decode($usedInStreak, true) ?: [];
        }

        // Global no-repeat (LL-18): a question is marked seen only when she ANSWERS it (recorded in
        // choose()), never on mere serve — otherwise refreshing silently burns questions (the bug Cayla
        // hit). Level climb audit: a worked-example question comes back only when nothing else is left.
        $atRung = app(PracticeQuestions::class)->nextForPractice(auth()->id(), $this->moduleId, $this->currentRung, $usedInStreak);

        $this->question = $atRung === null ? null : [
            'id' => $atRung->id,
            'content_hash' => $atRung->content_hash,
            'prompt' => QuestionStem::readable((string) $atRung->prompt),
            'options' => $atRung->options,
            // Shown in a shuffled order; the view sends back the ORIGINAL index.
            'order' => OptionShuffler::displayOrder(count($atRung->options ?? []), auth()->id().':practice:'.$atRung->id),
        ];

        // F9: after a lesson or worked examples that went mostly wrong, the clue is offered from the
        // first try on Easy and Medium (free, but a clued answer doesn't count, #12).
        if ($atRung !== null && $this->rungOrdinal < 3 && session(self::clueFirstKey($this->moduleId))) {
            $this->clue = $this->clueFor($atRung);
        }
    }

    /** F9: the session flag a rough lesson or set of worked examples leaves for practice. */
    public static function clueFirstKey(int $moduleId): string
    {
        return 'practice.clue-first.'.$moduleId;
    }

    public function choose(int $chosenIndex): void
    {
        if ($this->question === null || $this->feedback !== null) {
            return;
        }

        // Mark the question SEEN now that she has actually engaged with it (LL-18 no-repeat).
        // Recording here — on answer — not at serve time is what stops a served-but-unanswered
        // question from being permanently burned. Idempotent, so a second-try call is harmless.
        if (! empty($this->question['content_hash'])) {
            app(QuestionExposure::class)->record(auth()->id(), $this->question['content_hash'], 'practice');
        }

        if ($this->awaitingRetry && $chosenIndex === $this->firstPick) {
            return;   // LL-36: the option she already tried is turned off
        }

        $stored = PracticeQuestion::find($this->question['id']);
        if ($stored === null) {
            return;
        }

        $this->attemptsUsed++;
        $wasCorrect = $chosenIndex === $stored->correct_index;
        $priorRung = $this->currentRung;
        $priorStreak = $this->currentStreak;
        $wasMastered = $this->isMastered;

        $progress = app(RecordPracticeAttempt::class)
            ->handle(auth()->id(), $this->question['id'], $chosenIndex, $this->attemptsUsed, clued: $this->clueShown);

        $this->currentRung = $progress->current_rung;
        $this->rungOrdinal = $this->ordinalFor($this->currentRung);
        $this->currentStreak = $progress->current_streak;
        $this->isMastered = $progress->status === 'mastered';
        $this->isConfirmed = $this->isMastered && $progress->confirmed_at !== null;
        if ($this->currentRung > $priorRung || $this->isMastered) {
            session()->forget(self::clueFirstKey($this->moduleId));   // F9: she climbed — the extra help has done its job
        }

        // LL-37: a slip that restarts her in-a-row count is said out loud, kindly.
        $this->streakNote = ($priorStreak > 0 && $this->currentStreak === 0 && $this->currentRung === $priorRung && ! $this->isMastered)
            ? 'Your '.self::RUNG_NAMES[$this->rungOrdinal].' streak starts again — you\'re still on '.self::RUNG_NAMES[$this->rungOrdinal].'.'
            : null;

        // A first-try miss earns a second attempt before the explanation is revealed —
        // framed as "not yet," never failure.
        if (! $wasCorrect && $this->attemptsUsed < 2) {
            $this->awaitingRetry = true;
            $this->firstPick = $chosenIndex;
            $this->clue = $this->rungOrdinal < 3 ? $this->clueFor($stored) : null;
            $this->clueShown = $this->clueShown || ($this->clue !== null && $this->rungOrdinal === 1);

            return;
        }

        $this->awaitingRetry = false;

        // A bad-enough run (two hard misses in a row at D3/D5, or five of the last seven), or ten answers on
        // this rung without clearing it, means she is stuck (LL-14/22/54). The stuck ladder changes the
        // approach each time: a re-teach first, then a night's rest with a different way in (LL-55/56).
        if (! $this->isMastered && $this->currentRung === $priorRung) {
            $remediation = app(Remediation::class);
            $ladder = app(StuckLadder::class);
            $trigger = $wasCorrect ? null : $remediation->triggerFor(auth()->id(), $this->moduleId);
            if ($trigger === null && $ladder->wheelSpinning(auth()->id(), $this->moduleId, $this->currentRung)) {
                $trigger = 'wheelspin';
            }
            if ($trigger !== null) {
                $this->stuckTrigger = $trigger;
                if ($ladder->onStuck(auth()->id(), $this->moduleId, $trigger) === 'reteach') {
                    // Don't snap straight into the lesson — a warm hand-off splash first (LL-14).
                    $this->reteachSplash = true;
                } else {
                    $this->showResting();
                }

                return;
            }
        }

        // CE-02/03: a milestone this answer just crossed plays a big celebration
        // instead of the plain feedback screen.
        if ($this->isMastered && ! $wasMastered) {
            // CE-05: if this mastery was the last module in the week's target, the
            // week-complete celebration plays instead of the plain mastery one.
            if ($this->justCompletedWeeklyTarget()) {
                $this->celebration = [
                    'type' => 'weekcomplete',
                    'title' => "This week's targets — all done! 🌟",
                    'sub' => 'You finished every island on this week\'s voyage plan. Incredible sailing, Captain!',
                ];

                return;
            }

            $this->prepareMasteryExits();
            $this->celebration = [
                'type' => 'mastery',
                'title' => 'You learned it! ⭐',
                'sub' => "You climbed {$this->climbedText} on {$this->topic}. In two days, three tricky ones with no help make it Mastered!",
            ];

            return;
        }
        if ($this->currentRung > $priorRung) {
            $this->celebration = [
                'type' => 'levelup',
                'title' => 'Level up! ⭐',
                'sub' => 'You cleared '.self::RUNG_NAMES[$this->rungOrdinal - 1].' — on to '.self::RUNG_NAMES[$this->rungOrdinal].'!',
            ];

            return;
        }

        $this->feedback = [
            'correct' => $wasCorrect,
            // LL-40: a first-try right answer is a quick "Nice!" that moves on by itself.
            'quick' => $wasCorrect && $this->attemptsUsed === 1,
            'answer' => $stored->options[$stored->correct_index] ?? '',
            'picked' => $wasCorrect ? '' : (string) ($stored->options[$chosenIndex] ?? ''),   // N6: her pick, shown beside the answer
            'explanation' => $stored->explanation ?? '',
            'mastered' => $this->isMastered,   // so the feedback screen can announce it
            'misconception' => null,
            'worked_example' => null,
        ];

        // LL-09: when the chosen distractor is tagged, name the specific misconception
        // and show its worked example — framed as not-yet, never failure. Untagged
        // options keep the generic explanation (progressive enhancement).
        if (! $wasCorrect) {
            $question = $stored;
            $misconception = $question?->misconceptionFor($chosenIndex);
            if ($misconception !== null) {
                $this->feedback['misconception'] = $misconception->label;
                $this->feedback['worked_example'] = $misconception->worked_example;
            }
        }
    }

    /**
     * CE-05 — true when this module is in the current week's target and every module
     * in that target is now completed (this mastery was the last one).
     */
    private function justCompletedWeeklyTarget(): bool
    {
        $weekStart = Carbon::today()->startOfWeek()->toDateString();

        $targets = WeeklyTarget::query()
            ->where('student_id', auth()->id())
            ->where('week_start_date', $weekStart)
            ->get();

        if ($targets->isEmpty() || ! $targets->contains('module_id', $this->moduleId)) {
            return false;
        }

        return $targets->every(fn (WeeklyTarget $t): bool => $t->state() === 'completed');
    }

    /** Dismiss a level-up celebration and continue to the next question (CE-02). */
    public function continueAfterCelebration(): void
    {
        $this->celebration = null;
        $this->next();
    }

    public function next(): void
    {
        $this->feedback = null;
        $this->awaitingRetry = false;
        $this->attemptsUsed = 0;
        $this->firstPick = null;
        $this->clue = null;
        $this->clueShown = false;
        $this->streakNote = null;
        $this->resumeNotice = null;   // F12: the "you're back on Medium" note is for arrival only
        $this->loadQuestion();
    }

    /** LL-65: on Medium the clue waits until she asks for it (F9: or from the first try, after a rough lesson). */
    public function showClue(): void
    {
        if ($this->clue !== null && $this->feedback === null && $this->rungOrdinal < 3) {
            $this->clueShown = true;
        }
    }

    /** The question's own hint, else the rule from this level's lesson that best fits this question. */
    private function clueFor(PracticeQuestion $question): ?string
    {
        $hint = trim(strip_tags((string) $question->hint));
        if ($hint !== '') {
            return $hint;
        }

        $rules = collect(Lesson::where('module_id', $this->moduleId)->where('is_published', true)->value('blocks') ?? [])
            ->pluck('rule')
            ->filter(fn ($rule) => is_string($rule) && trim($rule) !== '')
            ->map(fn (string $rule): string => trim(strip_tags($rule)))
            ->unique()
            ->values();

        $rule = self::bestRuleFor($rules->all(), strip_tags((string) $question->prompt).' '.implode(' ', array_map('strval', $question->options ?? [])));

        return $rule !== null ? 'Remember the rule: '.$rule : null;
    }

    /**
     * Audit v2 #12: the lesson rule sharing the most content words with the question (first rule on a tie
     * or no overlap) — not always the lesson's first rule.
     *
     * @param  list<string>  $rules
     */
    public static function bestRuleFor(array $rules, string $questionText): ?string
    {
        if ($rules === []) {
            return null;
        }

        $words = fn (string $text): array => array_unique(array_filter(
            preg_split('/[^\p{L}\p{N}]+/u', mb_strtolower($text)) ?: [],
            fn (string $word): bool => mb_strlen($word) > 3,
        ));
        $questionWords = $words($questionText);

        $best = $rules[0];
        $bestScore = 0;
        foreach ($rules as $rule) {
            $score = count(array_intersect($words($rule), $questionWords));
            if ($score > $bestScore) {
                $best = $rule;
                $bestScore = $score;
            }
        }

        return $best;
    }

    /**
     * LL-40: the quick "Nice!" card moves on by itself — but only from the question it was shown
     * for, so a tap on Next and the timer can never skip a question between them.
     */
    public function autoNext(int $questionId): void
    {
        if ($this->feedback === null || ! ($this->feedback['quick'] ?? false) || ($this->question['id'] ?? null) !== $questionId) {
            return;
        }

        $this->next();
    }

    /** LL-38: the honest climbed-rungs line, the island to go back to, and the next open level. */
    private function prepareMasteryExits(): void
    {
        $tried = PracticeAttempt::query()
            ->where('student_id', auth()->id())
            ->where('module_id', $this->moduleId)
            ->distinct()
            ->pluck('difficulty')
            ->map(fn ($d): int => (int) $d)
            ->all();
        $names = array_values(array_filter(
            [1 => 'Easy', 3 => 'Medium', 5 => 'Tricky'],
            fn (int $rung): bool => in_array($rung, $tried, true),
            ARRAY_FILTER_USE_KEY,
        ));
        $names = $names === [] ? ['Tricky'] : $names;
        $last = array_pop($names);
        $this->climbedText = $names === [] ? $last : implode(', ', $names).' and '.$last;

        // Loop re-audit 2 (N2/N15): the next level on the island she is on — one with something to
        // play — not the global first-unmastered level (which jumped subject and island).
        $student = auth()->user();
        $thisWeek = WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', now()->startOfWeek()->toDateString())
            ->pluck('module_id')
            ->map(fn ($id): int => (int) $id)
            ->all();
        $next = app(AdventureMapBuilder::class)->nextLevelAfter($student, $this->moduleId, $thisWeek);
        $this->nextLevelId = ($next !== null && $next['id'] !== $this->moduleId
            && app(IslandLock::class)->lockedMessageFor($student, $next['id']) === null)
            ? $next['id']
            : null;
    }

    /** LL-55: the resting screen — no question, a kind message, and the way to her other levels. */
    private function showResting(): void
    {
        $this->resting = true;
        $this->question = null;
        $this->feedback = null;
        $this->rungName = self::RUNG_NAMES[$this->rungOrdinal];
        $this->prepareMasteryExits();
    }

    /** Leave the re-teach hand-off splash and begin re-walking the real interactive lesson (LL-14). */
    public function enterReteach(): void
    {
        // LL-31: an open re-teach whose lesson part is done picks up at the typed proof.
        $session = app(Remediation::class)->activeSession(auth()->id(), $this->moduleId);
        $this->redirectRoute($session?->lessonDone() ? 'practice.reteach' : 'practice.lesson', ['module' => $this->moduleId]);
    }

    /** Map a difficulty rung (1/3/5) to its display ordinal (1/2/3). */
    private function ordinalFor(int $rung): int
    {
        return match ($rung) {
            3 => 2,
            5 => 3,
            default => 1,
        };
    }

    public function render()
    {
        return view('livewire.practice-walk');
    }
}

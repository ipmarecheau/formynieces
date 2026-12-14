<?php

namespace App\Livewire;

use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\WeeklyTarget;
use App\Services\Practice\LearningGate;
use App\Services\Practice\PracticeQuestions;
use App\Services\Practice\QuestionExposure;
use App\Services\Practice\RecordPracticeAttempt;
use App\Services\Practice\Remediation;
use App\Support\OptionShuffler;
use Illuminate\Support\Carbon;
use Livewire\Attributes\Layout;
use Livewire\Component;

#[Layout('components.layouts.diagnostic')]
class PracticeWalk extends Component
{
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

    public ?array $question = null;

    public ?array $feedback = null;

    /** A milestone celebration to play over the flow: ['type'=>'levelup'|'mastery', ...]. */
    public ?array $celebration = null;

    public function mount(SyllabusModule $module): void
    {
        $this->moduleId = $module->id;
        $this->topic = $module->topic;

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

        $this->loadQuestion();
    }

    private function loadQuestion(): void
    {
        if ($this->isMastered) {
            $this->question = null;   // mastered: nothing to serve, celebration shows

            return;
        }

        $questions = app(PracticeQuestions::class)->forModule($this->moduleId);

        $usedInStreak = StudentProgress::query()
            ->where('student_id', auth()->id())
            ->where('module_id', $this->moduleId)
            ->value('streak_question_ids') ?? [];
        if (is_string($usedInStreak)) {
            $usedInStreak = json_decode($usedInStreak, true) ?: [];
        }

        // Candidates at the current rung, minus the ones already used in this mastery
        // streak (within-streak distinctness).
        $candidates = $questions
            ->where('difficulty', $this->currentRung)
            ->reject(fn ($q) => in_array($q->id, $usedInStreak, true))
            ->values();

        // Global no-repeat (LL-18): serve a question she has not yet SEEN. A question is
        // marked seen only when she ANSWERS it (recorded in choose()), never on mere serve
        // — otherwise viewing, refreshing, or re-mounting the page silently burns questions
        // and dead-ends practice on "coming soon" without any learning (the bug Cayla hit).
        // Level climb audit: prefer a question she hasn't met as a worked example either; only when
        // none is left does a worked-example question come back (so the pool never dead-ends).
        $exposure = app(QuestionExposure::class);
        $atRung = $exposure->pickUnseen(auth()->id(), $candidates, allowRecycle: false)
            ?? $exposure->pickUnseen(auth()->id(), $candidates, allowRecycle: false, excludeContexts: ['tutorial']);

        $this->question = $atRung === null ? null : [
            'id' => $atRung->id,
            'content_hash' => $atRung->content_hash,
            'prompt' => $atRung->prompt,
            'options' => $atRung->options,
            // Shown in a shuffled order; the view sends back the ORIGINAL index.
            'order' => OptionShuffler::displayOrder(count($atRung->options ?? []), auth()->id().':practice:'.$atRung->id),
            'correct_index' => $atRung->correct_index,
            'explanation' => $atRung->explanation,
        ];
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

        $this->attemptsUsed++;
        $wasCorrect = $chosenIndex === $this->question['correct_index'];
        $priorRung = $this->currentRung;
        $wasMastered = $this->isMastered;

        $progress = app(RecordPracticeAttempt::class)
            ->handle(auth()->id(), $this->question['id'], $chosenIndex, $this->attemptsUsed);

        $this->currentRung = $progress->current_rung;
        $this->rungOrdinal = $this->ordinalFor($this->currentRung);
        $this->currentStreak = $progress->current_streak;
        $this->isMastered = $progress->status === 'mastered';

        // A first-try miss earns a second attempt before the explanation is revealed —
        // framed as "not yet," never failure.
        if (! $wasCorrect && $this->attemptsUsed < 2) {
            $this->awaitingRetry = true;

            return;
        }

        $this->awaitingRetry = false;

        // A bad-enough run (two hard misses in a row at D3/D5, or five of the last seven) pulls her
        // into an AI-assisted re-teach — kindly, never framed as failure (LL-14/LL-22).
        if (! $wasCorrect) {
            $remediation = app(Remediation::class);
            // The normal bad-run trigger (two hard misses, or five of seven) applies.
            $trigger = $remediation->triggerFor(auth()->id(), $this->moduleId);
            if ($trigger !== null) {
                $remediation->start(auth()->id(), $this->moduleId, $trigger);
                // Don't snap straight into the lesson — show a warm hand-off splash first so the
                // switch never feels abrupt (LL-14). She taps through when she's ready, and the
                // re-teach then re-walks the real interactive lesson (LessonWalk sees the open
                // session and leads on to the D1 proof afterwards).
                $this->reteachSplash = true;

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

            $this->celebration = [
                'type' => 'mastery',
                'title' => 'You mastered it! 🎉',
                'sub' => "You climbed Easy, Medium and Tricky on {$this->topic}. Brilliant work, explorer!",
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
            'explanation' => $this->question['explanation'] ?? '',
            'mastered' => $this->isMastered,   // so the feedback screen can announce it
            'misconception' => null,
            'worked_example' => null,
        ];

        // LL-09: when the chosen distractor is tagged, name the specific misconception
        // and show its worked example — framed as not-yet, never failure. Untagged
        // options keep the generic explanation (progressive enhancement).
        if (! $wasCorrect) {
            $question = PracticeQuestion::find($this->question['id']);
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
        $this->loadQuestion();
    }

    /** Leave the re-teach hand-off splash and begin re-walking the real interactive lesson (LL-14). */
    public function enterReteach(): void
    {
        $this->redirectRoute('practice.lesson', ['module' => $this->moduleId]);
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

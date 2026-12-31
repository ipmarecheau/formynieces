<?php

namespace App\Livewire;

use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\StudentQuestionExposure;
use App\Models\SyllabusModule;
use App\Models\WeeklyTarget;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\IslandLock;
use App\Services\PastPapers\ExamReadiness;
use App\Services\Practice\CompetencyCheck;
use App\Services\Practice\LearningGate;
use App\Services\Practice\Remediation;
use App\Services\Practice\StuckLadder;
use App\Support\OptionShuffler;
use App\Support\QuestionStem;
use Illuminate\Support\Facades\Cache;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * ModuleEntry — the front door to a module's learning loop.
 *
 * Opening a level lands here first. It runs three phases:
 *  - explainer: a short, student-language account of how the loop works (LL-19),
 *    with a button that leads into the competency check.
 *  - check: the fast D1/D3/D5 test-out (LL-20) — clear all three first-try and the
 *    module is mastered without ever opening the lesson or tutorial.
 *  - outcome: mastered celebration, or (on a miss) a choice of lesson / tutorial /
 *    practice (LL-21).
 */
#[Layout('components.layouts.diagnostic')]
class ModuleEntry extends Component
{
    /** The maintenance window: a mastered level is locked this many days before re-mastery. */
    public const MAINTENANCE_DAYS = 14;

    /** LL-60/61: the level is Learned — its no-help re-check makes it Mastered. */
    public bool $isLearned = false;

    #[Locked]
    public int $moduleId;

    public string $topic;

    /** maintained | maintenance_due | explainer | progress | check | outcome */
    public string $phase = 'explainer';

    /** Audit v2 #6: another open level to try while this one rests until tomorrow. */
    public ?int $restingNextLevelId = null;

    /** Days until the mastered level's re-mastery comes due (maintained phase only). */
    public ?int $daysToDue = 0;

    /** RQ-06: this Mastered level is kept fresh by real SEA questions on the objective schedule. */
    public bool $reviewedByObjectives = false;

    /** True when the check being run is a maintenance re-check (3× D5), not a test-out. */
    public bool $isMaintenance = false;

    /** Level climb audit: a conquered level whose review lapsed — she keeps her star and polishes it. */
    public bool $isReview = false;

    /**
     * Level climb audit: where she is in a level she has started — each stage done or not, and the
     * one to do next (lesson | tutorial | practice).
     *
     * @var array{check:bool, lesson:bool, tutorial:bool}
     */
    public array $stagesDone = ['check' => false, 'lesson' => false, 'tutorial' => false];

    /** lesson | tutorial | practice | check (a half-finished quick check, LL-41) | reteach (an open re-teach, LL-31). */
    public string $nextStage = 'lesson';

    /** LL-41: how far she got in a quick check she left part-way — "3 of 6". */
    public ?int $checkResumeAt = null;

    public int $checkResumeTotal = 0;

    /** LL-31: where to pick an open re-teach back up — the lesson part, or the typed proof. */
    public ?string $reteachResumeRoute = null;

    /** How many typed proof answers are still to go in her open re-teach (N4). */
    public int $reteachProofsLeft = ReteachSession::PROOF_TARGET;

    /** A check answered before this date predates the "check done" marker (legacy fallback, LL-41). */
    private const CHECK_MARKER_SINCE = '2026-12-14 00:00:00';

    /** How long a half-finished quick check is remembered. */
    private const CHECK_RESUME_DAYS = 30;

    /** The lesson step she stopped on, when she left the lesson part-way ("step 4 of 8"). */
    public ?int $lessonResumeStep = null;

    /** Free plan: the explainer/lesson/tutorial are walled — she gets the quiz only (FP-02/06/07). */

    /** The island this level lives on, so outcomes send her back to that map, not the overworld. */
    public ?string $islandSlug = null;

    /**
     * The served check questions, display-safe (no correct_index leaks to the client).
     *
     * @var array<int,array{id:int,prompt:string,options:array<int,string>}>
     */
    public array $checkQuestions = [];

    /** Which served question she is currently answering. */
    public int $checkIndex = 0;

    /** Her first-try answers, keyed by question id. */
    public array $checkAnswers = [];

    /** How many check questions she got right, shown on the outcome ("You got 2 of 6"). */
    public int $checkCorrect = 0;

    /**
     * Journey audit: right or not, per question in the order she answered — shown as gentle dots
     * at the end so she can tell how she did.
     *
     * @var list<bool>
     */
    public array $checkResults = [];

    /** How many short steps the lesson has, so the road ahead looks as long as it really is. */
    public int $lessonSteps = 0;

    /** Whether the completed check tested her out. */
    public bool $mastered = false;

    /** Sequence-gate lock states (LE-03): worked examples / practice greyed until earlier stages are done. */
    public bool $workedExamplesLocked = false;

    public bool $practiceLocked = false;

    /** Child-friendly copy for the popup shown when she taps a locked stage (LE-06). */
    public string $workedExamplesLockMessage = '';

    public string $practiceLockMessage = '';

    /** A kind message carried back from a locked stage she tried to open by link (LE-06). */
    public ?string $lockMessage = null;

    public function mount(SyllabusModule $module): void
    {
        $this->moduleId = $module->id;
        $this->topic = $module->childTitle();   // #14: the child-facing short name (config/module_titles.php)
        $this->islandSlug = app(AdventureMapBuilder::class)->islandSlugForModule(auth()->user(), $module->id);

        // Journey audit: a level on a locked island doesn't open by link unless she was sent to it.
        if ($islandLocked = app(IslandLock::class)->lockedMessageFor(auth()->user(), $module->id)) {
            session()->flash('lockMessage', $islandLocked);
            $this->redirectRoute('student.voyage');

            return;
        }

        // CO-05 / WR-07 / AM-11 (2026-12-08): writing is a daily duty and never gates a level,
        // so practice the teacher sends and the study loop's introduce step always open.

        // Sequence-gate state for the outcome choices (LE-03/LE-06).
        $gate = app(LearningGate::class);
        $this->workedExamplesLocked = ! $gate->workedExamplesUnlocked(auth()->id(), $module->id);
        $this->practiceLocked = ! $gate->practiceUnlocked(auth()->id(), $module->id);
        $this->workedExamplesLockMessage = $gate->lockMessage('tutorial');
        $this->practiceLockMessage = $gate->lockMessage('practice');
        $this->lockMessage = session('lockMessage');

        // A mastered level is LOCKED for its two-week window: greet her with a
        // "come back in N days" confirmation instead of the loop (LL-23). On or
        // after the due day the re-mastery check unlocks (LL-28).
        $progress = StudentProgress::query()
            ->where('student_id', auth()->id())
            ->where('module_id', $module->id)
            ->first();

        if ($progress?->status === 'mastered' && $progress->mastered_at === null) {
            // Conquered without a recorded date (older data): still a conquered level, never the
            // first-time intro (child-day audit). No review clock to show.
            $this->phase = 'maintained';
            $this->daysToDue = null;
        } elseif ($progress?->status === 'mastered' && $progress->mastered_at !== null) {
            // LL-61: a Learned level's no-help re-check is two days out; a Mastered one's review, two weeks.
            $this->isLearned = $progress->isLearned();
            $due = $progress->reviewDueAt();

            if ($due === null) {
                // RQ-06: no clock review — real SEA questions in her missions keep it fresh.
                $this->phase = 'maintained';
                $this->daysToDue = null;
                $this->reviewedByObjectives = true;
            } elseif (now()->lt($due)) {
                $this->phase = 'maintained';
                $this->daysToDue = max(1, (int) ceil(now()->diffInDays($due)));
            } else {
                // Due day reached: the re-mastery check unlocks (LL-28).
                $this->phase = 'maintenance_due';
                $this->isMaintenance = true;
            }
        } elseif ($progress?->status === 'mastered_review') {
            // Level climb audit: a lapsed review is still a level she conquered. She polishes it with
            // the three-question re-check, never the first-time intro and test-out.
            $this->phase = 'maintenance_due';
            $this->isMaintenance = true;
            $this->isReview = true;
            // Audit v2 #10: a Learned level that lapsed before its re-check becomes Mastered when she passes.
            $this->isLearned = $progress->confirmed_at === null;
        } elseif ($progress?->isParked()) {
            // LL-55: stuck again — the level rests until tomorrow; no door leads back into it today.
            $this->phase = 'resting';
            // Audit v2 #6: "your other levels are open" — so offer one.
            $this->restingNextLevelId = $this->openLevelAfter($module->id);
        } else {
            // needs_work means she has practised here; a diagnostic guess (inferred) is not a start.
            $this->placeInLevel($gate, $module->id, $progress?->status === 'needs_work');
        }
    }

    /** The next open level on this island (or this week's plan) to try while this one rests. */
    private function openLevelAfter(int $moduleId): ?int
    {
        $student = auth()->user();
        $thisWeek = WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', now()->startOfWeek()->toDateString())
            ->pluck('module_id')
            ->map(fn ($id): int => (int) $id)
            ->all();
        $next = app(AdventureMapBuilder::class)->nextLevelAfter($student, $moduleId, $thisWeek);

        return ($next !== null && $next['id'] !== $moduleId
            && app(IslandLock::class)->lockedMessageFor($student, $next['id']) === null)
            ? $next['id']
            : null;
    }

    /**
     * Level climb audit: once she has started a level, show where she is — the stages she has
     * done and one button for the next — instead of the first-time intro and a fresh quick check.
     */
    private function placeInLevel(LearningGate $gate, int $moduleId, bool $hasPractised): void
    {
        $studentId = (int) auth()->id();

        // LL-31: an open re-teach is the next thing, wherever she left it.
        $reteach = app(Remediation::class)->activeSession($studentId, $moduleId);
        if ($reteach !== null) {
            $this->stagesDone = [
                'check' => $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_CHECK) || $this->tookCheckBefore($studentId, $moduleId),
                'lesson' => $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_LESSON),
                'tutorial' => $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_TUTORIAL),
            ];
            $this->phase = 'progress';
            $this->nextStage = 'reteach';
            $this->reteachResumeRoute = $reteach->lessonDone() ? 'practice.reteach' : 'practice.lesson';
            $this->reteachProofsLeft = max(0, ReteachSession::PROOF_TARGET - (int) $reteach->correct_count);
            $this->lessonSteps = count(Lesson::where('module_id', $moduleId)->where('is_published', true)->value('blocks') ?? []);

            return;
        }

        // LL-56: a rested level reopens a different way in — the warm-up, then the worked examples.
        $reopen = app(StuckLadder::class)->pendingReopenStep($studentId, $moduleId);
        if ($reopen !== null) {
            $this->stagesDone = [
                'check' => true,
                'lesson' => $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_LESSON),
                'tutorial' => $reopen !== StuckLadder::REOPEN_EXAMPLES && $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_TUTORIAL),
            ];
            $this->phase = 'progress';
            $this->nextStage = $reopen === StuckLadder::REOPEN_WARMUP ? 'warmup' : 'tutorial';
            $this->lessonSteps = count(Lesson::where('module_id', $moduleId)->where('is_published', true)->value('blocks') ?? []);

            return;
        }

        // LL-41: a quick check she left part-way is finished, not counted as done.
        $partial = Cache::get($this->checkKey());
        if (is_array($partial) && ! empty($partial['questions']) && ! $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_CHECK)) {
            $this->phase = 'progress';
            $this->nextStage = 'check';
            $this->checkResumeAt = (int) ($partial['index'] ?? 0);
            $this->checkResumeTotal = count($partial['questions'] ?? []);
            $this->lessonSteps = count(Lesson::where('module_id', $moduleId)->where('is_published', true)->value('blocks') ?? []);

            return;
        }

        $this->stagesDone = [
            'check' => $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_CHECK)
                || $this->tookCheckBefore($studentId, $moduleId),
            'lesson' => $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_LESSON),
            'tutorial' => $gate->stageCompleted($studentId, $moduleId, ModuleStageCompletion::STAGE_TUTORIAL),
        ];

        if (! $hasPractised && ! in_array(true, $this->stagesDone, true)) {
            return;   // a level she has never started: the explainer and the quick check
        }

        $this->phase = 'progress';
        $this->nextStage = match (true) {
            $hasPractised && ! $this->practiceLocked => 'practice',   // she is already climbing
            ! $this->stagesDone['lesson'] => 'lesson',
            ! $this->stagesDone['tutorial'] => 'tutorial',
            default => 'practice',
        };

        $saved = Cache::get('lesson-progress:'.$studentId.':'.$moduleId);
        if ($this->nextStage === 'lesson' && is_array($saved) && (int) ($saved['revealed'] ?? 1) > 1) {
            $this->lessonResumeStep = (int) $saved['revealed'];
        }

        $this->lessonSteps = count(Lesson::where('module_id', $moduleId)->where('is_published', true)->value('blocks') ?? []);
    }

    /**
     * A check taken before the check marker existed still shows as done: she was served its questions.
     * Only exposures from before the marker count — a check served since and left part-way is not done (LL-41).
     */
    private function tookCheckBefore(int $studentId, int $moduleId): bool
    {
        return StudentQuestionExposure::where('student_id', $studentId)
            ->where('context', 'check')
            ->where('created_at', '<', self::CHECK_MARKER_SINCE)
            ->whereIn('content_hash', PracticeQuestion::where('module_id', $moduleId)->pluck('content_hash'))
            ->exists();
    }

    /** Serve the check — the D1/D3/D5 test-out, or the 3×D5 maintenance re-check. */
    public function beginCheck(): void
    {
        $service = app(CompetencyCheck::class);
        $served = $this->isMaintenance
            ? $service->serveMaintenance(auth()->id(), $this->moduleId)
            : $service->serve(auth()->id(), $this->moduleId);

        $this->checkQuestions = $served->map(fn (PracticeQuestion $q): array => [
            'id' => $q->id,
            'prompt' => QuestionStem::readable((string) $q->prompt),
            'options' => $q->options,
            // Shown shuffled; the view sends back the ORIGINAL index, so grading is unchanged.
            'order' => OptionShuffler::displayOrder(count($q->options ?? []), auth()->id().':check:'.$q->id),
        ])->all();

        $this->checkIndex = 0;
        $this->checkAnswers = [];
        $this->phase = 'check';
        $this->saveCheckProgress();
    }

    /** LL-41: pick a half-finished quick check back up on the question she reached. */
    public function resumeCheck(): void
    {
        $partial = Cache::get($this->checkKey());
        if (! is_array($partial) || empty($partial['questions'])) {
            $this->beginCheck();

            return;
        }

        $byId = PracticeQuestion::whereIn('id', $partial['questions'])->get()->keyBy('id');
        $this->checkQuestions = collect($partial['questions'])
            ->filter(fn ($id): bool => $byId->has($id))
            ->map(fn ($id): array => [
                'id' => $byId[$id]->id,
                'prompt' => QuestionStem::readable((string) $byId[$id]->prompt),
                'options' => $byId[$id]->options,
                'order' => OptionShuffler::displayOrder(count($byId[$id]->options ?? []), auth()->id().':check:'.$id),
            ])->values()->all();
        $this->checkAnswers = (array) ($partial['answers'] ?? []);
        $this->checkIndex = min((int) ($partial['index'] ?? 0), max(0, count($this->checkQuestions) - 1));
        $this->isMaintenance = false;
        $this->phase = 'check';
    }

    private function checkKey(): string
    {
        return 'check-progress:'.auth()->id().':'.$this->moduleId;
    }

    /** Remember a test-out in progress so leaving part-way can be finished later (LL-41). */
    private function saveCheckProgress(): void
    {
        // N10: a level with no check questions has no check to come back to ("1 of 0").
        if ($this->isMaintenance || $this->checkQuestions === []) {
            return;
        }

        Cache::put($this->checkKey(), [
            'questions' => array_column($this->checkQuestions, 'id'),
            'answers' => $this->checkAnswers,
            'index' => $this->checkIndex,
        ], now()->addDays(self::CHECK_RESUME_DAYS));
    }

    /** Record her answer to the current check question and advance, or grade at the end. */
    public function answerCheck(int $chosenIndex): void
    {
        if ($this->phase !== 'check' || ! isset($this->checkQuestions[$this->checkIndex])) {
            return;
        }

        $this->checkAnswers[$this->checkQuestions[$this->checkIndex]['id']] = $chosenIndex;

        if ($this->checkIndex + 1 < count($this->checkQuestions)) {
            $this->checkIndex++;
            $this->saveCheckProgress();

            return;
        }

        $this->finishCheck();
    }

    /** Grade the whole check against the real questions and land on the outcome. */
    private function finishCheck(): void
    {
        $served = PracticeQuestion::whereIn('id', array_column($this->checkQuestions, 'id'))->get();
        $service = app(CompetencyCheck::class);

        $this->checkCorrect = $served->filter(
            fn (PracticeQuestion $q): bool => ($this->checkAnswers[$q->id] ?? null) === $q->correct_index
        )->count();
        $byId = $served->keyBy('id');
        $this->checkResults = array_map(
            fn (array $q): bool => ($this->checkAnswers[$q['id']] ?? null) === $byId[$q['id']]?->correct_index,
            $this->checkQuestions,
        );
        $this->lessonSteps = count(Lesson::where('module_id', $this->moduleId)->where('is_published', true)->value('blocks') ?? []);

        if (! $this->isMaintenance) {
            app(LearningGate::class)->markCompleted((int) auth()->id(), $this->moduleId, ModuleStageCompletion::STAGE_CHECK);
            Cache::forget($this->checkKey());
        }

        $this->mastered = $this->isMaintenance
            ? $service->gradeMaintenance(auth()->id(), $this->moduleId, $served, $this->checkAnswers)
            : $service->grade(auth()->id(), $this->moduleId, $served, $this->checkAnswers);

        $this->phase = 'outcome';
    }

    public function render()
    {
        return view('livewire.module-entry', [
            // PB-20..23: the level's exam-grade check (real SEA questions).
            'examCheck' => app(ExamReadiness::class)->forModule((int) auth()->id(), $this->moduleId),
        ]);
    }
}

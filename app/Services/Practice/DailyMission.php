<?php

namespace App\Services\Practice;

use App\Models\DailyPlan;
use App\Models\ModuleStageCompletion;
use App\Models\PastPaperAttempt;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Motivation\TodaysOrders;
use App\Services\Pacing\PaceCalculator;
use App\Services\PastPapers\SeaAttemptService;
use App\Services\PastPapers\SeaReviewPicker;
use App\Support\PacingConfig;
use Illuminate\Support\Carbon;

/**
 * Learning loop v2, Phase 3 — today's mission (DM-01..05).
 *
 * One short mission a day that always ends: the re-check that is due (when one is), today's level,
 * and two exam-style questions mixed in from levels she has already learned. It is composed once
 * and kept on the day's plan, so its parts stay the same all day. The exam mix never touches her
 * climb: its answers are kept on the mission, not recorded as practice attempts.
 */
class DailyMission
{
    /** DM-04: how many exam-style questions the mix serves. */
    public const MIX_SIZE = 2;

    /** DM-03: answers on today's level that count as real work on it. */
    public const LEVEL_ANSWERS = 5;

    public function __construct(
        private readonly DailyPlanComposer $composer,
        private readonly TodaysOrders $orders,
    ) {}

    /**
     * Today's mission, its parts with their state and button, and whether it is complete.
     *
     * @return array{parts: list<array{key:string, label:string, detail:?string, done:bool, url:?string}>, complete:bool, levelId:?int, mix:list<int>, mixAnswers:array<string,bool>}
     */
    public function for(User $student, ?Carbon $on = null): array
    {
        $on ??= Carbon::today();
        $plan = $this->planFor($student, $on);
        $mission = $this->withoutRestingLevel($student, $plan, $on);
        $parts = $this->parts($student->id, $mission, $on);
        $levelId = $mission['level'] ?? null;

        return [
            'parts' => $parts,
            'complete' => self::allDone($parts),
            'levelId' => $levelId,
            'mix' => $mission['mix'] ?? [],
            'mixAnswers' => $mission['mix_answers'] ?? [],
        ];
    }

    /**
     * Audit v2 #4: whether a stored mission is finished — the one rule "Sail the map" ticks on once a
     * mission exists for the day. Read-only: it never composes or refreshes the plan.
     *
     * @param  array<string, mixed>  $mission
     */
    public function isComplete(int $studentId, array $mission, Carbon $on): bool
    {
        return self::allDone($this->parts($studentId, $mission, $on));
    }

    /**
     * Audit v2 #11: an empty mission (nothing due, no level, nothing learned to mix) is done, never stuck.
     *
     * @param  list<array{done:bool}>  $parts
     */
    private static function allDone(array $parts): bool
    {
        return collect($parts)->every(fn (array $part): bool => $part['done']);
    }

    /**
     * @param  array<string, mixed>  $mission
     * @return list<array{key:string, label:string, detail:?string, done:bool, url:?string}>
     */
    private function parts(int $studentId, array $mission, Carbon $on): array
    {
        $parts = [];

        if (($recheckId = $mission['recheck'] ?? null) !== null) {
            $parts[] = [
                'key' => 'recheck',
                'label' => 'Re-check',
                'detail' => SyllabusModule::find($recheckId)?->childTitle(),
                'done' => (bool) ($mission['recheck_taken'] ?? false),
                'url' => route('practice.enter', $recheckId),
            ];
        }

        if (($levelId = $mission['level'] ?? null) !== null) {
            $parts[] = [
                'key' => 'level',
                'label' => "Today's level",
                'detail' => SyllabusModule::find($levelId)?->childTitle(),
                'done' => $this->levelWorkedOn($studentId, $levelId, $on),
                'url' => route('practice.enter', $levelId),
            ];
        }

        $seaMix = $mission['sea_mix'] ?? [];
        if ($seaMix !== []) {
            $parts[] = [
                'key' => 'mix',
                'label' => 'Real SEA questions',
                'detail' => count($seaMix).' real SEA questions to keep your levels fresh',
                'done' => (bool) PastPaperAttempt::find($mission['sea_attempt'] ?? 0)?->isSubmitted(),
                'url' => route('student.mission.sea'),
            ];
        }

        $mix = $mission['mix'] ?? [];
        if ($mix !== []) {
            $parts[] = [
                'key' => 'mix',
                'label' => 'Exam mix',
                'detail' => count($mix).' exam-style questions from levels you know',
                'done' => count($mission['mix_answers'] ?? []) >= count($mix),
                'url' => null,
            ];
        }

        return $parts;
    }

    /**
     * Audit v2 #6: when today's level goes to rest mid-day (and she has done no other work on it),
     * the mission's level part moves to the next level she can work on. With nothing else open, the
     * rest itself counts as today's level work, so the mission still ends.
     *
     * @return array<string, mixed>
     */
    private function withoutRestingLevel(User $student, DailyPlan $plan, Carbon $on): array
    {
        $mission = $plan->mission;
        $levelId = $mission['level'] ?? null;
        if ($levelId === null || ! $on->isSameDay(Carbon::today())) {
            return $mission;
        }

        $progress = StudentProgress::where('student_id', $student->id)->where('module_id', $levelId)->first();
        if (! $progress?->isParked()) {
            return $mission;
        }

        $next = $this->orders->nextLesson($student, $on)['id'] ?? null;
        if ($next === null || $next === $levelId || $next === ($mission['recheck'] ?? null)) {
            return $mission;
        }

        $mission['rested_level'] = $levelId;
        $mission['level'] = $next;
        $plan->mission = $mission;
        $plan->save();

        return $mission;
    }

    /**
     * RQ-14: today's real-question attempt — started on first open and kept on the mission all day.
     */
    public function seaAttempt(User $student, ?Carbon $on = null): ?PastPaperAttempt
    {
        $plan = $this->planFor($student, $on ?? Carbon::today());
        $mission = $plan->mission;
        if (($mission['sea_mix'] ?? []) === []) {
            return null;
        }

        $attempt = PastPaperAttempt::query()->where('student_id', $student->id)->find($mission['sea_attempt'] ?? 0);
        if ($attempt === null) {
            $attempt = app(SeaAttemptService::class)->startMission($student, $mission['sea_mix']);
            $mission['sea_attempt'] = $attempt->id;
            $plan->mission = $mission;
            $plan->save();
        }

        return $attempt;
    }

    /** DM-02: she took the due re-check today, pass or miss. */
    public function recheckTaken(int $studentId, int $moduleId, ?Carbon $on = null): void
    {
        $plan = DailyPlan::where('student_id', $studentId)
            ->where('date', ($on ?? Carbon::today())->toDateString())
            ->first();

        if ($plan === null || ($plan->mission['recheck'] ?? null) !== $moduleId) {
            return;
        }

        $plan->mission = ['recheck_taken' => true] + $plan->mission;
        $plan->save();
    }

    /**
     * DM-04: one try at an exam-mix question. Kept on the mission, never on her climb.
     *
     * @return bool|null whether it was right; null when the question is not in today's mix or already answered
     */
    public function answerMix(User $student, int $questionId, int $chosenIndex, ?Carbon $on = null): ?bool
    {
        $plan = $this->planFor($student, $on ?? Carbon::today());
        $mission = $plan->mission;
        $answers = $mission['mix_answers'] ?? [];

        if (! in_array($questionId, $mission['mix'] ?? [], true) || array_key_exists((string) $questionId, $answers)) {
            return null;
        }

        $question = PracticeQuestion::find($questionId);
        $right = $question !== null && (int) $question->correct_index === $chosenIndex;
        if ($question?->content_hash) {
            // Audit v2 #5: an exam-mix question she has seen (and seen answered) is never served again —
            // not in practice, not in the no-help re-check.
            app(QuestionExposure::class)->record($student->id, $question->content_hash, 'mission');
        }
        $answers[(string) $questionId] = $right;
        $mission['mix_answers'] = $answers;
        $plan->mission = $mission;
        $plan->save();

        return $right;
    }

    /** The day's plan, with its mission composed on first open (DM-01: same parts all day). */
    private function planFor(User $student, Carbon $on): DailyPlan
    {
        $plan = $this->composer->forDay($student->id, $on);

        if ($plan->mission === null) {
            $plan->mission = $this->compose($student, $on);
            $plan->save();
        }

        return $plan;
    }

    /** @return array{recheck:?int, level:?int, mix:list<int>, mix_answers:array<string,bool>, sea_mix:list<int>, sea_attempt:?int} */
    private function compose(User $student, Carbon $on): array
    {
        // Audit v2 #9: a review that lapsed past its grace (mastered_review) is due too — it comes back
        // as the mission's re-check, not only as a carried weekly target.
        $recheck = StudentProgress::where('student_id', $student->id)
            ->whereIn('status', StudentProgress::CONQUERED_STATUSES)
            ->whereNotNull('mastered_at')
            ->get()
            ->filter(fn (StudentProgress $progress): bool => $progress->status === 'mastered_review' || ($progress->reviewDueAt()?->lte(now()) ?? false))
            ->sortBy(fn (StudentProgress $progress): int => $progress->reviewDueAt()?->getTimestamp() ?? 0)
            ->first()?->module_id;

        $level = $this->orders->nextLesson($student, $on)['id'] ?? null;
        // RQ-14: the exam mix is real SEA questions picked by the objective schedule; the bank mix is the fallback.
        $real = app(SeaReviewPicker::class)->pick($student->id, $this->mixSizeFor($student->id));

        return [
            'recheck' => $recheck,
            'level' => $level,
            'mix' => $real === [] ? $this->examMix($student->id, array_filter([$recheck, $level])) : [],
            'mix_answers' => [],
            'sea_mix' => $real,
            'sea_attempt' => null,
        ];
    }

    /**
     * DM-04: Medium or Tricky questions from levels she has learned or mastered, one per level
     * where possible, never from today's re-check or level.
     *
     * Audit v2 #5: never a question she has already seen anywhere in the loop, and never from a level
     * still waiting for its no-help re-check (Learned, not yet confirmed) — the mix must not show her
     * the re-check's questions, with their answers, days before it.
     *
     * @param  list<int>  $exclude
     * @return list<int>
     */
    private function examMix(int $studentId, array $exclude): array
    {
        $known = StudentProgress::where('student_id', $studentId)
            ->whereIn('status', ['mastered', 'mastered_review', 'inferred_mastered'])
            ->whereNotIn('module_id', $exclude)
            ->get()
            ->reject(fn (StudentProgress $progress): bool => $progress->isLearned())
            ->pluck('module_id');

        $seen = array_flip(app(QuestionExposure::class)->seenHashes($studentId));

        $byLevel = PracticeQuestion::whereIn('module_id', $known)
            ->where('is_active', true)
            ->where('difficulty', '>=', 3)
            ->get(['id', 'module_id', 'content_hash'])
            ->reject(fn (PracticeQuestion $question): bool => isset($seen[$question->content_hash]))
            ->shuffle()
            ->groupBy('module_id');

        $size = $this->mixSizeFor($studentId);
        $mix = $byLevel->map(fn ($questions) => $questions->first()->id)->shuffle()->take($size)->values();

        if ($mix->count() < $size) {
            $more = $byLevel->flatten(1)->pluck('id')->diff($mix)->take($size - $mix->count());
            $mix = $mix->concat($more);
        }

        return $mix->map(fn ($id): int => (int) $id)->values()->all();
    }

    /**
     * SS-07: in a sprint's final review weeks the mix leans toward exam practice — more exam-style
     * questions than the usual two. Every other child (and every other week) gets MIX_SIZE.
     */
    public function mixSizeFor(int $studentId): int
    {
        $student = User::find($studentId);

        // Decision 8 (2026-12-30): only a child on a sprint gets the bigger mix; everyone else keeps two.
        if ($student !== null
            && (bool) StudentJourney::where('student_id', $student->id)->first()?->isSprint()
            && app(PaceCalculator::class)->inExamWindow($student)) {
            return max(self::MIX_SIZE, app(PacingConfig::class)->int('exam_window_mix_size', 5));
        }

        return self::MIX_SIZE;
    }

    /** DM-03: a stage finished, five answers, learned today, or resting (with no other level to swap in, #6). */
    private function levelWorkedOn(int $studentId, int $moduleId, Carbon $on): bool
    {
        $day = $on->toDateString();

        if (ModuleStageCompletion::where('student_id', $studentId)->where('module_id', $moduleId)->whereDate('created_at', $day)->exists()) {
            return true;
        }

        $progress = StudentProgress::where('student_id', $studentId)->where('module_id', $moduleId)->first();
        if ($progress !== null && ($progress->isParked() || ($progress->status === 'mastered' && $progress->mastered_at?->isSameDay($on)))) {
            return true;
        }

        return PracticeAttempt::where('student_id', $studentId)->where('module_id', $moduleId)
            ->whereDate('created_at', $day)->count() >= self::LEVEL_ANSWERS;
    }
}

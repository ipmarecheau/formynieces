<?php

namespace App\Services\Practice;

use App\Models\DailyPlan;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Motivation\TodaysOrders;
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
        $mission = $plan->mission;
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
                'done' => $this->levelWorkedOn($student->id, $levelId, $on),
                'url' => route('practice.enter', $levelId),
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

        return [
            'parts' => $parts,
            'complete' => $parts !== [] && collect($parts)->every(fn (array $part): bool => $part['done']),
            'levelId' => $levelId,
            'mix' => $mix,
            'mixAnswers' => $mission['mix_answers'] ?? [],
        ];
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

    /** @return array{recheck:?int, level:?int, mix:list<int>, mix_answers:array<string,bool>} */
    private function compose(User $student, Carbon $on): array
    {
        $recheck = StudentProgress::where('student_id', $student->id)
            ->where('status', 'mastered')
            ->whereNotNull('mastered_at')
            ->get()
            ->filter(fn (StudentProgress $progress): bool => $progress->reviewDueAt()->lte(now()))
            ->sortBy(fn (StudentProgress $progress): int => $progress->reviewDueAt()->getTimestamp())
            ->first()?->module_id;

        $level = $this->orders->nextLesson($student, $on)['id'] ?? null;

        return [
            'recheck' => $recheck,
            'level' => $level,
            'mix' => $this->examMix($student->id, array_filter([$recheck, $level])),
            'mix_answers' => [],
        ];
    }

    /**
     * DM-04: Medium or Tricky questions from levels she has learned or mastered, one per level
     * where possible, never from today's re-check or level.
     *
     * @param  list<int>  $exclude
     * @return list<int>
     */
    private function examMix(int $studentId, array $exclude): array
    {
        $known = StudentProgress::where('student_id', $studentId)
            ->whereIn('status', ['mastered', 'mastered_review', 'inferred_mastered'])
            ->whereNotIn('module_id', $exclude)
            ->pluck('module_id');

        $byLevel = PracticeQuestion::whereIn('module_id', $known)
            ->where('is_active', true)
            ->where('difficulty', '>=', 3)
            ->get(['id', 'module_id'])
            ->shuffle()
            ->groupBy('module_id');

        $mix = $byLevel->map(fn ($questions) => $questions->first()->id)->shuffle()->take(self::MIX_SIZE)->values();

        if ($mix->count() < self::MIX_SIZE) {
            $more = $byLevel->flatten(1)->pluck('id')->diff($mix)->take(self::MIX_SIZE - $mix->count());
            $mix = $mix->concat($more);
        }

        return $mix->map(fn ($id): int => (int) $id)->values()->all();
    }

    /** DM-03: a stage finished, five answers, learned today, or resting. */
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

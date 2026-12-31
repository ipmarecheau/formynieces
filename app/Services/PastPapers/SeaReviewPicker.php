<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\ObjectiveReview;
use App\Models\PastPaperQuestion;
use App\Models\PastPaperQuestionVersion;
use Illuminate\Support\Carbon;

/**
 * RQ-13 — the one engine behind the mission's real questions and the weekly tide: "which real
 * questions should this child see now?"
 *
 *   ready questions (every objective covered, auto-marked only)
 *   → weighted by the due objectives they cover, most overdue first (greedy set cover)
 *   → never two in a row from the same level, and spread across levels (interleaving)
 *   → questions with versions she has not seen first.
 * With nothing due, the objectives coming due soonest lead.
 */
class SeaReviewPicker
{
    public function __construct(
        private ObjectiveSchedule $schedule,
        private SeaQuestionPool $pool,
    ) {}

    /**
     * @param  list<int>  $exclude  question ids not to serve
     * @return list<int> question ids, in the order to serve them
     */
    public function pick(int $studentId, int $count, array $exclude = []): array
    {
        $this->schedule->sync($studentId);
        $readiness = app(SeaReadiness::class);
        $objectivesOf = $readiness->questionObjectives();
        $modulesOf = $readiness->objectiveModules();

        $candidates = PastPaperQuestion::query()
            ->whereIn('id', $readiness->readyQuestionIds($studentId))
            ->whereNotIn('id', $exclude)
            ->where('answer_type', '!=', 'open_rubric')
            ->get(['id', 'syllabus_module_id'])
            ->keyBy('id');
        if ($candidates->isEmpty() || $count < 1) {
            return [];
        }

        [$dueWeight, $soonness] = $this->weights($studentId);
        $fresh = $this->questionsWithUnseenVersions($studentId, $candidates->keys()->all());

        $levelOf = fn (int $questionId): int => (int) ($modulesOf[$objectivesOf[$questionId][0] ?? 0][0] ?? $candidates[$questionId]->syllabus_module_id ?? 0);
        $jitter = $candidates->keys()->mapWithKeys(fn (int $id): array => [$id => mt_rand() / mt_getrandmax()])->all();

        $picked = [];
        $usedLevels = [];
        for ($n = 0; $n < $count && count($picked) < $candidates->count(); $n++) {
            $last = $picked === [] ? null : $levelOf(end($picked));
            $best = null;
            $bestScore = null;

            foreach ($candidates->keys() as $questionId) {
                if (in_array($questionId, $picked, true)) {
                    continue;
                }
                $level = $levelOf($questionId);
                $due = 0.0;
                $soon = 0.0;
                foreach ($objectivesOf[$questionId] ?? [] as $objectiveId) {
                    $due += $dueWeight[$objectiveId] ?? 0.0;
                    $soon = max($soon, $soonness[$objectiveId] ?? 0.0);
                }
                $score = $due * 10 + $soon + (isset($fresh[$questionId]) ? 0.5 : 0) + $jitter[$questionId] * 0.1
                    - (isset($usedLevels[$level]) ? 4 : 0)
                    - ($level === $last ? 1000 : 0);   // never two in a row from one level, unless nothing else is left

                if ($bestScore === null || $score > $bestScore) {
                    [$best, $bestScore] = [$questionId, $score];
                }
            }

            $picked[] = $best;
            $usedLevels[$levelOf($best)] = true;
            foreach ($objectivesOf[$best] ?? [] as $objectiveId) {
                $dueWeight[$objectiveId] = 0.0;   // covered: the next pick serves other due objectives
                $soonness[$objectiveId] = 0.0;
            }
        }

        return $picked;
    }

    /**
     * Due objectives weigh 1 + how overdue they are against their box's gap; the rest weigh by how soon they come due.
     *
     * @return array{0: array<int, float>, 1: array<int, float>}
     */
    private function weights(int $studentId): array
    {
        $due = [];
        $soon = [];
        $now = Carbon::now();

        foreach (ObjectiveReview::query()->where('student_id', $studentId)->get() as $row) {
            $id = (int) $row->sea_objective_id;
            if ($row->due_at->lte($now)) {
                $gap = ObjectiveSchedule::GAPS[$row->box] ?? 3;
                $due[$id] = 1 + $row->due_at->diffInHours($now) / 24 / $gap;
            } else {
                $soon[$id] = 1 / (1 + $now->diffInHours($row->due_at) / 24);
            }
        }

        return [$due, $soon];
    }

    /**
     * @param  list<int>  $questionIds
     * @return array<int, true>
     */
    private function questionsWithUnseenVersions(int $studentId, array $questionIds): array
    {
        $seen = $this->pool->seenVersionIds($studentId)->all();
        $total = PastPaperQuestionVersion::query()->whereIn('past_paper_question_id', $questionIds)
            ->selectRaw('past_paper_question_id, count(*) as n')->groupBy('past_paper_question_id')->pluck('n', 'past_paper_question_id');
        $seenCount = $seen === [] ? collect() : PastPaperQuestionVersion::query()->whereIn('id', $seen)
            ->selectRaw('past_paper_question_id, count(*) as n')->groupBy('past_paper_question_id')->pluck('n', 'past_paper_question_id');

        $fresh = [];
        foreach ($total as $questionId => $n) {
            if (($seenCount[$questionId] ?? 0) < $n) {
                $fresh[(int) $questionId] = true;
            }
        }

        return $fresh;
    }
}

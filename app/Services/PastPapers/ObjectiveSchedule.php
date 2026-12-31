<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\ObjectiveReview;
use App\Models\PastPaperAttemptItem;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * RQ-05..12 — each child's adaptive review schedule of MOE objectives, serviced by real SEA questions.
 * For a Mastered level whose objectives are on it, it REPLACES the flat 14-day review (Isaac, 2026-12-30).
 *
 * Leitner boxes with gaps of 3, 7, 21 and 45 days (expanding retrieval), adapted three ways:
 *  - a right answer slower than 90 s a mark keeps the objective in its box instead of moving it up;
 *  - remembering after a longer gap than planned earns at least that gap next time;
 *  - no gap is longer than 15% of the days left to SEA (Cepeda et al. 2008: 10–20% of the retention interval).
 * A wrong or blank answer sends EVERY objective the question tests back to box 1, due tomorrow; two misses
 * in a row send the Mastered levels that teach it back for a polish ("Mastered – Review", star kept).
 */
class ObjectiveSchedule
{
    /** RQ-07: days until next due, by box. */
    public const GAPS = [1 => 3, 2 => 7, 3 => 21, 4 => 45];

    public const TOP_BOX = 4;

    /** RQ-10: a gap is at most this share of the days left to SEA. */
    public const CAP_RATIO = 0.15;

    /** RQ-08: a missed objective comes back this many days later. */
    public const MISS_GAP_DAYS = 1;

    /** RQ-09: misses in a row that send a level back for a polish. */
    public const LAPSE_MISSES = 2;

    /** RQ-05: new objectives that may come due on the same day. */
    public const NEW_PER_DAY = 4;

    /** RQ-07: slower than this a mark, a right answer does not move the objective up a box. */
    public const SECONDS_PER_MARK = 90;

    /**
     * RQ-05/06: put every covered objective that has a ready question on her schedule, and mark the
     * conquered levels it now reviews. Returns how many objectives were added.
     */
    public function sync(int $studentId): int
    {
        $readiness = app(SeaReadiness::class);
        $covered = array_flip($readiness->coveredObjectiveIds($studentId));
        $questionObjectives = $readiness->questionObjectives();

        $reviewable = [];
        foreach ($readiness->readyQuestionIds($studentId) as $questionId) {
            foreach ($questionObjectives[$questionId] as $objectiveId) {
                if (isset($covered[$objectiveId])) {
                    $reviewable[$objectiveId] = true;
                }
            }
        }

        $existing = ObjectiveReview::query()->where('student_id', $studentId)->pluck('sea_objective_id')->flip();
        $new = array_values(array_filter(array_keys($reviewable), fn (int $id): bool => ! isset($existing[$id])));
        sort($new);

        $firstGap = $this->gapDays($studentId, 1);
        $now = now();
        foreach ($new as $i => $objectiveId) {
            ObjectiveReview::create([
                'student_id' => $studentId,
                'sea_objective_id' => $objectiveId,
                'box' => 1,
                'due_at' => $now->copy()->addDays($firstGap + intdiv($i, self::NEW_PER_DAY)),
            ]);
        }

        $this->markReviewedLevels($studentId, array_keys($reviewable), $readiness);

        return count($new);
    }

    /**
     * RQ-11: one marked real answer updates every objective it tests, once. Open (grown-up marked)
     * answers and objectives not on her schedule are left alone.
     */
    public function record(PastPaperAttemptItem $item, int $studentId): void
    {
        if ($item->scheduled_at !== null || $item->is_correct === null) {
            return;
        }

        $questionId = (int) $item->version->past_paper_question_id;
        $objectiveIds = app(SeaReadiness::class)->questionObjectives()[$questionId] ?? [];
        $rows = ObjectiveReview::query()->where('student_id', $studentId)->whereIn('sea_objective_id', $objectiveIds)->get();
        $onTime = $item->seconds_spent <= max(1, $item->max_marks) * self::SECONDS_PER_MARK;

        DB::transaction(function () use ($rows, $item, $studentId, $onTime): void {
            foreach ($rows as $row) {
                $item->is_correct ? $this->right($row, $studentId, $onTime) : $this->miss($row, $studentId);
            }
            $item->forceFill(['scheduled_at' => now()])->save();
        });
    }

    /** RQ-09: a passed polish restarts the level's objectives in box 1. */
    public function restartLevel(int $studentId, int $moduleId): void
    {
        $objectiveIds = collect(app(SeaReadiness::class)->objectiveModules())
            ->filter(fn (array $modules): bool => in_array($moduleId, $modules, true))
            ->keys();

        ObjectiveReview::query()->where('student_id', $studentId)->whereIn('sea_objective_id', $objectiveIds)
            ->update(['box' => 1, 'misses_in_row' => 0, 'due_at' => now()->addDays($this->gapDays($studentId, 1))]);
    }

    /** RQ-10: the longest gap allowed now, or null when there is no SEA date ahead. */
    public function capDays(int $studentId): ?int
    {
        $exam = StudentJourney::query()->where('student_id', $studentId)->value('exam_date');
        if ($exam === null) {
            return null;
        }
        $days = (int) Carbon::today()->diffInDays(Carbon::parse($exam)->startOfDay(), false);

        return $days > 0 ? max(1, (int) floor($days * self::CAP_RATIO)) : null;
    }

    public function gapDays(int $studentId, int $box, int $atLeast = 0): int
    {
        $gap = max(self::GAPS[max(1, min(self::TOP_BOX, $box))], min($atLeast, self::GAPS[self::TOP_BOX]));
        $cap = $this->capDays($studentId);

        return $cap === null ? $gap : min($gap, $cap);
    }

    /**
     * RQ-17: her review at a glance.
     *
     * @return array{due: int, scheduled: int, next_due_at: ?Carbon}
     */
    public function summary(int $studentId): array
    {
        $rows = ObjectiveReview::query()->where('student_id', $studentId);

        return [
            'due' => (clone $rows)->where('due_at', '<=', now())->count(),
            'scheduled' => (clone $rows)->count(),
            'next_due_at' => ($next = (clone $rows)->where('due_at', '>', now())->min('due_at')) ? Carbon::parse($next) : null,
        ];
    }

    /** RQ-07/12: right answers space a due objective out; early ones only refresh it. */
    private function right(ObjectiveReview $row, int $studentId, bool $onTime): void
    {
        if ($row->isDue()) {
            $box = $onTime ? min(self::TOP_BOX, $row->box + 1) : $row->box;
            $survived = $row->last_seen_at ? (int) $row->last_seen_at->diffInDays(now()) : 0;
            $row->box = $box;
            $row->due_at = now()->addDays($this->gapDays($studentId, $box, $onTime ? $survived : 0));
        }

        $row->fill([
            'last_seen_at' => now(),
            'last_correct' => true,
            'right_count' => $row->right_count + 1,
            'misses_in_row' => 0,
        ])->save();
    }

    /** RQ-08/09: every objective of a missed question goes back to box 1; two in a row lapse its levels. */
    private function miss(ObjectiveReview $row, int $studentId): void
    {
        $misses = $row->misses_in_row + 1;
        if ($misses >= self::LAPSE_MISSES) {
            $this->lapse($studentId, (int) $row->sea_objective_id);
            $misses = 0;
        }

        $row->fill([
            'box' => 1,
            'due_at' => now()->addDays(self::MISS_GAP_DAYS),
            'last_seen_at' => now(),
            'last_correct' => false,
            'miss_count' => $row->miss_count + 1,
            'misses_in_row' => $misses,
        ])->save();
    }

    /** RQ-09: send the Mastered levels this objective reviews back for a polish. They keep their star. */
    private function lapse(int $studentId, int $objectiveId): void
    {
        $modules = app(SeaReadiness::class)->objectiveModules()[$objectiveId] ?? [];

        StudentProgress::query()
            ->where('student_id', $studentId)
            ->whereIn('module_id', $modules)
            ->where('status', 'mastered')
            ->whereNotNull('confirmed_at')
            ->whereNotNull('objective_review_since')
            ->update(['status' => 'mastered_review']);
    }

    /**
     * @param  list<int>  $objectiveIds
     */
    private function markReviewedLevels(int $studentId, array $objectiveIds, SeaReadiness $readiness): void
    {
        $modules = [];
        foreach ($objectiveIds as $objectiveId) {
            foreach ($readiness->objectiveModules()[$objectiveId] ?? [] as $moduleId) {
                $modules[$moduleId] = true;
            }
        }
        if ($modules === []) {
            return;
        }

        StudentProgress::query()
            ->where('student_id', $studentId)
            ->whereIn('module_id', array_keys($modules))
            ->whereNull('objective_review_since')
            ->where(fn ($query) => $query->whereIn('status', StudentProgress::CONQUERED_STATUSES)->orWhereNotNull('topped_up_at'))
            ->update(['objective_review_since' => now()]);
    }
}

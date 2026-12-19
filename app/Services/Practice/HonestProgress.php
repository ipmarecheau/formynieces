<?php

namespace App\Services\Practice;

use App\Models\DailyPlan;
use App\Models\PracticeQuestion;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * Learning loop v2, Phase 5 — honest measurement (HM-01..03).
 *
 * The fair yardstick is the exam mix: exam-style Medium and Tricky practice questions from levels she has
 * already learned, one try, no help, mixed across topics (DM-04). Her first answers are her own
 * baseline; her latest are compared with it. Progress is reported against herself, never as a
 * predicted SEA score, and across all children we report the share who are NOT progressing.
 *
 * Audit v2 #8: 10 vs 10 yes/no answers is mostly chance (a standard error of ~21 points on the change).
 * So the windows are 30 answers, each window's accuracy is balanced across Medium and Tricky (like with
 * like, whatever the mix drew), a range is reported rather than one number, and a change only counts as
 * up or down when it is past about two standard errors (and never less than MEANINGFUL_POINTS).
 * These are practice-bank questions, not real SEA papers — the copy says "exam-style practice".
 */
class HonestProgress
{
    /** How many exam-mix answers make the baseline, and how many the recent window. */
    public const WINDOW = 30;

    /** The smallest change, in percentage points, that can ever count as up or down. */
    public const MEANINGFUL_POINTS = 10;

    /** A change must be past this many standard errors to count (≈95%). */
    public const STANDARD_ERRORS = 2;

    /**
     * HM-01: her exam-mix accuracy, first answers against latest. Trend is up, flat, down or not_enough.
     *
     * @return array{answers:int, baseline:?int, recent:?int, recent_low:?int, recent_high:?int, change:?int, threshold:?int, trend:string}
     */
    public function forStudent(User $student): array
    {
        $answers = $this->answers($student->id);
        $empty = ['answers' => $answers->count(), 'baseline' => null, 'recent' => null, 'recent_low' => null, 'recent_high' => null, 'change' => null, 'threshold' => null, 'trend' => 'not_enough'];

        if ($answers->count() < self::WINDOW * 2) {
            return $empty;
        }

        $first = $answers->take(self::WINDOW);
        $latest = $answers->take(-self::WINDOW);
        $baseline = $this->balancedRate($first);
        $recent = $this->balancedRate($latest);
        $change = $recent - $baseline;

        $seBaseline = sqrt(max($baseline * (1 - $baseline), 0.0025) / $first->count());
        $seRecent = sqrt(max($recent * (1 - $recent), 0.0025) / $latest->count());
        $threshold = max(self::MEANINGFUL_POINTS / 100, self::STANDARD_ERRORS * sqrt($seBaseline ** 2 + $seRecent ** 2));

        return [
            'answers' => $answers->count(),
            'baseline' => (int) round($baseline * 100),
            'recent' => (int) round($recent * 100),
            'recent_low' => (int) round(max(0, $recent - self::STANDARD_ERRORS * $seRecent) * 100),
            'recent_high' => (int) round(min(1, $recent + self::STANDARD_ERRORS * $seRecent) * 100),
            'change' => (int) round($change * 100),
            'threshold' => (int) round($threshold * 100),
            'trend' => $change >= $threshold ? 'up' : ($change <= -$threshold ? 'down' : 'flat'),
        ];
    }

    /**
     * HM-03: across children with enough answers to measure, how many are not progressing — and the
     * average change alongside it (audit gap: the share alone hides how big the moves are).
     *
     * @return array{students:int, measured:int, progressing:int, not_progressing:int, share_not_progressing:?int, average_change:?int}
     */
    public function cohort(): array
    {
        $students = User::real()->where('role', 'student')->get();
        $measured = $students->map(fn (User $student): array => $this->forStudent($student))
            ->reject(fn (array $row): bool => $row['trend'] === 'not_enough');
        $notProgressing = $measured->whereIn('trend', ['flat', 'down'])->count();

        return [
            'students' => $students->count(),
            'measured' => $measured->count(),
            'progressing' => $measured->count() - $notProgressing,
            'not_progressing' => $notProgressing,
            'share_not_progressing' => $measured->isEmpty() ? null : (int) round($notProgressing / $measured->count() * 100),
            'average_change' => $measured->isEmpty() ? null : (int) round($measured->avg('change')),
        ];
    }

    /** @return Collection<int, array{right:bool, difficulty:int}> every exam-mix answer, oldest first */
    private function answers(int $studentId): Collection
    {
        $rows = DailyPlan::where('student_id', $studentId)->whereNotNull('mission')->orderBy('date')->get()
            ->flatMap(fn (DailyPlan $plan): array => collect($plan->mission['mix_answers'] ?? [])
                ->map(fn ($right, $questionId): array => ['id' => (int) $questionId, 'right' => (bool) $right])
                ->values()
                ->all())
            ->values();

        $difficulty = PracticeQuestion::whereIn('id', $rows->pluck('id')->unique())->pluck('difficulty', 'id');

        return $rows->map(fn (array $row): array => ['right' => $row['right'], 'difficulty' => (int) ($difficulty[$row['id']] ?? 3)]);
    }

    /**
     * Accuracy with Medium and Tricky weighted equally, so a window that happened to draw more Tricky
     * questions isn't read as a fall (0..1).
     *
     * @param  Collection<int, array{right:bool, difficulty:int}>  $answers
     */
    private function balancedRate(Collection $answers): float
    {
        $rates = $answers->groupBy('difficulty')
            ->map(fn (Collection $group): float => $group->where('right', true)->count() / $group->count());

        return $rates->isEmpty() ? 0.0 : (float) $rates->avg();
    }
}

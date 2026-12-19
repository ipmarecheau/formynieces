<?php

namespace App\Services\Practice;

use App\Models\DailyPlan;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * Learning loop v2, Phase 5 — honest measurement (HM-01..03).
 *
 * The fair yardstick is the exam mix: SEA-style Medium and Tricky questions from levels she has
 * already learned, one try, no help, mixed across topics (DM-04). Her first answers are her own
 * baseline; her latest are compared with it. Progress is reported against herself, never as a
 * predicted SEA score, and across all children we report the share who are NOT progressing.
 */
class HonestProgress
{
    /** How many exam-mix answers make the baseline, and how many the recent window. */
    public const WINDOW = 10;

    /** A change of at least this many percentage points counts as up or down. */
    public const MEANINGFUL_POINTS = 10;

    /**
     * HM-01: her exam-mix accuracy, first answers against latest. Trend is up, flat, down or not_enough.
     *
     * @return array{answers:int, baseline:?int, recent:?int, trend:string}
     */
    public function forStudent(User $student): array
    {
        $answers = $this->answers($student->id);

        if ($answers->count() < self::WINDOW * 2) {
            return ['answers' => $answers->count(), 'baseline' => null, 'recent' => null, 'trend' => 'not_enough'];
        }

        $baseline = $this->percent($answers->take(self::WINDOW));
        $recent = $this->percent($answers->take(-self::WINDOW));
        $change = $recent - $baseline;

        return [
            'answers' => $answers->count(),
            'baseline' => $baseline,
            'recent' => $recent,
            'trend' => $change >= self::MEANINGFUL_POINTS ? 'up' : ($change <= -self::MEANINGFUL_POINTS ? 'down' : 'flat'),
        ];
    }

    /**
     * HM-03: across children with enough answers to measure, how many are not progressing.
     *
     * @return array{students:int, measured:int, progressing:int, not_progressing:int, share_not_progressing:?int}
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
        ];
    }

    /** @return Collection<int, bool> every exam-mix answer, oldest first */
    private function answers(int $studentId): Collection
    {
        return DailyPlan::where('student_id', $studentId)->whereNotNull('mission')->orderBy('date')->get()
            ->flatMap(fn (DailyPlan $plan): array => array_values($plan->mission['mix_answers'] ?? []))
            ->map(fn ($right): bool => (bool) $right)
            ->values();
    }

    /** @param  Collection<int, bool>  $answers */
    private function percent(Collection $answers): int
    {
        return (int) round($answers->filter()->count() / max(1, $answers->count()) * 100);
    }
}

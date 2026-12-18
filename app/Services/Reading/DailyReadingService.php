<?php

namespace App\Services\Reading;

use App\Models\DailyReadingAssignment;
use App\Models\ReadingPassage;
use App\Models\User;
use App\Services\Motivation\StreakService;
use Illuminate\Support\Carbon;

/**
 * DailyReadingService — serves the daily passage, scores comprehension, tracks
 * reading pace, adapts the reading level, and celebrates progress (DR).
 *
 * Comprehension is scored and kept (DR-07), tracked toward a 95% goal and a
 * healthy pace (DR-08). Progress is celebrated, never a gate (DR-09); the numbers are
 * an honest-layer signal and never a gate or a grade shown to the child.
 */
class DailyReadingService
{
    public const DEFAULT_LEVEL = 5;

    public const COMPREHENSION_GOAL = 95;

    public const MIN_LEVEL = 1;

    public const MAX_LEVEL = 10;

    private const STRUGGLE_THRESHOLD = 70;

    public function __construct(
        private StreakService $streaks,
        private ComprehensionScorer $scorer,
    ) {}

    public function readingLevel(User $student): int
    {
        return $student->reading_level ?? self::DEFAULT_LEVEL;
    }

    /**
     * Her reading level clamped to the nearest level the passage pool actually has (week-sim
     * audit W2): the pool only spans some levels (3–7 today), so a level that drifted below or
     * above it would otherwise serve nothing at all. Ties go to the easier level.
     */
    public function effectiveLevel(User $student): int
    {
        $level = $this->readingLevel($student);
        $available = $this->availableLevels();

        if ($available === [] || in_array($level, $available, true)) {
            return $level;
        }

        usort($available, fn (int $a, int $b): int => [abs($a - $level), $a] <=> [abs($b - $level), $b]);

        return $available[0];
    }

    /**
     * Whether there is a Morning Tide reading for her on this day: today's assignment already
     * exists, or at least one active passage she has not read yet (week-sim audit W2). When this
     * is false the Morning Tide duty is stood down for the day instead of listed as undoable.
     */
    public function hasReadingFor(User $student, ?Carbon $on = null): bool
    {
        $on ??= Carbon::today();

        if (DailyReadingAssignment::where('student_id', $student->id)->where('date', $on->toDateString())->exists()) {
            return true;
        }

        return ReadingPassage::where('is_active', true)
            ->whereNotIn('id', DailyReadingAssignment::where('student_id', $student->id)->select('passage_id'))
            ->exists();
    }

    /**
     * The reading levels that have at least one active passage, lowest first.
     *
     * @return list<int>
     */
    private function availableLevels(): array
    {
        return ReadingPassage::where('is_active', true)
            ->distinct()->orderBy('reading_level')
            ->pluck('reading_level')
            ->map(fn ($level): int => (int) $level)
            ->all();
    }

    /**
     * Serve today's assignment: one unseen passage at (or near) her level, one per
     * day (DR-01). Her level is clamped to the pool, and when nothing is left at it she
     * gets the nearest unseen passage at any level. Returns null only when she has read
     * every active passage.
     */
    public function serve(User $student, ?Carbon $on = null): ?DailyReadingAssignment
    {
        $on ??= Carbon::today();

        $existing = DailyReadingAssignment::where('student_id', $student->id)
            ->where('date', $on->toDateString())->first();
        if ($existing !== null) {
            return $existing;
        }

        $seen = DailyReadingAssignment::where('student_id', $student->id)->pluck('passage_id');
        $level = $this->effectiveLevel($student);

        // Knowledge-building passages (news, history, geography, arts, science) come first;
        // the original story pool is the fallback once she has read them all (child-day audit).
        $passage = ReadingPassage::where('is_active', true)
            ->whereNotIn('id', $seen)
            ->where('reading_level', $level)
            ->orderByRaw('subject IS NULL')
            ->inRandomOrder()->first()
            ?? ReadingPassage::where('is_active', true)
                ->whereNotIn('id', $seen)
                ->orderByRaw('ABS(reading_level - ?)', [$level])
                ->orderBy('reading_level')
                ->orderByRaw('subject IS NULL')
                ->first();

        if ($passage === null) {
            return null;
        }

        return DailyReadingAssignment::create([
            'student_id' => $student->id,
            'passage_id' => $passage->id,
            'date' => $on->toDateString(),
            'answers' => [],
            'started_at' => now(),
        ]);
    }

    /**
     * Grade the comprehension answers, keep the score, compute reading pace, and
     * mark the day complete (DR-07). MC questions are graded; written responses are
     * writing practice, never scored (DR-03). Advances the reading streak (DR-09).
     *
     * @param  array<int,int>  $answers  question index => chosen option index
     */
    public function score(DailyReadingAssignment $assignment, array $answers, ?Carbon $finishedAt = null): DailyReadingAssignment
    {
        $finishedAt ??= now();

        // LLM-first appraisal (weighs the written answer), MC baseline on fallback.
        $appraisal = $this->scorer->score(
            $assignment->passage,
            $assignment->passage->questions ?? [],
            $answers,
            $assignment->student_id,
        );
        $scorePct = $appraisal['score'];

        $wpm = null;
        if ($assignment->started_at !== null) {
            $minutes = max($assignment->started_at->diffInSeconds($finishedAt) / 60, 0.1);
            $wpm = (int) round($assignment->passage->word_count / $minutes);
        }

        $assignment->update([
            'answers' => $answers,
            'comprehension_score' => $scorePct,
            'comprehension_feedback' => $appraisal['feedback'],
            'words_per_minute' => $wpm,
            'completed_at' => $finishedAt,
        ]);

        $this->streaks->recordActivity($assignment->student_id, 'reading', Carbon::parse($assignment->date));

        $this->adaptLevel($assignment->student);

        return $assignment->fresh();
    }

    /**
     * Her running comprehension average across scored assignments (DR-08), tracked
     * toward the 95% goal. Null when she has no scored reading yet.
     */
    public function comprehensionAverage(User $student): ?int
    {
        $avg = DailyReadingAssignment::where('student_id', $student->id)
            ->whereNotNull('comprehension_score')->avg('comprehension_score');

        return $avg === null ? null : (int) round($avg);
    }

    /**
     * Nudge the reading level up after three straight strong sessions, ease it back
     * after three weak ones (DR-04).
     *
     * Week-sim audit W2: only readings at her current level count, so a level moves at most one
     * step per three readings (not every day while the same weak window lingers), and it never
     * leaves the range of levels the passage pool actually has.
     */
    public function adaptLevel(User $student): void
    {
        $level = $this->effectiveLevel($student);

        $recent = DailyReadingAssignment::query()
            ->join('reading_passages', 'reading_passages.id', '=', 'daily_reading_assignments.passage_id')
            ->where('daily_reading_assignments.student_id', $student->id)
            ->whereNotNull('daily_reading_assignments.comprehension_score')
            ->orderByDesc('daily_reading_assignments.date')
            ->take(3)
            ->get(['daily_reading_assignments.comprehension_score', 'reading_passages.reading_level']);

        if ($recent->count() < 3 || $recent->contains(fn ($row): bool => (int) $row->reading_level !== $level)) {
            return;
        }

        $available = $this->availableLevels();
        $lowest = max(self::MIN_LEVEL, $available[0] ?? self::MIN_LEVEL);
        $highest = min(self::MAX_LEVEL, $available !== [] ? $available[array_key_last($available)] : self::MAX_LEVEL);
        $scores = $recent->pluck('comprehension_score');

        if ($scores->min() >= self::COMPREHENSION_GOAL && $level < $highest) {
            $student->reading_level = $level + 1;
            $student->save();
        } elseif ($scores->max() < self::STRUGGLE_THRESHOLD && $level > $lowest) {
            $student->reading_level = $level - 1;
            $student->save();
        }
    }
}

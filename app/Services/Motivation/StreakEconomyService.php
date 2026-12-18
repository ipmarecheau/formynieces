<?php

namespace App\Services\Motivation;

use App\Models\DailyPlan;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\User;
use App\Services\Push\Notifications\MilestoneNotifier;
use Illuminate\Support\Carbon;
use InvalidArgumentException;

/**
 * StreakEconomyService — streak-keeping above the raw StreakService.
 *
 * Owns the master Voyage streak that sits over the per-thread sub-streaks, the
 * "on pace" reading, and the honest milestone celebration. There is no reward
 * economy: a missed day simply, kindly, restarts the master streak — there are no
 * protective perks, shields, banking or Locker.
 */
class StreakEconomyService
{
    /** The master streak type: the whole day's minimum completed (CO-07/SE-01). */
    public const MASTER_STREAK = 'voyage';

    /** The per-thread sub-streaks that feed the master (SE-02). */
    public const SUB_STREAKS = ['reading', 'vocabulary', 'writing', 'map'];

    /** Master-streak lengths that earn a celebration when reached (CE-04). */
    public const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];

    public function __construct(
        private StreakService $streaks,
        private DailyPlanComposer $planComposer,
    ) {}

    /**
     * Complete the day when the full minimum is met, extending the master Voyage
     * streak (CO-07/SE-01). No-op (returns false) when the minimum is not yet met.
     *
     * Week-sim audit W2/W3: the minimum is the jobs she can actually do today. Before it is
     * judged, the plan's live duties are refreshed — the map ticks from today's work and a
     * Morning Tide with nothing left to read is stood down (as writing is with no prompt,
     * WR-08) — so a job that cannot be done never makes the streak impossible.
     */
    public function completeDailyMinimumIfMet(int $studentId, ?Carbon $on = null): bool
    {
        $on ??= Carbon::today();
        $plan = $this->planComposer->refreshLiveDuties($this->planFor($studentId, $on), $on);

        if (! $plan->isMinimumMet()) {
            return false;
        }

        if ($plan->completed_at === null) {
            $plan->completed_at = $on;
            $plan->save();

            // PN-05: the child finished the whole day's quota — celebrate it with the parent.
            if ($student = User::find($studentId)) {
                app(MilestoneNotifier::class)
                    ->reached($student, "A full day's voyage complete! ⚓", 'finished every mission today.');
            }
        }

        $this->bridgeWeekend($studentId, $on);
        $this->streaks->recordActivity($studentId, self::MASTER_STREAK, $on);

        return true;
    }

    /**
     * Week-sim audit W3: finishing map work can be the LAST job of the day (the Morning Tide and
     * the Writer's Log already re-check the day when they finish), so map progress re-checks it
     * too: a finished stage, a mastered level, or the day's practice set of answers.
     */
    public static function listen(): void
    {
        $check = function (int $studentId): void {
            $today = Carbon::today();

            // Only a day with orders can be completed — no plan yet means Orders never opened today.
            if (! DailyPlan::where('student_id', $studentId)->whereDate('date', $today)->exists()) {
                return;
            }

            $alreadyCounted = StudentStreak::query()
                ->where('student_id', $studentId)
                ->where('type', self::MASTER_STREAK)
                ->whereDate('last_activity_date', $today)
                ->exists();

            if (! $alreadyCounted) {
                app(self::class)->completeDailyMinimumIfMet($studentId, $today);
            }
        };

        ModuleStageCompletion::created(fn (ModuleStageCompletion $completion) => $check((int) $completion->student_id));

        StudentProgress::saved(function (StudentProgress $progress) use ($check): void {
            if ($progress->status === 'mastered' && $progress->mastered_at !== null && ($progress->wasRecentlyCreated || $progress->wasChanged('status'))) {
                $check((int) $progress->student_id);
            }
        });

        PracticeAttempt::created(function (PracticeAttempt $attempt) use ($check): void {
            $today = PracticeAttempt::query()
                ->where('student_id', $attempt->student_id)
                ->whereDate('created_at', Carbon::today())
                ->count();

            if ($today === DailyPlanComposer::PRACTICE_SET) {
                $check((int) $attempt->student_id);
            }
        });
    }

    /**
     * Weekends are rest days with no orders, so "your streak sails on" across them: when the
     * only days since her last full day are Saturdays and Sundays, the master streak carries
     * on instead of restarting (journey audit).
     */
    private function bridgeWeekend(int $studentId, Carbon $on): void
    {
        $master = StudentStreak::query()
            ->where('student_id', $studentId)
            ->where('type', self::MASTER_STREAK)
            ->first();

        $last = $master?->last_activity_date;
        if ($last === null || ! $last->copy()->addDay()->lt($on->copy()->startOfDay())) {
            return;
        }

        for ($day = $last->copy()->addDay(); $day->lt($on->copy()->startOfDay()); $day->addDay()) {
            if (! $day->isWeekend()) {
                return;
            }
        }

        $master->last_activity_date = $on->copy()->subDay();
        $master->save();
    }

    /**
     * Complete one thread of the daily minimum (SE-02). The thread's own
     * sub-streak advances; the master Voyage streak only reflects completing the
     * whole minimum, not any single thread.
     */
    public function completeThread(int $studentId, string $thread, ?Carbon $on = null): StudentStreak
    {
        if (! in_array($thread, self::SUB_STREAKS, true)) {
            throw new InvalidArgumentException("Unknown daily thread: {$thread}");
        }

        $on ??= Carbon::today();

        $subStreak = $this->streaks->recordActivity($studentId, $thread, $on);

        // The master only grows once the whole minimum is met — never off one thread.
        $this->completeDailyMinimumIfMet($studentId, $on);

        return $subStreak;
    }

    /**
     * Whether the student is on pace this day — every module in this week's target
     * mastered (SE-04). Delegates to the same guardian-layer truth the daily plan
     * reads; the child only ever meets it as kind flexibility, never a deficit.
     */
    public function isOnPace(int $studentId, ?Carbon $on = null): bool
    {
        return $this->planComposer->isOnPace($studentId, $on ?? Carbon::today());
    }

    /**
     * Register a missed day: the master streak restarts kindly from zero (SE-12).
     * No protection or rescue — a missed day honestly breaks the streak.
     */
    public function registerMiss(int $studentId, ?Carbon $on = null): string
    {
        $on ??= Carbon::today();

        $master = StudentStreak::query()
            ->where('student_id', $studentId)
            ->where('type', self::MASTER_STREAK)
            ->first();

        if ($master !== null && $master->count > 0) {
            $master->count = 0;
            $master->save();
        }

        return 'reset';
    }

    /**
     * CE-04 — the master-streak milestone to celebrate once when she opens her
     * Voyage, or null if none is pending. Claims it (records celebrated_count) so
     * the same milestone never celebrates twice. The highest not-yet-celebrated
     * milestone at or below her current streak wins. Purely a celebration — it
     * grants nothing.
     */
    public function claimStreakMilestone(int $studentId): ?int
    {
        $streak = StudentStreak::query()
            ->where('student_id', $studentId)
            ->where('type', self::MASTER_STREAK)
            ->first();

        if ($streak === null) {
            return null;
        }

        $milestone = collect(self::STREAK_MILESTONES)
            ->filter(fn (int $m): bool => $m <= $streak->count && $m > ($streak->celebrated_count ?? 0))
            ->max();

        if ($milestone === null) {
            return null;
        }

        $streak->celebrated_count = $milestone;
        $streak->save();

        return $milestone;
    }

    private function planFor(int $studentId, Carbon $on): DailyPlan
    {
        return DailyPlan::firstOrCreate(
            ['student_id' => $studentId, 'date' => $on->toDateString()],
            ['is_writing_day' => false, 'duties' => []],
        );
    }
}

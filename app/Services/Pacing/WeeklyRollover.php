<?php

namespace App\Services\Pacing;

use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Notifications\PaceWarningNotification;
use App\Services\Classes\ClassPlan;
use App\Services\Classes\ClassTimetable;
use App\Services\Motivation\StreakService;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class WeeklyRollover
{
    private const REQUIRED_PACE = 3;   // Std-5 yardstick: modules/week, global

    private const LAG_TRIGGER = 4;   // weeks behind that trips a warning

    public function __construct(
        private readonly CapResolver $capResolver,
        private readonly PacingClock $pacingClock,
        private readonly StreakService $streaks,
    ) {}

    public function runFor(User $student, ?Carbon $now = null): Collection
    {
        // WT-04: a paused student gets no new targets, and her streaks are left
        // frozen (no pace-streak reset). Nothing rolls over until she resumes.
        if ($student->isPaused()) {
            return collect();
        }

        $now = $now ?? Carbon::today();
        $weekStart = $now->copy()->startOfWeek();

        // --- ML-06: advance or break the on-pace (weekly) streak --------------
        // Evaluate the just-completed week: if every target landed in it was
        // met, extend the pace streak by one; otherwise the streak resets to 0.
        // This is a gentle, student-facing celebration — never surfaced to the
        // guardian as a judgement metric.
        $priorWeekStart = $weekStart->copy()->subWeek();
        $priorTargets = WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', $priorWeekStart->toDateString())->get();
        $onPace = $priorTargets->isNotEmpty() && $priorTargets->every(fn ($t) => (bool) $t->is_completed);
        if ($onPace) {
            $this->streaks->recordWeeklyActivity($student->id, 'pace_weeks', $priorWeekStart);
        } else {
            $this->streaks->resetStreak($student->id, 'pace_weeks');
        }

        $baseCap = $this->capResolver->resolve($student);
        $ceiling = $this->capResolver->ceiling($student);

        $masteredModuleIds = StudentProgress::where('student_id', $student->id)
            ->where('status', 'mastered')
            ->pluck('module_id');

        // --- WT-03: honest re-pace (guardian layer only) ------------------
        // Pacing audit: the pace is worked out from every level she still has to do, before any
        // placement, so running the rollover twice in a week gives the same answer.
        $remaining = SyllabusModule::whereNotIn('id', $masteredModuleIds)->count();
        $effectiveCap = $this->rePace($student, $remaining, $masteredModuleIds->count(), $baseCap, $ceiling, $now);

        $group = app(ClassTimetable::class)->groupFor($student);
        $classPlan = app(ClassPlan::class);
        $followsPlan = $classPlan->hasPlan($group);

        // Pacing audit: a week set at an old, higher pace (or before the ceiling existed) is
        // trimmed back to today's pace; the trimmed levels go back in the queue for later weeks.
        if (! $followsPlan) {
            $this->trimOverfullWeeks($student, $weekStart, $effectiveCap);
        }

        $alreadyPlaced = WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', '>=', $weekStart->toDateString())
            ->pluck('module_id');

        $excludeIds = $masteredModuleIds->merge($alreadyPlaced)->unique();

        $carriedIds = WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', '<', $weekStart->toDateString())
            ->whereNotIn('module_id', $excludeIds)
            ->orderBy('week_start_date')
            ->orderBy('module_id')
            ->pluck('module_id')
            ->unique()
            ->values();

        $queue = $carriedIds->concat(
            SyllabusModule::whereNotIn('id', $excludeIds->merge($carriedIds))
                ->orderBy('pacing_week')
                ->orderBy('sequence_order')
                ->pluck('id')
        );

        // CP-02: a child whose class has a plan follows it — this week's plan topics, plus
        // unfinished work carried over (up to the cap); otherwise the syllabus order.
        if ($followsPlan) {
            $this->placeForPlan($student, $classPlan->moduleIdsForWeek($group, $weekStart), $carriedIds, $excludeIds, $weekStart, $effectiveCap);
        } else {
            $this->placeAcrossWeeks($student, $queue, $weekStart, $effectiveCap, $now);
        }

        return WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', $weekStart->toDateString())
            ->get();
    }

    /**
     * Compute the lag, and — if the student is significantly behind — flip the
     * journey to a warning, auto-raise the cap to fit the remaining work, and
     * notify the guardian. If the student is on pace and a stale warning exists,
     * clear it once the remainder fits within base cap again. Returns the
     * effective cap to place with. Never surfaces anything to the student.
     */
    private function rePace(
        User $student,
        int $remaining,
        int $masteredCount,
        int $baseCap,
        int $ceiling,
        Carbon $now,
    ): int {
        $journey = StudentJourney::where('student_id', $student->id)->first();

        if ($journey === null) {
            return $baseCap;
        }

        // Stamp when this student's pace/progress was last recalculated — the
        // guardian dashboard shows this as "Progress updated". Both save paths
        // below persist it.
        $journey->pace_recalculated_at = $now;

        $currentWeek = $this->pacingClock->currentPacingWeek($student, $now);
        $weeksLeft = $this->pacingClock->weeksLeft($student, $now);

        // Pacing audit: once the exam date has passed there is no deadline to squeeze against —
        // she goes back to her normal week, and the guardian-side pace flags are cleared.
        if ($weeksLeft === null) {
            $journey->cap_review_required = false;
            $journey->required_pace = null;
            $journey->pace_status = null;
            $journey->weeks_behind = null;
            $journey->save();

            return $baseCap;
        }

        $weeksToExam = $weeksLeft;

        $requiredPace = $this->requiredPace($student);
        $expectedMastered = ($currentWeek - 1) * $requiredPace;
        $deficit = max(0, $expectedMastered - $masteredCount);
        $weeksBehind = intdiv($deficit, $requiredPace);

        // --- AC-04: flag for admin cap review when feasible pace > cap ----
        $neededCap = (int) ceil($remaining / $weeksToExam);
        $journey->cap_review_required = $neededCap > $baseCap;
        $journey->required_pace = $neededCap > $baseCap ? $neededCap : null;

        if ($weeksBehind >= self::LAG_TRIGGER) {
            $effectiveCap = min($ceiling, max($baseCap, $neededCap));

            $journey->pace_status = 'warning';
            $journey->weeks_behind = $weeksBehind;
            $journey->save();

            if ($student->parent_id !== null) {
                $guardian = User::find($student->parent_id);
                $guardian?->notify(new PaceWarningNotification($student, $weeksBehind));
            }

            return $effectiveCap;
        }

        // On pace: unwind a stale warning once the remainder fits at base cap.
        if ($journey->pace_status === 'warning'
            && $remaining <= $weeksToExam * $baseCap) {
            $journey->pace_status = null;
            $journey->weeks_behind = null;
        }

        // AC-04: persist the cap-review flag whenever a journey exists, including
        // the on-pace path that previously skipped save() entirely.
        $journey->save();

        // RR-07: even when on pace, a late joiner's short runway can leave the
        // base cap unable to fit the remaining syllabus before the exam. Compress
        // the pace to the smallest cap that still places everything, so her
        // journey stays complete (no stop is dropped). No warning — she is not
        // behind, only working against a shorter calendar.
        //
        // Pacing audit: the pace rises with the time left, up to her standard's ceiling. Past the
        // ceiling the cap-review flag above tells the grown-ups; the child is never set more.
        return min($ceiling, max($baseCap, $neededCap));
    }

    /**
     * Pacing audit: delete the unfinished targets in this and later weeks that sit over the cap,
     * latest-placed first, so an over-full week shrinks back to the pace she is on now.
     */
    private function trimOverfullWeeks(User $student, Carbon $weekStart, int $cap): void
    {
        $weeks = WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', '>=', $weekStart->toDateString())
            ->selectRaw('week_start_date, count(*) as total')
            ->groupBy('week_start_date')
            ->having('total', '>', $cap)
            ->pluck('week_start_date')
            ->map(fn ($week): string => Carbon::parse($week)->toDateString());

        foreach ($weeks as $week) {
            $targets = WeeklyTarget::where('student_id', $student->id)
                ->where('week_start_date', $week)
                ->orderBy('id')
                ->get();

            $excess = $targets->count() - $cap;

            $targets->where('is_completed', false)
                ->sortByDesc('id')
                ->take($excess)
                ->each(fn (WeeklyTarget $target) => $target->delete());
        }
    }

    /**
     * Walk forward from $weekStart, placing each queued module into the earliest
     * week that has room under $cap. Rows already sitting in a week count against
     * its cap (no double-booking). Never schedules past the exam.
     */
    private function placeAcrossWeeks(
        User $student,
        Collection $queue,
        Carbon $weekStart,
        int $cap,
        Carbon $now,
    ): void {
        if ($cap < 1 || $queue->isEmpty()) {
            return;
        }

        // Pacing audit: with no deadline ahead, plan only as far as her normal pace needs.
        $weeksToExam = $this->pacingClock->weeksLeft($student, $now)
            ?? (int) ceil($queue->count() / $cap);

        $counts = [];

        foreach ($queue as $moduleId) {
            $placed = false;

            for ($offset = 0; $offset < $weeksToExam; $offset++) {
                $target = $weekStart->copy()->addWeeks($offset);
                $key = $target->toDateString();

                if (! array_key_exists($key, $counts)) {
                    $counts[$key] = WeeklyTarget::where('student_id', $student->id)
                        ->where('week_start_date', $key)
                        ->count();
                }

                if ($counts[$key] < $cap) {
                    WeeklyTarget::updateOrCreate(
                        [
                            'student_id' => $student->id,
                            'module_id' => $moduleId,
                            'week_start_date' => $key,
                        ],
                        ['is_completed' => false],
                    );
                    $counts[$key]++;
                    $placed = true;
                    break;
                }
            }

            if (! $placed) {
                break;
            }
        }
    }

    /**
     * CP-02: place this week's class-plan topics (always — the class teaches them this week)
     * and carried-over unfinished topics up to the cap.
     */
    private function placeForPlan(User $student, Collection $planIds, Collection $carriedIds, Collection $excludeIds, Carbon $weekStart, int $cap): void
    {
        $planIds = $planIds->reject(fn (int $id) => $excludeIds->contains($id))->values();
        $carried = $carriedIds->reject(fn (int $id) => $planIds->contains($id))->take($cap)->values();

        foreach ($carried->concat($planIds)->unique() as $moduleId) {
            WeeklyTarget::firstOrCreate([
                'student_id' => $student->id,
                'module_id' => $moduleId,
                'week_start_date' => $weekStart->toDateString(),
            ]);
        }
    }

    /**
     * WT-07: the pace yardstick for this child's class plan — the Std 5 accelerated class keeps
     * the Std-5 yardstick; the Std 3 & 4 class is measured against its 12-month plan.
     */
    private function requiredPace(User $student): int
    {
        $group = app(ClassTimetable::class)->groupFor($student);
        $pace = $group ? config("classes.groups.{$group}.required_pace") : null;

        return max(1, (int) ($pace ?? self::REQUIRED_PACE));
    }
}

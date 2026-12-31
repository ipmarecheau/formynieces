<?php

declare(strict_types=1);

namespace App\Services\Pacing;

use App\Models\StudentJourney;
use App\Models\StudentPause;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\GuidedTime;
use App\Support\PacingConfig;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

/**
 * PC-01..14 — the pace-tailored plan. Guardian/admin layer only: nothing here is ever shown to the
 * child, who simply gets the right number of levels a week.
 *
 *   plan weeks    = weeks to the exam; on a sprint, the sprint's weeks left (never past the exam)
 *   needed pace   = levels still to master (her sprint's, on a sprint) ÷ teaching weeks, where
 *                   teaching weeks = plan weeks − the final review/mock buffer
 *   actual pace   = levels conquered a week over the last `velocity_weeks` weeks, counting only
 *                   the days she was not paused
 *   weekly cap    = the needed pace rounded up, no lower than her floor (a class standard's
 *                   tailored_floor, else `min_weekly`), then never more than her study time fits
 *                   (time always wins, at least 1) and a sprint's max_weekly. In the review weeks
 *                   new levels drop (SS-07).
 *   gap flag      = with enough unpaused history, needed > gap_ratio × actual
 *
 * CapResolver feeds the weekly cap to WeeklyRollover; a per-child admin override still wins.
 * Registered scoped: a reading is worked out once per request for the same data.
 */
final class PaceCalculator
{
    /** @var array<string, array<string, mixed>> */
    private array $memo = [];

    public function __construct(
        private readonly PacingClock $clock,
        private readonly PacingConfig $settings,
    ) {}

    /**
     * The pace reading for one child, or null when she has no journey (or no dates) yet.
     *
     * @return array{
     *     mode: string, unmastered: int, weeks_left: int|null, plan_weeks: int|null, buffer_weeks: int,
     *     teaching_weeks: int|null, in_exam_window: bool, needed_pace: float, actual_pace: float,
     *     time_ceiling: int, floor: int, effective_cap: int|null, enough_history: bool, gap: bool,
     *     show_gap: bool, daily_minutes: int, exam_passed: bool
     * }|null
     */
    public function calculate(User $student, ?Carbon $now = null): ?array
    {
        $journey = StudentJourney::where('student_id', $student->id)->first();

        if ($journey === null || $journey->exam_date === null || $journey->journey_start === null) {
            return null;
        }

        $now = ($now ?? Carbon::today())->copy()->startOfDay();
        $key = $this->memoKey($student, $journey, $now);

        return $this->memo[$key] ??= $this->compute($student, $journey, $now);
    }

    /**
     * Work out the reading and keep it on her journey for the grown-ups (PC-04/PC-06). Called by the
     * weekly rollover before it places anything. A journey with no reading is cleared (L5).
     *
     * @return array<string, mixed>|null
     */
    public function refresh(User $student, ?Carbon $now = null): ?array
    {
        $pace = $this->calculate($student, $now);
        $live = $pace !== null && ! $pace['exam_passed'];
        // PC-11: the tailored cap and its gap flag are only kept while the tailored plan applies to
        // her (switch on, or a sprint); the needed/actual pace are kept for the admin either way.
        $tailored = $live && app(CapResolver::class)->usesTailoredPace($student, $now);

        StudentJourney::where('student_id', $student->id)->update([
            'needed_weekly_pace' => $live ? $pace['needed_pace'] : null,
            'actual_weekly_pace' => $live ? $pace['actual_pace'] : null,
            'tailored_weekly_cap' => $tailored ? $pace['effective_cap'] : null,
            // A-1: "flagged" = the grown-up is being asked right now (an answered, snoozed gap is not).
            'pace_gap_flagged' => $tailored && $pace['show_gap'],
        ]);

        $this->forget();

        return $pace;
    }

    /** Drop the per-request readings (after a write that changes them). */
    public function forget(): void
    {
        $this->memo = [];
    }

    /** SS-07: whether she is in the final review weeks of her plan. */
    public function inExamWindow(User $student, ?Carbon $now = null): bool
    {
        return (bool) ($this->calculate($student, $now)['in_exam_window'] ?? false);
    }

    /** PC-03: the planned daily minutes — one default everywhere, never past the guided-time cap. */
    public function dailyMinutes(StudentJourney $journey): int
    {
        $planned = $journey->daily_minutes ?? $this->settings->int('default_daily_minutes', 60);

        return max(1, min($planned, $this->guidedCapMinutes()));
    }

    /** The guided-time cap in whole minutes (AG-05: 2 hours by default). */
    public function guidedCapMinutes(): int
    {
        return max(1, intdiv(app(GuidedTime::class)->capSeconds(), 60));
    }

    /** PC-03: the most new levels a week this much daily study time fits (at least 1). */
    public function timeCeiling(int $dailyMinutes): int
    {
        $minutes = min($dailyMinutes, $this->guidedCapMinutes());
        $perLevel = max(1, $this->settings->int('minutes_per_level', 60));
        $days = max(1, $this->settings->int('study_days_per_week', 6));

        return max(1, intdiv($minutes * $days, $perLevel));
    }

    /**
     * PC-08/AP-03: set her planned daily minutes (grown-up, admin or teacher), clamped to 15 minutes
     * … the guided-time cap, and stamp who changed it.
     */
    public function setDailyMinutes(User $student, int $minutes, ?User $actor = null): StudentJourney
    {
        $journey = StudentJourney::where('student_id', $student->id)->firstOrFail();
        $journey->daily_minutes = max(15, min($minutes, $this->guidedCapMinutes()));
        $journey->plan_changed_by = $actor?->id;
        $journey->plan_changed_at = now();
        $journey->save();
        $this->forget();

        return $journey;
    }

    /**
     * PC-08: the grown-up's answer to the pace note. More time adds one step of daily minutes; every
     * answer puts the note away for gap_snooze_weeks, so it can't be tapped up to the cap (M2).
     */
    public function answerGap(User $student, string $choice, ?User $actor = null): ?StudentJourney
    {
        $journey = StudentJourney::where('student_id', $student->id)->first();

        if ($journey === null || ! in_array($choice, [StudentJourney::GAP_MORE_TIME, StudentJourney::GAP_NARROW_FOCUS, StudentJourney::GAP_ACCEPT_PARTIAL], true)) {
            return null;
        }

        if ($this->isSnoozed($journey, Carbon::today())) {
            return $journey;
        }

        if ($choice === StudentJourney::GAP_MORE_TIME) {
            $journey->daily_minutes = min($this->guidedCapMinutes(), $this->dailyMinutes($journey) + $this->settings->int('more_time_step_minutes', 15));
            $journey->plan_changed_by = $actor?->id;
            $journey->plan_changed_at = now();
        }

        $journey->pace_gap_choice = $choice;
        $journey->pace_gap_choice_at = now();
        $journey->save();
        $this->forget();

        // A-1: more study time lifts her stored weekly cap now, as the admin/teacher minutes do.
        $this->refresh($student);

        return $journey->fresh();
    }

    /**
     * @return array<string, mixed>
     */
    private function compute(User $student, StudentJourney $journey, Carbon $now): array
    {
        $mode = in_array($journey->plan_mode, StudentJourney::PLAN_MODES, true) ? $journey->plan_mode : StudentJourney::PLAN_STANDARD;
        $sprintIds = $journey->sprintModuleIds();
        $onSprint = $sprintIds !== null;

        $unmastered = $this->unmasteredCount($student, $sprintIds);
        $weeksLeft = $this->clock->weeksLeft($student, $now);
        $planWeeks = $weeksLeft;

        // SS-09 (decision 7): a sprint's cap is sized to the sprint's weeks left, not the exam's.
        if ($onSprint && $weeksLeft !== null) {
            $started = $journey->sprint_started_at?->copy()->startOfDay() ?? $now;
            $sprintWeeks = $this->settings->int("sprints.{$mode}.weeks", $weeksLeft);
            $planWeeks = min($weeksLeft, max(1, $sprintWeeks - intdiv((int) $started->diffInDays($now), 7)));
        }

        $buffer = $this->settings->int("buffer_weeks.{$mode}", 2);
        $teachingWeeks = $planWeeks === null ? null : $planWeeks - $buffer;
        $inExamWindow = $teachingWeeks !== null && $teachingWeeks < 1;

        $needed = match (true) {
            $planWeeks === null => 0.0,
            $inExamWindow => (float) $unmastered,
            default => round($unmastered / $teachingWeeks, 2),
        };

        [$actual, $enoughHistory] = $this->actualPace($student, $journey, $now);

        $dailyMinutes = $this->dailyMinutes($journey);
        $timeCeiling = $this->timeCeiling($dailyMinutes);
        $floor = $this->floorFor($student);
        $sprintMax = $onSprint ? $this->settings->get("sprints.{$mode}.max_weekly") : null;

        $effectiveCap = null;
        if ($planWeeks !== null) {
            $cap = $inExamWindow
                ? ($onSprint ? $this->settings->int('exam_window_weekly', 1) : $floor)
                : max($floor, (int) ceil($needed - 0.0001));
            $cap = min($cap, $timeCeiling);                       // time always wins (B2)
            if ($sprintMax !== null && (int) $sprintMax > 0) {
                $cap = min($cap, (int) $sprintMax);
            }
            $effectiveCap = max(1, $cap);
        }

        $gap = $enoughHistory && ! $inExamWindow && $planWeeks !== null && $unmastered > 0
            && $needed > $this->settings->float('gap_ratio', 1.3) * $actual;

        return [
            'mode' => $mode,
            'unmastered' => $unmastered,
            'weeks_left' => $weeksLeft,
            'plan_weeks' => $planWeeks,
            'buffer_weeks' => $buffer,
            'teaching_weeks' => $teachingWeeks,
            'in_exam_window' => $inExamWindow,
            'needed_pace' => $needed,
            'actual_pace' => $actual,
            'time_ceiling' => $timeCeiling,
            'floor' => $floor,
            'effective_cap' => $effectiveCap,
            'enough_history' => $enoughHistory,
            'gap' => $gap,
            'show_gap' => $gap && ! $this->isSnoozed($journey, $now),
            'daily_minutes' => $dailyMinutes,
            'exam_passed' => $weeksLeft === null,
        ];
    }

    /**
     * PC-02/M6: levels conquered a week over the window, over the days she was NOT paused. Enough
     * history = a full window of unpaused days since she started, and at least one unpaused week in
     * the window itself.
     *
     * @return array{0: float, 1: bool}
     */
    private function actualPace(User $student, StudentJourney $journey, Carbon $now): array
    {
        $windowDays = 7 * max(1, $this->settings->int('velocity_weeks', 3));
        $since = $now->copy()->subDays($windowDays);
        $pauses = StudentPause::where('student_id', $student->id)->get();

        $activeInWindow = $windowDays - $this->pausedDaysBetween($pauses, $since, $now);
        $start = $journey->journey_start->copy()->startOfDay();
        $activeSinceStart = (int) $start->diffInDays($now, false) - $this->pausedDaysBetween($pauses, $start, $now);

        if ($activeInWindow < 7) {
            return [0.0, false];
        }

        $conquered = StudentProgress::where('student_id', $student->id)
            ->whereIn('status', StudentProgress::CONQUERED_STATUSES)
            ->where('mastered_at', '>=', $since->toDateTimeString())
            ->count();

        return [round($conquered / ($activeInWindow / 7), 2), $activeSinceStart >= $windowDays];
    }

    /** @param  Collection<int, StudentPause>  $pauses */
    private function pausedDaysBetween(Collection $pauses, Carbon $from, Carbon $to): int
    {
        return (int) $pauses->sum(function (StudentPause $pause) use ($from, $to): int {
            $start = $pause->paused_at->copy()->startOfDay()->max($from);
            $end = ($pause->resumed_at ?? $to)->copy()->startOfDay()->min($to);

            return $end->gt($start) ? (int) $start->diffInDays($end) : 0;
        });
    }

    /** PC-03 / Isaac 2026-12-30: her class standard's tailored floor (accelerated = 4), else min_weekly. */
    private function floorFor(User $student): int
    {
        $group = app(ClassTimetable::class)->groupFor($student);
        $classFloor = $group !== null ? $this->settings->get("class_floor.{$group}") : null;

        return max(1, $classFloor !== null ? (int) $classFloor : $this->settings->int('min_weekly', 2));
    }

    private function isSnoozed(StudentJourney $journey, Carbon $now): bool
    {
        return $journey->pace_gap_choice !== null
            && $journey->pace_gap_choice_at !== null
            && $journey->pace_gap_choice_at->gt($now->copy()->subWeeks($this->settings->int('gap_snooze_weeks', 4)));
    }

    /** @param  array<int, int>|null  $scope  the sprint's modules, or null for the whole syllabus */
    private function unmasteredCount(User $student, ?array $scope): int
    {
        $conquered = StudentProgress::where('student_id', $student->id)
            ->whereIn('status', StudentProgress::CONQUERED_STATUSES)
            ->pluck('module_id');

        return SyllabusModule::query()
            ->when($scope !== null, fn ($query) => $query->whereIn('id', $scope))
            ->whereNotIn('id', $conquered)
            ->count();
    }

    /** L2: the same data on the same day gives the same reading, so it is worked out once. */
    private function memoKey(User $student, StudentJourney $journey, Carbon $now): string
    {
        $progress = StudentProgress::where('student_id', $student->id)->get(['module_id', 'status', 'mastered_at'])
            ->map(fn (StudentProgress $p): string => $p->module_id.$p->status.$p->mastered_at)->sort()->implode(',');
        $pauses = StudentPause::where('student_id', $student->id)->get(['paused_at', 'resumed_at'])
            ->map(fn (StudentPause $p): string => $p->paused_at.'-'.$p->resumed_at)->implode(',');

        return implode('|', [
            $student->id,
            $student->weekly_module_cap_override,
            $student->target_sea_year,
            $now->toDateString(),
            md5((string) json_encode($journey->getAttributes())),
            md5($progress), md5($pauses),
            md5((string) json_encode([array_map(fn (string $key): mixed => $this->settings->get($key), array_keys(PacingConfig::KEYS)), config('pacing'), $this->guidedCapMinutes()])),
            SyllabusModule::count(),
        ]);
    }
}

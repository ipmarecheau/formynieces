<?php

namespace App\Services\Pacing;

use App\Models\Setting;
use App\Models\StudentJourney;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Support\PacingConfig;
use Illuminate\Support\Carbon;

/**
 * The bounds of a child's weekly pace. resolve() is the floor (her normal week); ceiling() is the
 * most the rollover may ever set her in one week, however close the exam. Between the two,
 * WeeklyRollover picks the pace that fits the levels left into the weeks left.
 *
 * Precedence: admin per-child override → class standard's weekly_cap → pace-tailored cap
 * (PaceCalculator; only when the PC kill switch is on, or she is on a sprint) → admin global setting
 * → fallback 5.
 */
class CapResolver
{
    private const FALLBACK_CAP = 5;

    /** The most levels a week for a child with no class standard and no admin setting. */
    private const FALLBACK_MAX = 10;

    /** AP-02: set while pacing:cap-report compares the cap with the switch off and on. */
    private ?bool $forceTailoring = null;

    /**
     * AP-02: her weekly cap as it would be with the tailored-cap switch off (false) or on (true),
     * whatever the switch says now. Read-only.
     */
    public function resolveAs(User $student, bool $tailoring, ?Carbon $now = null): int
    {
        $this->forceTailoring = $tailoring;

        try {
            return $this->resolve($student, $now);
        } finally {
            $this->forceTailoring = null;
        }
    }

    public function resolve(User $student, ?Carbon $now = null): int
    {
        if (! is_null($student->weekly_module_cap_override)) {
            return (int) $student->weekly_module_cap_override;
        }

        // WT-07: the Std 3 & 4 class runs a gentler 12-month plan with its own weekly cap.
        $groupCap = $this->groupSetting($student, 'weekly_cap');

        if (! is_null($groupCap)) {
            return (int) $groupCap;
        }

        // PC-03/PC-04: a child with a journey gets the pace she needs before her exam, within her
        // study time — never above the admin's weekly maximum.
        $tailored = $this->tailoredCap($student, $now);

        if (! is_null($tailored)) {
            return $tailored;
        }

        $global = Setting::get('weekly_module_cap');

        if (! is_null($global)) {
            return (int) $global;
        }

        return self::FALLBACK_CAP;
    }

    /**
     * The most levels the rollover may set her in one week. A per-child override fixes her pace
     * outright; otherwise her standard's ceiling, then the admin setting, then the fallback.
     * Never below her floor. H3: on a tailored pace the WT-03 auto-raise still works, but only up to
     * what her study time fits.
     */
    public function ceiling(User $student, ?Carbon $now = null): int
    {
        $floor = $this->resolve($student, $now);

        if (! is_null($student->weekly_module_cap_override)) {
            return $floor;
        }

        $max = (int) ($this->groupSetting($student, 'weekly_max')
            ?? Setting::get('weekly_module_max')
            ?? self::FALLBACK_MAX);

        $pace = $this->tailoredReading($student, $now);

        if ($pace !== null) {
            // A sprint's review weeks hold its reduced pace (SS-07); otherwise the auto-raise may lift
            // her pace up to what her study time fits — never past a sprint's weekly maximum (SS-09).
            if ($pace['in_exam_window'] && $pace['mode'] !== StudentJourney::PLAN_STANDARD) {
                return $floor;
            }
            $sprintMax = $pace['mode'] === StudentJourney::PLAN_STANDARD ? null : app(PacingConfig::class)->get("sprints.{$pace['mode']}.max_weekly");
            $ceiling = min($max, (int) $pace['time_ceiling'], $sprintMax !== null && (int) $sprintMax > 0 ? (int) $sprintMax : PHP_INT_MAX);

            return max($floor, $ceiling);
        }

        return max($floor, $max);
    }

    /**
     * PC-03: the pace-tailored weekly cap, or null when it doesn't apply to her: an override, a class
     * weekly_cap, the kill switch off (unless she is on a sprint), or no deadline.
     */
    public function tailoredCap(User $student, ?Carbon $now = null): ?int
    {
        $pace = $this->tailoredReading($student, $now);

        if ($pace === null || $pace['effective_cap'] === null) {
            return null;
        }

        $max = (int) ($this->groupSetting($student, 'weekly_max') ?? Setting::get('weekly_module_max') ?? self::FALLBACK_MAX);

        return max(1, min((int) $pace['effective_cap'], $max));
    }

    /** Whether the tailored pace story applies to this child (guardian layer, PC-10). */
    public function usesTailoredPace(User $student, ?Carbon $now = null): bool
    {
        return $this->tailoredCap($student, $now) !== null;
    }

    /** @return array<string, mixed>|null */
    private function tailoredReading(User $student, ?Carbon $now): ?array
    {
        if (! is_null($student->weekly_module_cap_override) || ! is_null($this->groupSetting($student, 'weekly_cap'))) {
            return null;
        }

        $onSprint = (bool) StudentJourney::where('student_id', $student->id)->first()?->isSprint();

        if (! $onSprint && ! ($this->forceTailoring ?? app(PacingConfig::class)->bool('tailored_cap', false))) {
            return null;
        }

        $pace = app(PaceCalculator::class)->calculate($student, $now);

        return ($pace === null || $pace['effective_cap'] === null) ? null : $pace;
    }

    private function groupSetting(User $student, string $key): mixed
    {
        $group = app(ClassTimetable::class)->groupFor($student);

        return $group ? config("classes.groups.{$group}.{$key}") : null;
    }
}

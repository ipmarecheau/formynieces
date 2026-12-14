<?php

namespace App\Services\Pacing;

use App\Models\Setting;
use App\Models\User;
use App\Services\Classes\ClassTimetable;

/**
 * The bounds of a child's weekly pace. resolve() is the floor (her normal week); ceiling() is the
 * most the rollover may ever set her in one week, however close the exam. Between the two,
 * WeeklyRollover picks the pace that fits the levels left into the weeks left.
 */
class CapResolver
{
    private const FALLBACK_CAP = 5;

    /** The most levels a week for a child with no class standard and no admin setting. */
    private const FALLBACK_MAX = 10;

    public function resolve(User $student): int
    {
        if (! is_null($student->weekly_module_cap_override)) {
            return (int) $student->weekly_module_cap_override;
        }

        // WT-07: the Std 3 & 4 class runs a gentler 12-month plan with its own weekly cap.
        $groupCap = $this->groupSetting($student, 'weekly_cap');

        if (! is_null($groupCap)) {
            return (int) $groupCap;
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
     * Never below her floor.
     */
    public function ceiling(User $student): int
    {
        $floor = $this->resolve($student);

        if (! is_null($student->weekly_module_cap_override)) {
            return $floor;
        }

        $max = $this->groupSetting($student, 'weekly_max')
            ?? Setting::get('weekly_module_max')
            ?? self::FALLBACK_MAX;

        return max($floor, (int) $max);
    }

    private function groupSetting(User $student, string $key): mixed
    {
        $group = app(ClassTimetable::class)->groupFor($student);

        return $group ? config("classes.groups.{$group}.{$key}") : null;
    }
}

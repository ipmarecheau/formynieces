<?php

namespace App\Services\Pacing;

use App\Models\Setting;
use App\Models\User;
use App\Services\Classes\ClassTimetable;

class CapResolver
{
    private const FALLBACK_CAP = 5;

    public function resolve(User $student): int
    {
        if (! is_null($student->weekly_module_cap_override)) {
            return (int) $student->weekly_module_cap_override;
        }

        // WT-06: the Std 3 & 4 class runs a gentler 12-month plan with its own weekly cap.
        $group = app(ClassTimetable::class)->groupFor($student);
        $groupCap = $group ? config("classes.groups.{$group}.weekly_cap") : null;

        if (! is_null($groupCap)) {
            return (int) $groupCap;
        }

        $global = Setting::get('weekly_module_cap');

        if (! is_null($global)) {
            return (int) $global;
        }

        return self::FALLBACK_CAP;
    }
}

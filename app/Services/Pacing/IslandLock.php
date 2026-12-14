<?php

namespace App\Services\Pacing;

use App\Models\ClassMessage;
use App\Models\ClassPlanTopic;
use App\Models\HomeworkAssignment;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Classes\ClassTimetable;

/**
 * Journey audit — a level on a locked island stays shut when a child opens it by link, unless
 * she was sent there: this week's targets, her class's plan, her class's homework, or a message
 * from her teacher. The Voyage gates islands in order; class and homework follow the teacher.
 */
class IslandLock
{
    public function __construct(
        private readonly AdventureMapBuilder $map,
        private readonly ClassTimetable $timetable,
    ) {}

    /**
     * The kind message for a level she may not open yet, or null when it is open to her.
     */
    public function lockedMessageFor(User $student, int $moduleId): ?string
    {
        $islands = $this->map->buildVoyage($student);

        foreach ($islands as $index => $island) {
            if (! collect($island['levels'])->contains('id', $moduleId)) {
                continue;
            }

            if ($island['state'] !== 'locked' || $this->wasSentTo($student, $moduleId)) {
                return null;
            }

            return self::messageFor($island['name'], $islands[$index - 1]['name'] ?? null);
        }

        return null;
    }

    /** "Lantern Rock opens after you conquer Feather Isle." */
    public static function messageFor(string $island, ?string $previous): string
    {
        return $previous === null
            ? "{$island} isn't open yet — keep sailing! 🐢"
            : "{$island} opens after you conquer {$previous}. Keep sailing! 🐢";
    }

    private function wasSentTo(User $student, int $moduleId): bool
    {
        // Pacing audit: only weeks that have started count. The rollover plans targets weeks ahead,
        // and a level set for a future week has not been sent to her yet.
        if (WeeklyTarget::where('student_id', $student->id)
            ->where('module_id', $moduleId)
            ->where('week_start_date', '<=', now()->startOfWeek()->toDateString())
            ->exists()) {
            return true;
        }

        if (ClassMessage::where('student_id', $student->id)->where('syllabus_module_id', $moduleId)->exists()) {
            return true;
        }

        $group = $this->timetable->groupFor($student);

        return $group !== null && (
            ClassPlanTopic::where('class_group', $group)->where('syllabus_module_id', $moduleId)->exists()
            || HomeworkAssignment::where('class_group', $group)->where('syllabus_module_id', $moduleId)->exists()
        );
    }
}

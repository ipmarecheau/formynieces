<?php

namespace App\Services\Classes;

use App\Models\ClassSession;
use App\Services\Push\Notifications\ClassNotifier;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

/**
 * The minute-by-minute class clock (run every minute by `classes:tick`). For each class on a
 * class day it fires, exactly once each: the reminder 15 minutes before (CL-03), the
 * "hasn't joined yet" alert 10 minutes in (CL-04), and the after-class summary (CL-11).
 * A step whose moment has passed without firing (e.g. the server was down) is skipped, not
 * sent late — a reminder after class has started helps nobody.
 */
class ClassScheduler
{
    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly LiveClassroom $classroom,
        private readonly ClassNotifier $notifier,
    ) {}

    /** @return array<string, int> counts of what was sent, for the command's output */
    public function tick(?CarbonInterface $now = null): array
    {
        $now = CarbonImmutable::instance($now ?? now());
        $sent = ['reminders' => 0, 'absences' => 0, 'summaries' => 0];

        foreach ($this->timetable->groups() as $group) {
            $occurrence = $this->timetable->occurrenceOn($group, $now->setTimezone($this->timetable->timezone()));

            if ($occurrence === null) {
                continue;
            }

            $remindAt = $occurrence['starts_at']->subMinutes((int) config('classes.reminder_minutes_before', 15));
            $absentAt = $occurrence['starts_at']->addMinutes((int) config('classes.absent_after_minutes', 10));

            // Nothing to do before the reminder window opens.
            if ($now->lessThan($remindAt)) {
                continue;
            }

            $session = $this->timetable->sessionOn($group, $now);

            if ($session->reminder_sent_at === null) {
                if ($now->lessThan($session->starts_at)) {
                    $sent['reminders'] += $this->sendReminders($session);
                }
                $session->update(['reminder_sent_at' => now()]);
            }

            if ($session->absence_checked_at === null && $now->greaterThanOrEqualTo($absentAt)) {
                if ($now->lessThan($session->ends_at)) {
                    $sent['absences'] += $this->sendAbsences($session);
                }
                $session->update(['absence_checked_at' => now()]);
            }

            if ($session->summary_sent_at === null && $now->greaterThanOrEqualTo($session->ends_at)) {
                if ($now->lessThan($session->ends_at->copy()->addHours(3))) {
                    $counts = $this->classroom->sendSummaries($session);
                    $sent['summaries'] += $counts[0] + $counts[1];
                }
                $session->update(['summary_sent_at' => now()]);
            }
        }

        return $sent;
    }

    private function sendReminders(ClassSession $session): int
    {
        $startsAt = $this->timetable->localTime($session->starts_at);
        $students = $this->timetable->studentsIn($session->class_group)->with('guardian')->get();

        $students->each(fn ($student) => $this->notifier->reminder($student, $startsAt));

        return $students->count();
    }

    private function sendAbsences(ClassSession $session): int
    {
        $present = $session->attendances()->pluck('student_id');
        $absent = $this->timetable->studentsIn($session->class_group)->whereNotIn('id', $present)->with('guardian')->get();

        $absent->each(fn ($student) => $this->notifier->absent($student));

        return $absent->count();
    }
}

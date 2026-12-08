<?php

namespace App\Services\Push\Notifications;

use App\Models\HomeworkAssignment;
use App\Models\User;
use App\Services\Push\PushMessage;
use App\Services\Push\PushSender;

/**
 * Homework pushes (HW-01/06/07) — to the child and to their guardian, each opening the
 * homework in their own app. Standard pushes: opt-out and quiet hours apply.
 */
class HomeworkNotifier
{
    public function __construct(private readonly PushSender $sender) {}

    /** HW-01: "New homework: Fractions practice — due Wednesday". */
    public function assigned(User $student, HomeworkAssignment $assignment): void
    {
        // HW-10: a paused family is not chased with new work.
        if ($student->isPaused()) {
            return;
        }

        $due = $assignment->due_on->englishDayOfWeek;

        $this->both($student, 'homework.assigned', 'New homework 📚', "New homework: {$assignment->title} — due {$due}", "New homework for {$this->first($student)}: {$assignment->title} — due {$due}");
    }

    /** HW-07: the evening before it is due, only while it is still outstanding. */
    public function reminder(User $student, HomeworkAssignment $assignment): void
    {
        if ($student->isPaused()) {
            return;
        }

        $this->both($student, 'homework.reminder', 'Homework due tomorrow', "{$assignment->title} is due tomorrow — tap to hand it in.", "{$this->first($student)}'s homework \"{$assignment->title}\" is due tomorrow and hasn't been handed in yet.");
    }

    /** HW-06: the teacher marked it. */
    public function marked(User $student, HomeworkAssignment $assignment): void
    {
        $this->both($student, 'homework.marked', 'Your homework was marked ✅', "{$assignment->title} — tap to see your teacher's comment.", "{$this->first($student)}'s homework \"{$assignment->title}\" was marked — tap to see the teacher's comment.");
    }

    private function both(User $student, string $type, string $title, string $childBody, string $guardianBody): void
    {
        if ($student->is_test) {
            return;
        }

        $this->sender->send(PushMessage::standard(
            userId: $student->id,
            type: $type,
            title: $title,
            body: $childBody,
            data: ['deep_link' => '/homework', 'student_id' => $student->id],
        ));

        if ($student->guardian !== null) {
            $this->sender->send(PushMessage::standard(
                userId: $student->guardian->id,
                type: $type,
                title: $title,
                body: $guardianBody,
                data: ['deep_link' => "/guardian/students/{$student->id}/homework", 'student_id' => $student->id],
            ));
        }
    }

    private function first(User $student): string
    {
        return explode(' ', trim($student->name))[0];
    }
}

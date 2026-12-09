<?php

namespace App\Services\Push\Notifications;

use App\Models\User;
use App\Services\Push\PushMessage;
use App\Services\Push\PushSender;

/**
 * Live-class pushes (CL-03/04/06/08/11). Every one is a standard push, so the family's
 * opt-out and quiet hours still apply through the sender; on top of that a family can
 * switch class pushes off alone (class_push_opt_out on the child or the guardian), which
 * never touches billing or account pushes. Test (QA) accounts are never pushed.
 */
class ClassNotifier
{
    public function __construct(private readonly PushSender $sender) {}

    /** CL-03: 15 minutes before class — to the child and to the guardian, naming the child. */
    public function reminder(User $student, string $startsAt): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $this->toChild($student, 'class.reminder', 'Class starts soon ⛵', "Class starts at {$startsAt} — tap to join.");
        $this->toGuardian($student, 'class.reminder', 'Class starts soon', "{$this->first($student)}'s class starts at {$startsAt} — tap to open Join class.", '/guardian/dashboard#class');
    }

    /** CL-13: the teacher cancelled a class — tell the child and the parent. */
    public function cancelled(User $student, string $when, ?string $reason = null): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $why = $reason ? " ({$reason})" : '';
        $this->toChild($student, 'class.cancelled', 'No class this time', "There's no class {$when}{$why}. See you next class!");
        $this->toGuardian($student, 'class.cancelled', 'Class cancelled', "{$this->first($student)}'s class {$when} is cancelled{$why}.", '/guardian/dashboard#class');
    }

    /** CL-04: the child has not joined 10 minutes after the start. */
    public function absent(User $student): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $this->toGuardian($student, 'class.absent', 'Not in class yet', "{$this->first($student)} hasn't joined tonight's class yet.", '/guardian/dashboard#class');
    }

    /** CL-06: the teacher sent this child's group a practice set. */
    public function practiceSent(User $student, int $moduleId, string $topic): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $this->toChild($student, 'class.practice', 'Your teacher sent you practice ✏️', "{$topic} — tap to start.", "/practice/{$moduleId}/enter");
    }

    /** CL-08: a live question is open for the class. */
    public function questionOpened(User $student): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $this->toChild($student, 'class.question', 'Quick question from your teacher ❓', 'Tap to answer before time runs out.');
    }

    /** CL-11: after class, for a child who attended. */
    public function summary(User $student, string $body): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $this->toGuardian($student, 'class.summary', "Tonight's class", $body, '/guardian/dashboard#class');
    }

    /** CL-11: after class, for a child who missed it — what was covered and what to catch up on. */
    public function missed(User $student, string $body): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $this->toGuardian($student, 'class.missed', "{$this->first($student)} missed tonight's class", $body, '/guardian/dashboard#class');
    }

    /** CL-16: the child missed class — a push that opens the topic's lesson. */
    public function catchUp(User $student, string $topic, string $deepLink): void
    {
        if (! $this->allowed($student)) {
            return;
        }

        $this->toChild($student, 'class.catch_up', 'You missed class — catch up ⛵', "Tap to learn {$topic} in the app.", $deepLink);
    }

    public function allowed(User $student): bool
    {
        // CL-14: a paused child gets no class pushes (reminders, absence alerts, summaries).
        if ($student->is_test || $student->class_push_opt_out || $student->isPaused()) {
            return false;
        }

        return ! (bool) $student->guardian?->class_push_opt_out;
    }

    private function toChild(User $student, string $type, string $title, string $body, string $deepLink = '/voyage'): void
    {
        $this->sender->send(PushMessage::standard(
            userId: $student->id,
            type: $type,
            title: $title,
            body: $body,
            data: ['deep_link' => $deepLink, 'student_id' => $student->id],
        ));
    }

    private function toGuardian(User $student, string $type, string $title, string $body, string $deepLink): void
    {
        $guardian = $student->guardian;

        if ($guardian === null) {
            return;
        }

        $this->sender->send(PushMessage::standard(
            userId: $guardian->id,
            type: $type,
            title: $title,
            body: $body,
            data: ['deep_link' => $deepLink, 'student_id' => $student->id],
        ));
    }

    private function first(User $student): string
    {
        return explode(' ', trim($student->name))[0];
    }
}

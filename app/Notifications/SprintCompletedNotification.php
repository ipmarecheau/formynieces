<?php

namespace App\Notifications;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * SS-08 — every sprint topic is conquered: the child is back on the full syllabus plan, and the
 * grown-up hears about it the same way as the other plan emails (mail, like PaceWarningNotification).
 */
class SprintCompletedNotification extends Notification
{
    use Queueable;

    public function __construct(
        public readonly User $student,
        public readonly string $sprintLabel,
    ) {}

    /** @return array<int, string> */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $name = explode(' ', trim((string) $this->student->name))[0] ?: 'Your child';

        return (new MailMessage)
            ->subject("{$name} finished the {$this->sprintLabel}")
            ->greeting('Hi there,')
            ->line("{$name} has mastered every topic in the {$this->sprintLabel}.")
            ->line("{$name}'s weekly topics now carry on through the rest of the full syllabus — nothing to do on your side.")
            ->action('See progress', route('guardian.progress'))
            ->salutation('Warmly, SmoothSeas');
    }
}

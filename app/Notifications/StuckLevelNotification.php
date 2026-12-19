<?php

namespace App\Notifications;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * LL-57 — a child is still stuck on a level after a re-teach and a night's rest with a different way
 * in. Her grown-up gets one specific, actionable note: the level, what she keeps answering, and a
 * two-minute thing to try at home. Research (Bergman & Chan 2021): specific notes to parents work.
 */
class StuckLevelNotification extends Notification
{
    use Queueable;

    /**
     * @param  array{topic:string, prompt:?string, wrong:?string, right:?string, misconception:?string, tip:string}  $details
     */
    public function __construct(
        public readonly User $student,
        public readonly array $details,
    ) {}

    /** @return array<int, string> */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $name = explode(' ', (string) $this->student->name)[0] ?: 'Your child';
        $topic = $this->details['topic'];

        $mail = (new MailMessage)
            ->subject("{$topic} is tricky for {$name} this week")
            ->greeting('Hi there,')
            ->line("{$name} is finding **{$topic}** tricky. Smooth has re-taught it and tried a different way in, and it hasn't clicked yet — that's normal, and it's exactly when two minutes with you helps most.");

        if (! empty($this->details['prompt']) && ! empty($this->details['wrong'])) {
            $mail->line("**Where they're stuck:** for \"{$this->details['prompt']}\" they often answer \"{$this->details['wrong']}\" (the answer is \"{$this->details['right']}\").");
        }
        if (! empty($this->details['misconception'])) {
            $mail->line("That usually means: {$this->details['misconception']}.");
        }

        return $mail
            ->line("**Two minutes tonight:** {$this->details['tip']}")
            ->line("{$name} carries on with their other levels meanwhile, and this one stays open — it is never marked failed. Their teacher can see it too.")
            ->action('See their progress', url('/dashboard'))
            ->salutation('Warmly, SmoothSeas');
    }
}

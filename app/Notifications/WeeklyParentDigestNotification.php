<?php

namespace App\Notifications;

use App\Models\User;
use App\Services\Guardian\NotificationRouting;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * The parent's weekly digest (Isaac, 2026-12-17): one email on Sunday evening, with a section per
 * child built from that child's own ChildProgressReport — where they stand, what they did this week,
 * what they mastered, their writing, and the one next step. Guardian-layer: honest numbers in parent
 * words, never shaming the child.
 */
class WeeklyParentDigestNotification extends Notification
{
    use Queueable;

    /**
     * @param  list<array<string, mixed>>  $reports  one ChildProgressReport::for() result per child
     */
    public function __construct(public readonly array $reports) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        // PU-10: by the parent's chosen channels and cadence.
        return $notifiable instanceof User ? NotificationRouting::via($notifiable, NotificationRouting::WEEKLY_DIGEST) : ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $names = array_map(fn (array $report): string => $report['first_name'], $this->reports);

        $mail = (new MailMessage)
            ->subject($this->subjectFor($names))
            ->greeting($notifiable instanceof User ? NotificationRouting::greeting($notifiable) : 'Hi there,')
            ->line('Here is how the week went on SmoothSeas.');

        foreach ($this->reports as $report) {
            $this->addChild($mail, $report);
        }

        return $mail
            ->action('Open your dashboard', route('guardian.dashboard'))
            ->salutation('Warmly, SmoothSeas');
    }

    /** @param  list<string>  $names */
    private function subjectFor(array $names): string
    {
        $who = count($names) > 1
            ? implode(', ', array_slice($names, 0, -1)).' and '.end($names)
            : ($names[0] ?? 'Your child');

        return "{$who}'s week on SmoothSeas";
    }

    /** @param  array<string, mixed>  $report */
    private function addChild(MailMessage $mail, array $report): void
    {
        $name = $report['first_name'];
        $week = $report['week'];
        $mastery = $report['mastery'];

        // The headline and its detail carry this week's effort (days, minutes, questions, % right).
        $mail->line("## {$name}")
            ->line("**{$report['headline']}.** {$report['detail']}");

        if ($week['topics_total'] > 0) {
            $done = collect($week['topics'])->where('done', true)->pluck('topic');
            $mail->line("**This week's topics:** {$week['topics_done']} of {$week['topics_total']} done"
                .($done->isNotEmpty() ? ' ('.$done->implode(', ').')' : '').'.');
        }

        if ($mastery['total'] > 0) {
            $mail->line("**Mastered so far:** {$mastery['mastered']} of {$mastery['total']} topics.");
        }

        if ($report['writing'] !== null) {
            $writing = $report['writing'];
            $mail->line("**Writing:** {$writing['count']} ".($writing['count'] === 1 ? 'piece' : 'pieces').' marked.'
                .($writing['try_next'] ? " Next to try: {$writing['try_next']}" : ''));
        }

        if ($report['next_topic'] !== null) {
            $mail->line("**Up next:** {$report['next_topic']}.");
        }
    }
}

<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * CS-04 — sent to the grown-up's email when a child signs up themselves: confirm and set up
 * the family account, or say "This isn't my child" to delete the account at once. Sent again as a
 * reminder the day before the grace period ends (children:remind-unconfirmed). Never carries the PIN:
 * the address is whatever the child typed, so only the login goes in it.
 */
class ChildSignupConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public User $child,
        public string $confirmUrl,
        public string $notMineUrl,
        public bool $isReminder = false,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: $this->isReminder
            ? "Reminder: confirm {$this->child->name}'s SmoothSeas account by tomorrow"
            : "{$this->child->name} has started SmoothSeas");
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.child-signup-confirmation');
    }
}

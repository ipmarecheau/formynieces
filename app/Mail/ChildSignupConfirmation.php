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
 * the family account, or say "This isn't my child" to delete the account at once.
 */
class ChildSignupConfirmation extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public User $child,
        public string $confirmUrl,
        public string $notMineUrl,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "{$this->child->name} has started SmoothSeas");
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.child-signup-confirmation');
    }
}

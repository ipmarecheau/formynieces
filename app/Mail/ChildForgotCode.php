<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * CS-17 — a child forgot their secret code and asked their grown-up. A pending child's grown-up gets
 * the confirm link (confirming opens the dashboard, where the code is reset); a confirmed child's
 * parent gets a link to their children page. Never carries a code.
 */
class ChildForgotCode extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public User $child,
        public string $actionUrl,
        public bool $isPending,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "{$this->child->name} forgot their SmoothSeas code");
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.child-forgot-code');
    }
}

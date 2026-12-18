<?php

namespace App\Livewire;

use App\Services\LlmBudget;
use App\Services\LlmService;
use App\Services\Safety\ChildSafetyModerator;
use Livewire\Attributes\On;
use Livewire\Component;

/**
 * Smooth's guide + companion — the child's one turtle on every student screen (SG-01..05).
 *
 * Two abilities, one turtle:
 *  - A contextual how-to that auto-opens on a first visit and never nags again (config/guides.php,
 *    persisted per student in users.seen_guides). Child-layer only — never pace/percentages/targets.
 *  - "Ask Smooth anything": a free, budget-gated, child-safety-screened chat grounded as a warm SEA
 *    guide (never hands over answers). History is ephemeral (component state) — no transcript stored.
 *
 * Focus-lock: a screen mid-focus (the diagnostic, a language assessment) dispatches `smooth:lock`;
 * the chat greys out until `smooth:unlock`, so the child isn't distracted while they need to focus.
 */
class SmoothGuide extends Component
{
    /** The guide key, e.g. "practice" or "voyage". */
    public string $guide;

    public bool $open = false;

    /** TP-01: on a first visit Smooth only OFFERS the tip; the child opens it or says no thanks. */
    public bool $offered = false;

    /** Whether this placement shows Smooth's floating button (a tip-only placement doesn't). */
    public bool $fab = true;

    /** An alert guide (e.g. a due review) opens proactively, regardless of prior dismissal. */
    public bool $alert = false;

    /** Whether the free "ask me anything" chat is offered on this placement. */
    public bool $chat = true;

    /** True while the ask-anything panel is open. */
    public bool $chatOpen = false;

    /** True while a focus moment has locked the chat (set by smooth:lock). */
    public bool $locked = false;

    /** @var array<int,array{role:string,content:string}> Ephemeral companion chat history. */
    public array $messages = [];

    public string $draft = '';

    private const OVER_BUDGET_REPLY = "I need a little rest right now — but you've got this! Ask me again a bit later. 🐢";

    private const UNSAFE_INPUT_REPLY = "Let's keep our chat about your learning — ask me about your lessons, your Voyage, or how anything works! 🐢";

    private const UNSAFE_OUTPUT_REPLY = 'Hmm, let me find a better way to say that. Ask me again? 🐢';

    private const POSE_FILES = [
        'wave' => 'smooth.webp',
        'cheer' => 'smooth-cheer.webp',
        'chart' => 'smooth-chart.webp',
    ];

    /** Level climb audit: true when she is already mid-way (a resumed lesson) — no tip pops up. */
    public bool $quiet = false;

    /** LL-44: the tip offer sits in the page flow (above the lesson) instead of floating over it. */
    public bool $inline = false;

    public function mount(string $guide, bool $alert = false, bool $chat = true, bool $locked = false, bool $fab = true, bool $quiet = false, bool $inline = false): void
    {
        $this->guide = $guide;
        $this->inline = $inline;
        $this->quiet = $quiet;
        $this->alert = $alert;
        $this->chat = $chat;
        $this->locked = $locked;
        $this->fab = $fab;
        // An alert (a due review) always opens; otherwise a first visit offers the tip (TP-01)
        // and a previously seen or dismissed tip never comes back (SG-02).
        $this->open = $alert;
        $this->offered = ! $alert && ! (auth()->user()?->hasSeenGuide($guide) ?? true) && $this->mayOfferNow();
    }

    /** Session key naming the one tip offered this session. */
    public const TIP_SESSION_KEY = 'smooth-tip-offered';

    /**
     * Child-day audit: one overlay at a time. At most one tip is offered per session, and the
     * Voyage's tips wait while Smooth's daily briefing is still to be shown there.
     */
    private function mayOfferNow(): bool
    {
        // Level climb audit: never pop a tip over a lesson she is part-way through.
        if ($this->quiet) {
            return false;
        }

        $offeredThisSession = session(self::TIP_SESSION_KEY);
        if ($offeredThisSession !== null && $offeredThisSession !== $this->guide) {
            return false;
        }

        // CO-20: one pop-up per visit — the Voyage's tips also wait while a treasure chest is due.
        if (in_array($this->guide, ['voyage', 'orders'], true)
            && (SmoothBriefing::pendingFor(auth()->user()) || TreasureChest::hasPendingFor(auth()->user()))) {
            return false;
        }

        session([self::TIP_SESSION_KEY => $this->guide]);

        return true;
    }

    /** "No thanks" turns off every first-visit tip, not just this one (child-day audit). */
    public function declineTips(): void
    {
        $user = auth()->user();
        if ($user !== null) {
            $user->seen_guides = array_values(array_unique(array_merge($user->seen_guides ?? [], array_keys(config('guides', [])))));
            $user->save();
        }
        $this->open = false;
        $this->offered = false;
    }

    /** TP-01 — "Show me": open the tip in full. */
    public function showTip(): void
    {
        $this->offered = false;
        $this->open = true;
    }

    /** Dismiss and remember, so it never nags again (SG-02; "No thanks" in TP-01). */
    public function dismiss(): void
    {
        auth()->user()?->markGuideSeen($this->guide);
        $this->open = false;
        $this->offered = false;
    }

    /** Reopen on demand from the help control (SG-02). */
    public function reopen(): void
    {
        $this->open = true;
    }

    /** Open the ask-anything chat panel (never while a focus moment holds the lock). */
    public function openChat(): void
    {
        if ($this->locked || ! $this->chat) {
            return;
        }
        $this->chatOpen = true;
        // Week-sim audit W9: one Smooth surface at a time — opening the chat retires the tip offer.
        $this->offered = false;
    }

    public function closeChat(): void
    {
        $this->chatOpen = false;
    }

    /** A focus moment (assessment/diagnostic) asks Smooth to wait quietly. */
    #[On('smooth:lock')]
    public function lockChat(): void
    {
        $this->locked = true;
        $this->chatOpen = false;
    }

    /** The focus moment is over — Smooth is available again. */
    #[On('smooth:unlock')]
    public function unlockChat(): void
    {
        $this->locked = false;
    }

    /**
     * Send the child's message to Smooth: budget-gated, child-safety screened both ways, and
     * grounded as a warm guide that never hands over answers (AG-02/12/13). No transcript is stored.
     */
    public function sendToSmooth(): void
    {
        if ($this->locked || ! $this->chat) {
            return;
        }

        $question = trim($this->draft);
        if ($question === '') {
            return;
        }

        $studentId = auth()->id();
        $this->messages[] = ['role' => 'user', 'content' => $question];
        $this->draft = '';

        // Discretionary + budget-gated (AG-02): no budget → a kind rest message, no calls.
        if (! app(LlmBudget::class)->canSpend($studentId, false)) {
            $this->companionReply(self::OVER_BUDGET_REPLY);

            return;
        }

        $moderator = app(ChildSafetyModerator::class);

        // Screen the child's message BEFORE it reaches Smooth (AG-12).
        if (! $moderator->moderate($question, $studentId)->safe) {
            $this->companionReply(self::UNSAFE_INPUT_REPLY);

            return;
        }

        $answer = app(LlmService::class)->chat(
            $this->companionConversation(),
            maxTokens: 300,
            studentId: $studentId,
            essential: false,
        );

        // Screen Smooth's reply BEFORE it is shown (AG-13).
        if (! $moderator->moderate($answer, $studentId)->safe) {
            $this->companionReply(self::UNSAFE_OUTPUT_REPLY);

            return;
        }

        $this->companionReply($answer);
    }

    private function companionReply(string $content): void
    {
        if (trim($content) === '') {
            return;
        }

        $this->messages[] = ['role' => 'assistant', 'content' => $content];
    }

    /**
     * @return array<int,array{role:string,content:string}>
     */
    private function companionConversation(): array
    {
        $system = <<<'PROMPT'
        You are Smooth, a friendly, encouraging sea-turtle guide for a child (aged 9-11) preparing for
        the SEA exam on the SmoothSeas app. Speak warmly and simply, in 2-4 short sentences. You may
        explain how the app works (the Voyage map, islands, lessons, practice) and cheer them on. NEVER
        give away the answer to a test, quiz, or practice question — instead ask a gentle question that
        helps them think it through themselves. Keep everything kind, safe, and age-appropriate.
        PROMPT;

        $conversation = [['role' => 'system', 'content' => $system]];

        // Only the recent turns — history is ephemeral and short by design.
        foreach (array_slice($this->messages, -8) as $message) {
            $conversation[] = $message;
        }

        return $conversation;
    }

    /**
     * @return array{title:string, pose:string, lines:array<int,string>}|null
     */
    public function content(): ?array
    {
        return config("guides.{$this->guide}");
    }

    public function avatarUrl(string $pose): string
    {
        $file = self::POSE_FILES[$pose] ?? self::POSE_FILES['wave'];

        return asset("images/voyage/companion/{$file}");
    }

    public function render()
    {
        return view('livewire.smooth-guide');
    }
}

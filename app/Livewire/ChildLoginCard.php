<?php

namespace App\Livewire;

use App\Models\User;
use App\Services\Auth\AppPairing;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * ChildLoginCard — the always-findable "your child's login" card on the guardian dashboard.
 *
 * Shows the child's login ID and reveals the password on tap (never by default). Only ever renders a
 * child that belongs to the authenticated guardian. This is the fix for "finding the child login is
 * impossible" — it lives on Home, one tap away, instead of buried behind the Children's-logins page.
 */
class ChildLoginCard extends Component
{
    #[Locked]
    public int $childId;

    public bool $revealed = false;

    public bool $showOtherDevice = false;

    /** FR-05: the latest Kids app code shown on this card, and when it stops working. */
    public ?string $pairCode = null;

    public ?string $pairExpiresAt = null;

    public function mount(int $childId): void
    {
        $this->childId = $childId;
    }

    public function toggleReveal(): void
    {
        $this->revealed = ! $this->revealed;
    }

    public function toggleOtherDevice(): void
    {
        $this->showOtherDevice = ! $this->showOtherDevice;
    }

    /** FR-05: a single-use 6-digit code the child types (or the Parent app hands) to the Kids app. */
    public function makePairCode(AppPairing $pairing): void
    {
        $pair = $pairing->issue($this->child(), auth()->user());

        $this->pairCode = $pair->code;
        $this->pairExpiresAt = $pair->expires_at->format('g:i a');
    }

    private function child(): User
    {
        return User::query()
            ->where('id', $this->childId)
            ->where('parent_id', auth()->id())
            ->firstOrFail();
    }

    public function render()
    {
        $child = $this->child();

        return view('livewire.child-login-card', [
            'child' => $child,
            'password' => $this->revealed ? $child->child_password_enc : null,
        ]);
    }
}

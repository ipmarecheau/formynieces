<?php

namespace App\Livewire;

use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * TR-01 — the first-login welcome. Smooth welcomes a new voyager aboard and hands
 * off to the interactive tour on her first Voyage. Fires exactly once (guarded by
 * users.welcomed_at); revisiting just shows the greeting again and flows on.
 */
#[Layout('components.layouts.diagnostic')]
class WelcomeAboard extends Component
{
    /**
     * The click-through step: 0 = greeting, 1 = the send-off that introduces the tour
     * before she sets sail (TR-01).
     */
    public int $step = 0;

    public function next(): void
    {
        if ($this->step < $this->lastStep()) {
            $this->step++;
        }
    }

    /** The final step index (the tour send-off). */
    public function lastStep(): int
    {
        return 1;
    }

    public function mount(): void
    {
        $user = auth()->user();

        // Mark welcomed + queue the interactive tour on her first Voyage, exactly once.
        if ($user !== null && ! $user->hasBeenWelcomed()) {
            $user->forceFill(['welcomed_at' => now(), 'tour_stage' => 'overworld'])->save();
        }
    }

    public function avatarUrl(): string
    {
        return asset('images/voyage/companion/smooth-cheer.webp');
    }

    public function render()
    {
        return view('livewire.welcome-aboard');
    }
}

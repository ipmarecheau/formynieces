<?php

namespace App\Livewire;

use App\Models\StudentPause;
use App\Models\User;
use App\Services\Diagnostic\SessionLifecycle;
use App\Services\Guardian\ChildContext;
use App\Services\Pacing\PauseService;
use Livewire\Component;

/**
 * PH-05 — the learning controls for the child chosen in the top bar (GD-09): whether learning is on
 * or paused right now, one toggle with a plain confirmation, and a placement-check retake that asks
 * first. Every action confirms what happened. Never shown to the child.
 */
class GuardianLearningControls extends Component
{
    public ?string $flash = null;

    public function pauseJourney(PauseService $pauses): void
    {
        $child = $this->child();

        if ($child !== null && ! $child->isPaused()) {
            $pauses->pause($child);
            $this->flash = "{$child->name}'s learning is paused. Streaks are frozen until you resume.";
            $this->dispatch('journey-paused');
        }
    }

    public function resumeJourney(PauseService $pauses): void
    {
        $child = $this->child();

        if ($child !== null && $child->isPaused()) {
            $pauses->resume($child);
            $this->flash = "{$child->name}'s learning is back on.";
            $this->dispatch('journey-resumed');
        }
    }

    public function requestRetake(SessionLifecycle $sessions): void
    {
        $child = $this->child();

        if ($child !== null) {
            $sessions->startOrResume($child->id);
            $this->flash = "A new placement check is ready. {$child->name} will see it next time they sign in.";
            $this->dispatch('retake-requested');
        }
    }

    private function child(): ?User
    {
        return app(ChildContext::class)->current(auth()->user());
    }

    public function render()
    {
        $child = $this->child()?->fresh();

        return view('livewire.guardian-learning-controls', [
            'child' => $child,
            'pauses' => $child ? StudentPause::where('student_id', $child->id)->orderByDesc('paused_at')->get() : collect(),
        ]);
    }
}

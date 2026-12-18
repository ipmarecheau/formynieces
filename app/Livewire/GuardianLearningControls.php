<?php

namespace App\Livewire;

use App\Models\StudentPause;
use App\Models\User;
use App\Services\Diagnostic\SessionLifecycle;
use App\Services\Guardian\ChildContext;
use App\Services\Guardian\ChildProgressReport;
use App\Services\Pacing\PauseService;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * PH-05 — the learning controls for the child chosen in the top bar (GD-09): whether learning is on
 * or paused right now, one toggle with a plain confirmation, and a placement-check retake that asks
 * first. Every action confirms what happened. Never shown to the child.
 *
 * Audit r2 N2: the child is fixed when the card renders (a locked id) and every action acts on that
 * child — never on whichever child another tab has since chosen. N11: before the placement check
 * there is no plan to pause and nothing to retake, so the card says so instead.
 */
class GuardianLearningControls extends Component
{
    #[Locked]
    public ?int $childId = null;

    public ?string $flash = null;

    public function mount(?int $childId = null): void
    {
        $guardian = auth()->user();
        $context = app(ChildContext::class);

        $this->childId = ($context->owned($guardian, $childId) ?? $context->current($guardian))?->id;
    }

    public function pauseJourney(PauseService $pauses): void
    {
        $child = $this->child();

        if ($child !== null && ! $child->isPaused() && $this->hasPlan($child)) {
            $pauses->pause($child);
            $this->flash = $this->firstName($child)."'s learning is paused. Streaks are frozen until you resume.";
            $this->dispatch('journey-paused');
        }
    }

    public function resumeJourney(PauseService $pauses): void
    {
        $child = $this->child();

        if ($child !== null && $child->isPaused()) {
            $pauses->resume($child);
            $this->flash = $this->firstName($child)."'s learning is back on.";
            $this->dispatch('journey-resumed');
        }
    }

    public function requestRetake(SessionLifecycle $sessions): void
    {
        $child = $this->child();

        if ($child !== null && $this->hasPlan($child)) {
            $sessions->startOrResume($child->id);
            $first = $this->firstName($child);
            $this->flash = "A new placement check is ready. {$first} will see it next time they sign in.";
            $this->dispatch('retake-requested');
        }
    }

    /** The child this card was rendered for, re-checked as this guardian's own. */
    private function child(): ?User
    {
        return app(ChildContext::class)->owned(auth()->user(), $this->childId);
    }

    /** A plan exists once the placement check has built the child's journey. */
    private function hasPlan(User $child): bool
    {
        return $child->studentJourney?->journey_start !== null;
    }

    private function firstName(User $child): string
    {
        return app(ChildProgressReport::class)->firstName($child);
    }

    public function render()
    {
        $child = $this->child();

        return view('livewire.guardian-learning-controls', [
            'child' => $child,
            'first' => $child ? $this->firstName($child) : null,
            'hasPlan' => $child ? $this->hasPlan($child) : false,
            'pauses' => $child ? StudentPause::where('student_id', $child->id)->orderByDesc('paused_at')->get() : collect(),
        ]);
    }
}

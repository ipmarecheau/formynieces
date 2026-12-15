<?php

namespace App\Livewire;

use App\Services\Guardian\ChildContext;
use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * PH-01 — the Class tab: the live class, homework and marks, the class switches, and past papers,
 * for the child chosen in the top bar. Moves class logistics off Home so Home can lead with how the
 * child is doing.
 */
class GuardianClass extends Component
{
    #[Layout('layouts.guardian')]
    public function render(ChildContext $context)
    {
        return view('livewire.guardian-class', [
            'child' => $context->current(auth()->user()),
        ]);
    }
}

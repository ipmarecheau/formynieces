<?php

namespace App\Services\Auth;

use App\Models\DiagnosticSession;
use App\Models\StudentStreak;
use App\Models\User;
use Filament\Facades\Filament;

/**
 * Where a signed-in user belongs: the first screen after login, and the screen the apps send
 * them to instead of a page that is not theirs (NA-03).
 */
class HomeRoute
{
    public function for(User $user): string
    {
        // A student who hasn't finished onboarding goes to the diagnostic. She is never held
        // waiting on a guardian decision (reconciliation runs later, in the background).
        if ($user->isStudent() && ! $user->hasCompletedOnboarding()) {
            // OV-01: a brand-new child meets Smooth and launches their boat first.
            $hasStartedQuiz = DiagnosticSession::where('student_id', $user->id)->exists();

            return $user->boat_name === null && ! $hasStartedQuiz
                ? route('student.onboard')
                : route('diagnostic.intro');
        }

        // A guardian goes to her dashboard; with no child yet it shows an "Add child" state.
        if ($user->isGuardian()) {
            return route('dashboard');
        }

        // An onboarded student: the first-arrival welcome (TR-01), a streak splash when she has
        // an active streak (SH-06), otherwise straight to her Voyage — her one home (SH-01).
        if ($user->isStudent()) {
            if (! $user->hasBeenWelcomed()) {
                return route('student.welcome');
            }

            $hasActiveStreak = StudentStreak::where('student_id', $user->id)->where('count', '>', 0)->exists();

            return $hasActiveStreak ? route('student.splash') : route('student.voyage');
        }

        if ($user->isAdmin()) {
            return Filament::getPanel('admin')->getUrl();
        }

        return route('dashboard');
    }
}

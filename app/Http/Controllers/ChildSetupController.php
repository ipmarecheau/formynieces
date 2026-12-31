<?php

namespace App\Http\Controllers;

use App\Models\SyllabusModule;
use App\Services\Auth\AppPairing;
use App\Services\Onboarding\ChildSignup;
use App\Services\Onboarding\GuardianChildCreator;
use App\Services\Onboarding\SeaYears;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class ChildSetupController extends Controller
{
    public function create(): View|RedirectResponse
    {
        if ($guard = $this->requirePhoneVerification()) {
            return $guard;
        }

        if (! session()->has('student_credentials') && ($guard = $this->requireEmailAfterFirstChild())) {
            return $guard;
        }

        return view('guardian.child-setup', [
            'strandsBySubject' => SyllabusModule::strandsBySubject(),
        ]);
    }

    /**
     * A guardian who registered with a phone must verify it before onboarding.
     * Users with no phone on file (pre-existing accounts) are unaffected.
     */
    private function requirePhoneVerification(): ?RedirectResponse
    {
        if (auth()->user()->needsPhoneVerification()) {
            return redirect()->route('verification.notice');
        }

        return null;
    }

    /**
     * FR-08: the first child can be added before the parent verifies their email, so the
     * family can start straight away; any further child waits for verification.
     */
    private function requireEmailAfterFirstChild(): ?RedirectResponse
    {
        $guardian = auth()->user();

        if (! $guardian->hasVerifiedEmail() && $guardian->students()->exists()) {
            return redirect()->route('verification.notice');
        }

        return null;
    }

    public function store(Request $request): RedirectResponse
    {
        if ($guard = $this->requirePhoneVerification()) {
            return $guard;
        }

        if ($guard = $this->requireEmailAfterFirstChild()) {
            return $guard;
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            // GO-19: the guardian picks the class; the SEA year is worked out from it. A bare SEA year
            // is still accepted from older clients (the Parent app).
            'standard' => ['required_without:target_sea_year', 'nullable', 'integer', Rule::in([3, 4, 5])],
            'target_sea_year' => ['required_without:standard', 'nullable', 'integer', Rule::in(array_keys(SeaYears::options()))],
            'known_weak_areas' => ['nullable', 'array'],
            'known_weak_areas.*' => ['string', 'max:100'],
        ]);

        // The login username AND a strong password are generated for the guardian, not chosen.
        $made = app(GuardianChildCreator::class)->create(
            $request->user(),
            $validated['name'],
            isset($validated['standard'])
                ? ChildSignup::seaYearFor((int) $validated['standard'])
                : (int) $validated['target_sea_year'],
            $validated['known_weak_areas'] ?? [],
        );
        $student = $made['student'];
        $username = $made['username'];
        $email = $made['login_id'];
        $password = $made['password'];

        // FR-05: a Kids app code too, so the child can sign in without typing the login.
        $pair = app(AppPairing::class)->issue($student, $request->user());

        // Show the child's login details to the guardian once.
        return redirect()
            ->route('child.setup')
            ->with('student_credentials', [
                'name' => $student->name,
                'username' => $username,
                'login_id' => $email,
                'password' => $password,
                'pair_code' => $pair->code,
                'pair_until' => $pair->expires_at->format('g:i a'),
            ]);
    }

    /**
     * A strong but child-typeable password: two capitalised ocean words + two
     * digits (e.g. "CoralTide48") — good entropy from the pairing, easy to key in.
     */
    public static function generatePassword(): string
    {
        $words = ['Coral', 'Tide', 'Reef', 'Wave', 'Turtle', 'Anchor', 'Pearl', 'Shell', 'Sail', 'Harbour', 'Compass', 'Lagoon', 'Dolphin', 'Breeze', 'Island', 'Voyage'];
        $a = $words[array_rand($words)];
        do {
            $b = $words[array_rand($words)];
        } while ($b === $a);

        return $a.$b.random_int(10, 99);
    }
}

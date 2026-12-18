<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\Onboarding\ChildSignup;
use App\Services\Onboarding\SeaYears;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules;
use Illuminate\View\View;

/**
 * CS-06/07/10 — the grown-up's side of a child's sign-up, reached from the email's signed links:
 * confirm (create an account, sign in with Google, or sign in to an existing one) or delete.
 */
class FamilyConfirmController extends Controller
{
    /** The pending child being confirmed, carried across sign-in round-trips. */
    public const SESSION_KEY = 'cs_confirm_child';

    public function show(Request $request, User $child, ChildSignup $signup): View|RedirectResponse
    {
        if (! $child->isPendingConfirmation()) {
            return view('auth.family-confirm-done', ['child' => $child, 'already' => true]);
        }

        $request->session()->put(self::SESSION_KEY, $child->id);

        $user = $request->user();
        if ($user !== null && $user->isGuardian()) {
            $signup->confirm($child, $user);
            $request->session()->forget(self::SESSION_KEY);

            return redirect()->route('dashboard')->with('status', "{$child->name} is now part of your family.");
        }

        $request->session()->put('url.intended', route('family.confirm.complete'));

        return view('auth.family-confirm', [
            'child' => $child,
            'hasAccount' => User::whereRaw('LOWER(email) = ?', [$child->guardian_email])->exists(),
        ]);
    }

    /** Create the grown-up's account from the email link, then link the child. */
    public function store(Request $request, ChildSignup $signup): RedirectResponse
    {
        $child = $this->pendingChild($request);
        abort_if($child === null, 404);

        // One tick on the page covers both (parent/guardian 18+ and the Terms).
        if ($request->boolean('consent')) {
            $request->merge(['age_attestation' => '1', 'terms' => '1']);
        }

        $data = $request->validate([
            'name' => ['nullable', 'string', 'max:255'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'target_sea_year' => ['required', 'integer', Rule::in(array_keys(SeaYears::options()))],
            'age_attestation' => ['accepted'],
            'terms' => ['accepted'],
        ], [
            'age_attestation.accepted' => 'Please tick the box to confirm you are the parent or guardian and accept the Terms.',
            'terms.accepted' => 'Please tick the box to confirm you are the parent or guardian and accept the Terms.',
        ]);

        abort_if(User::whereRaw('LOWER(email) = ?', [$child->guardian_email])->exists(), 409);

        // They opened the link in their inbox, so the email is verified.
        $guardian = User::create([
            'name' => ($data['name'] ?? null) ?: User::nameFromEmail($child->guardian_email),
            'email' => $child->guardian_email,
            'password' => Hash::make($data['password']),
            'role' => 'guardian',
            'age_attested_at' => now(),
            'terms_accepted_at' => now(),
            'terms_version' => config('legal.terms_version'),
        ]);
        $guardian->forceFill(['email_verified_at' => now()])->save();

        $signup->confirm($child, $guardian, (int) $data['target_sea_year']);
        $request->session()->forget([self::SESSION_KEY, 'url.intended']);

        Auth::login($guardian, remember: true);
        $request->session()->regenerate();

        return redirect()->route('dashboard')->with('status', "Welcome aboard! {$child->name} is now part of your family.");
    }

    /** After signing in (password or Google) from the confirm page, link the child. */
    public function complete(Request $request, ChildSignup $signup): RedirectResponse
    {
        $child = $this->pendingChild($request);
        $user = $request->user();

        if ($child !== null && $user->isGuardian()) {
            $signup->confirm($child, $user);
            $request->session()->forget(self::SESSION_KEY);

            return redirect()->route('dashboard')->with('status', "{$child->name} is now part of your family.");
        }

        return redirect()->route('dashboard');
    }

    /** CS-10: "This isn't my child" — delete the pending account and its data at once. */
    public function notMine(User $child): View
    {
        if ($child->isPendingConfirmation()) {
            $child->delete();
        }

        return view('auth.family-confirm-done', ['child' => null, 'already' => false]);
    }

    private function pendingChild(Request $request): ?User
    {
        $child = User::find($request->session()->get(self::SESSION_KEY));

        return $child !== null && $child->isPendingConfirmation() ? $child : null;
    }
}

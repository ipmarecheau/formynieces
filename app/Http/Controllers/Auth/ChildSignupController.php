<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

/**
 * CS-01/02/12 — "I'm new": a child signs up with their first name, class, a 4-digit PIN and
 * their grown-up's email, and is signed in (and kept signed in) straight away.
 */
class ChildSignupController extends Controller
{
    /** CS-12: sign-up emails one grown-up address can receive in a day. */
    public const EMAILS_PER_ADDRESS = 5;

    /** CS-12: child accounts one device/network can create in a day. */
    public const ACCOUNTS_PER_NETWORK = 3;

    public function create(): View
    {
        return view('auth.child-signup');
    }

    public function store(Request $request, ChildSignup $signup): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:40'],
            'standard' => ['required', 'integer', 'in:3,4,5'],
            'pin' => ['required', 'digits:4', 'confirmed'],
            'guardian_email' => ['required', 'email', 'max:255'],
        ], [
            'pin.digits' => 'Your PIN must be exactly 4 numbers.',
            'pin.confirmed' => 'The two PINs did not match. Try again.',
            'guardian_email.email' => "That doesn't look like an email address. Ask your grown-up to check it.",
        ]);

        $emailKey = 'cs-email:'.sha1(mb_strtolower(trim($data['guardian_email'])));
        $networkKey = 'cs-network:'.$request->ip();

        if (RateLimiter::tooManyAttempts($emailKey, self::EMAILS_PER_ADDRESS) || RateLimiter::tooManyAttempts($networkKey, self::ACCOUNTS_PER_NETWORK)) {
            throw ValidationException::withMessages([
                'name' => 'Too many new accounts today. Ask your grown-up to help you, or try again tomorrow.',
            ]);
        }

        RateLimiter::hit($emailKey, 86400);
        RateLimiter::hit($networkKey, 86400);

        $child = $signup->create($data);

        Auth::login($child, remember: true);
        $request->session()->regenerate();

        return redirect()->route('student.signup.done');
    }

    /** Show the new username once, so the child can remember it. */
    public function done(Request $request): View|RedirectResponse
    {
        $child = $request->user();

        if ($child === null || ! $child->isStudent()) {
            return redirect()->route('student.login');
        }

        return view('auth.child-signup-done', ['username' => ChildSignup::usernameOf($child), 'child' => $child]);
    }
}

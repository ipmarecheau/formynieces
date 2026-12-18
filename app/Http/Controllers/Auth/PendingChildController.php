<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\View\View;

/**
 * CS-08 — after the grace period a pending child sees "Your grown-up needs to say yes" and can
 * resend the email or correct the address. Their progress waits, untouched.
 */
class PendingChildController extends Controller
{
    public function show(Request $request): View|RedirectResponse
    {
        if (! $request->user()->isPendingConfirmation()) {
            return redirect('/');
        }

        return view('auth.child-pending', ['child' => $request->user()]);
    }

    public function resend(Request $request, ChildSignup $signup): RedirectResponse
    {
        $child = $request->user();
        abort_unless($child->isPendingConfirmation(), 404);

        // CS-19: a child who never added the email must give one here.
        $data = $request->validate(['guardian_email' => [blank($child->guardian_email) ? 'required' : 'nullable', 'email', 'max:255']]);

        $key = ChildSignup::emailLimitKey($data['guardian_email'] ?? $child->guardian_email);
        if (RateLimiter::tooManyAttempts($key, ChildSignup::EMAILS_PER_ADDRESS)) {
            return back()->with('status', 'We have sent lots of emails today. Try again tomorrow.');
        }
        RateLimiter::hit($key, 86400);

        if (filled($data['guardian_email'] ?? null)) {
            $child->forceFill(['guardian_email' => mb_strtolower(trim($data['guardian_email']))])->save();
        }

        $signup->sendConfirmation($child);

        return back()->with('status', 'Sent! Ask your grown-up to check their email.');
    }
}

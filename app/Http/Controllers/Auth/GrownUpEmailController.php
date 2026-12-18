<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

/**
 * CS-20/21 — a child who chose "I'll add it later" adds their grown-up's email: from Smooth's ask
 * on the voyage, or from the day-3 hold screen. The grown-up then gets the confirmation email.
 */
class GrownUpEmailController extends Controller
{
    public function show(Request $request): View|RedirectResponse
    {
        if (! $request->user()->needsGrownUpEmail()) {
            return redirect()->route('student.voyage');
        }

        return view('auth.child-grownup', [
            'child' => $request->user(),
            'isHeld' => $request->user()->mustAddGrownUpEmail(),
        ]);
    }

    public function store(Request $request, ChildSignup $signup): RedirectResponse
    {
        $child = $request->user();
        if (! $child->needsGrownUpEmail()) {
            return redirect()->route('student.voyage');
        }

        $data = $request->validate(['guardian_email' => ['required', 'email', 'max:255']], [
            'guardian_email.required' => "Type your grown-up's email.",
            'guardian_email.email' => "That doesn't look like an email address. Ask your grown-up to check it.",
        ]);

        // CS-12: the same daily limit on emails to one address.
        $key = ChildSignup::emailLimitKey($data['guardian_email']);
        if (RateLimiter::tooManyAttempts($key, ChildSignup::EMAILS_PER_ADDRESS)) {
            throw ValidationException::withMessages([
                'guardian_email' => 'We have sent lots of emails to that address today. Try again tomorrow.',
            ]);
        }
        RateLimiter::hit($key, 86400);

        $child->forceFill(['guardian_email' => Str::lower(trim($data['guardian_email']))])->save();
        $signup->sendConfirmation($child);

        return redirect()->route('student.voyage')->with('status', 'Sent! Ask your grown-up to check their email and say yes.');
    }
}

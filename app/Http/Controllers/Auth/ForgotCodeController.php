<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\ChildForgotCode;
use App\Models\User;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Str;
use Illuminate\View\View;

/**
 * CS-17 — a child who forgot their secret code types their login and we email their grown-up. The
 * child always sees the same answer, never the address, and the CS-12 per-address limit applies.
 */
class ForgotCodeController extends Controller
{
    public function show(): View
    {
        return view('auth.child-forgot-code');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate(['login' => ['required', 'string', 'max:255']]);

        $username = Str::lower(Str::before(trim($data['login']), '@'));
        $child = User::where('role', 'student')->where('email', $username.ChildSignup::STUDENT_DOMAIN)->first();

        if ($child !== null) {
            $this->askGrownUp($child);
        }

        return redirect()->route('student.forgot')->with('asked', true);
    }

    private function askGrownUp(User $child): void
    {
        $isPending = $child->isPendingConfirmation();
        $address = $isPending ? $child->guardian_email : $child->parent?->email;

        if (blank($address)) {
            return;
        }

        $key = 'cs-email:'.sha1(mb_strtolower(trim($address)));
        if (RateLimiter::tooManyAttempts($key, ChildSignup::EMAILS_PER_ADDRESS)) {
            return;
        }
        RateLimiter::hit($key, 86400);

        $actionUrl = $isPending
            ? URL::temporarySignedRoute('family.confirm', now()->addDays(User::PENDING_DELETE_DAYS), ['child' => $child->id])
            : route('guardian.children');

        Mail::to($address)->send(new ChildForgotCode($child, $actionUrl, $isPending));
    }
}

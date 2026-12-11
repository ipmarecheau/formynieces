<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Services\Auth\HomeRoute;
use App\Services\Motivation\StreakService;
use App\Support\NativeApp;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\View\View;

class AuthenticatedSessionController extends Controller
{
    public function __construct(private StreakService $streaks) {}

    /**
     * Display the login view.
     */
    public function create(): View
    {
        return view('auth.login');
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $request->session()->regenerate();

        // Students build a login streak: each day they sign in extends it.
        if ($request->user()->isStudent()) {
            $this->streaks->recordActivity($request->user()->id, 'login');
        }

        $target = $this->redirectTo($request->user());

        // Onboarding gates (the diagnostic and the reconciliation waiting page)
        // must never be bypassed by a stale "intended" URL left in the session
        // from earlier navigation — force those destinations. [RR-11]
        if (in_array($target, [route('student.onboard'), route('diagnostic.intro'), route('student.awaiting-guardian')], true)) {
            return redirect()->to($target);
        }

        return redirect()->intended($target);
    }

    /**
     * Decide where a user goes after logging in.
     */
    private function redirectTo($user): string
    {
        return app(HomeRoute::class)->for($user);
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        // NA-02: inside an app, logging out opens that app's own sign-in, never the website.
        $app = NativeApp::for($request);
        if ($app->isApp()) {
            return redirect()->to($app->startUrl());
        }

        return redirect('/');
    }
}

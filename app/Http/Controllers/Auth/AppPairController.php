<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\Auth\AppPairing;
use App\Services\Auth\HomeRoute;
use App\Services\Motivation\StreakService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\View\View;

/**
 * FR-05: a child signs in with the 6-digit code their parent gave them — typed on the Kids
 * sign-in, or handed over by the Parent app on the same phone (smoothseaskids://pair?code=…).
 */
class AppPairController extends Controller
{
    /** The deep-link landing: the sign-in page with the code filled in, sent on its own. */
    public function show(Request $request): View
    {
        return view('auth.student-login', ['pairCode' => preg_replace('/\D/', '', (string) $request->query('code', ''))]);
    }

    public function store(Request $request, AppPairing $pairing, StreakService $streaks, HomeRoute $home): RedirectResponse
    {
        $request->validate(['code' => ['required', 'string', 'max:12']]);

        $child = $pairing->redeem($request->string('code'));

        if ($child === null) {
            return redirect()->route('student.login')
                ->withErrors(['code' => "That code didn't work. Codes last 15 minutes and work once — ask your grown-up for a new one."], 'pair')
                ->withInput(['code' => $request->string('code')]);
        }

        if (Auth::check()) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
        }

        Auth::login($child, remember: true);
        $request->session()->regenerate();
        $streaks->recordActivity($child->id, 'login');

        return redirect()->to($home->for($child));
    }
}

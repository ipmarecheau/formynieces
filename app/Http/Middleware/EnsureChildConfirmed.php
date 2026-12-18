<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * CS-08 — a self-signed-up child whose grown-up has not confirmed within the grace period is
 * held on the "your grown-up needs to say yes" page. Signing out and the app's own plumbing
 * stay open. CS-21: from day 3, a child who has not given their grown-up's email is held on the
 * "Who's your grown-up?" screen, every time, until they add it.
 */
class EnsureChildConfirmed
{
    /** @var array<int, string> */
    private const OPEN_ROUTES = ['student.pending', 'student.pending.resend', 'student.grownup', 'student.grownup.store', 'logout', 'app.ping', 'push.token', 'student.login', 'login'];

    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user !== null && $user->isStudent() && $user->isSuspendedPendingConfirmation()
            && ! $request->routeIs(...self::OPEN_ROUTES)) {
            return $request->expectsJson()
                ? response()->json(['message' => 'Your grown-up needs to say yes.'], 403)
                : redirect()->route('student.pending');
        }

        if ($user !== null && $user->isStudent() && $user->mustAddGrownUpEmail()
            && ! $request->routeIs(...self::OPEN_ROUTES)) {
            return $request->expectsJson()
                ? response()->json(['message' => "Add your grown-up's email to carry on."], 403)
                : redirect()->route('student.grownup');
        }

        return $next($request);
    }
}

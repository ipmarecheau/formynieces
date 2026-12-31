<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * PW-02 / L5: a new parent finishes the wizard's required screens before any parent tab
 * (Home, Progress, Class, Family) opens.
 */
class EnsureParentOnboarded
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user()?->needsParentOnboarding()) {
            return redirect()->route('parent.onboard');
        }

        return $next($request);
    }
}

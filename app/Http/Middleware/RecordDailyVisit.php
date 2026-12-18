<?php

namespace App\Http\Middleware;

use App\Services\Motivation\StreakService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Symfony\Component\HttpFoundation\Response;

/**
 * Week-sim audit W4: the login streak counts the days a child USES SmoothSeas, not only the days
 * she types her PIN. A child's sign-in is always remembered (FR-09, and always in the apps), so
 * the first request of each day from a signed-in child extends the streak. The session remembers
 * the day it was recorded, so this costs one write per child per day.
 */
class RecordDailyVisit
{
    public const SESSION_KEY = 'streaks.visit-day';

    public function __construct(private readonly StreakService $streaks) {}

    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user?->isStudent() && $request->hasSession()) {
            $today = Carbon::today()->toDateString();

            if ($request->session()->get(self::SESSION_KEY) !== $today) {
                $this->streaks->recordActivity($user->id, 'login');
                $request->session()->put(self::SESSION_KEY, $today);
            }
        }

        return $next($request);
    }
}

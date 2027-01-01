<?php

namespace App\Http\Controllers;

use App\Livewire\SmoothBriefing;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\UserTesting\ScenarioFixtures;
use App\Services\UserTesting\TestingCatalog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class UserTestingController extends Controller
{
    /**
     * Build (or reuse) a scenario's demo family, sign the tester in as its main account and
     * send the embedded preview to the screen under test. `?fresh=1` rebuilds the family from
     * nothing first. HARD-GATED: refused unless demo accounts and impersonation are switched
     * on (both off in production by default), and it only ever signs in an is_test account.
     */
    public function enter(Request $request, string $scenario, ScenarioFixtures $fixtures): RedirectResponse
    {
        abort_unless(config('user_testing.impersonation') && config('user_testing.demo_accounts'), Response::HTTP_FORBIDDEN);

        $definition = TestingCatalog::scenario($scenario);

        abort_if($definition === null, Response::HTTP_NOT_FOUND);

        $user = $fixtures->prepare($definition['id'], $definition['persona'], $definition['state'], $request->boolean('fresh'));

        Auth::guard('web')->logout();

        if ($user !== null) {
            // Defence in depth: never impersonate a real account, only seeded demo ones.
            abort_unless($user->is_test, Response::HTTP_FORBIDDEN);
            Auth::login($user);
            $user->touch(); // "last used", for the purge of abandoned demo families

            // Filament's AuthenticateSession logs a user out unless the session carries the
            // matching password hash; a programmatic login never sets it, so stamp it.
            session()->put('password_hash_'.Auth::getDefaultDriver(), $user->getAuthPassword());

            // Smooth's daily briefing greets a child once a day; a settled child has already had
            // today's, so it would only cover the screen under test. Features about the briefing
            // itself (FeatureMap 'briefing') keep it.
            if ($user->isStudent() && empty($definition['briefing'])) {
                session()->put(SmoothBriefing::SESSION_KEY, Carbon::today()->toDateString());
            }
        }

        return redirect()->to($this->startPath($definition['id'], $definition['start']));
    }

    /** Fill a start path's {child} and {module} from the scenario's own demo family. */
    private function startPath(string $id, string $start): string
    {
        if (! str_contains($start, '{')) {
            return $start;
        }

        $child = User::where('is_test', true)
            ->where('role', 'student')
            ->where('email', 'like', strtolower($id).'-%@'.config('user_testing.email_domain'))
            ->first();

        $module = $child !== null
            ? WeeklyTarget::where('student_id', $child->id)->value('module_id')
            : null;
        $module ??= SyllabusModule::orderBy('sequence_order')->value('id');

        return strtr($start, ['{child}' => (string) $child?->id, '{module}' => (string) $module]);
    }
}

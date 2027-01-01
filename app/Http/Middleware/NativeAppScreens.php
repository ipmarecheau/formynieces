<?php

namespace App\Http\Middleware;

use App\Services\Auth\HomeRoute;
use App\Support\NativeApp;
use Closure;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Cookie;
use Symfony\Component\HttpFoundation\Response;

/**
 * NA-03/04/05 — keeps each SmoothSeas app on its own screens, and keeps a child off parent pages
 * in any browser. For app requests it also remembers which app this is (older builds share one
 * tag) and adds the native bridge (resume, offline, back, push) to every page (NA-06..10).
 */
class NativeAppScreens
{
    /** Website-only pages: never shown inside an app. */
    private const WEBSITE_PAGES = ['about', 'faq', 'blog', 'blog/*', 'book-a-call', 'brand', 'contact', 'user-testing', 'user-testing/*', 'sitemap.xml', 'syllabus'];

    /** Parent-only pages a child is sent home from. */
    private const PARENT_PAGES = ['guardian/*', 'family', 'account', 'child-setup', 'parent-setup', 'go/handoff/*'];

    /**
     * Pages a signed-in child is sent home from: sign-in forms and the parent email check.
     * Not the home page: on the web it stays the public landing page (with a "signed in as" bar),
     * because a child's sign-in is remembered for months and the browser is often a parent's
     * (week-sim audit W5). Inside the Kids app the home page still goes home (below).
     */
    private const CHILD_HOME_INSTEAD = ['go', 'login', 'dashboard', 'verify-email'];

    public function __construct(private readonly HomeRoute $home) {}

    public function handle(Request $request, Closure $next): Response
    {
        $app = NativeApp::for($request);
        $redirect = $request->isMethod('GET') ? $this->redirectFor($request, $app) : null;
        $response = $redirect ?? $next($request);

        if (! $app->isApp()) {
            return $this->withSnippet($response, 'partials.native-detect');
        }

        $kind = $app->kind();
        if ($kind !== null && ! $app->isTagged() && $request->cookie(NativeApp::COOKIE) !== $kind) {
            $response->headers->setCookie(Cookie::create(NativeApp::COOKIE, $kind, now()->addYears(5)));
        }

        return $this->withSnippet($response, 'partials.native-app');
    }

    private function redirectFor(Request $request, NativeApp $app): ?RedirectResponse
    {
        $user = $request->user();
        $path = trim($request->path(), '/');

        // A child never sees a parent page, a parent's email check or a sign-in form once signed
        // in — browser or app, verified email or not (journey audit).
        if ($user?->isStudent() && ($request->is(...self::PARENT_PAGES) || in_array($path, self::CHILD_HOME_INSTEAD, true))) {
            return redirect()->to($this->home->for($user));
        }

        if (! $app->isApp() || ($kind = $app->kind()) === null) {
            return null;
        }

        // Someone signed in to the wrong app is told which app to use, and signed out.
        if ($user !== null && in_array($user->role, ['student', 'guardian'], true) && $user->role !== NativeApp::roleFor($kind)) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return redirect()->to($app->startUrl($kind))->with('status', $kind === NativeApp::KIDS
                ? 'This app is for children. Parents, please use the SmoothSeas Parent app.'
                : 'This app is for parents. Children, please use the SmoothSeas Kids app.');
        }

        $otherSignIn = $kind === NativeApp::KIDS
            ? $request->is('login', 'register', 'forgot-password', 'reset-password/*')
            : $request->is('go', 'go/handoff/*', 'go/pair');

        if ($path === '' || $request->is(...self::WEBSITE_PAGES) || $otherSignIn) {
            return redirect()->to($user !== null ? $this->home->for($user) : $app->startUrl($kind));
        }

        // A signed-in child who opens the Kids app skips its sign-in form.
        if ($user !== null && $path === 'go') {
            return redirect()->to($this->home->for($user));
        }

        return null;
    }

    /** Adds a script partial before an HTML page's closing body tag. */
    private function withSnippet(Response $response, string $view): Response
    {
        $type = (string) $response->headers->get('Content-Type');
        if (! str_contains($type, 'text/html') || $response->isRedirection()) {
            return $response;
        }

        $html = $response->getContent();
        $close = is_string($html) ? strripos($html, '</body>') : false;
        if ($close === false) {
            return $response;
        }

        $response->setContent(substr_replace($html, view($view)->render(), $close, 0));

        return $response;
    }
}

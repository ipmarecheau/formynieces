<?php

use App\Http\Middleware\EnsureChildConfirmed;
use App\Http\Middleware\EnsureRole;
use App\Http\Middleware\NativeAppScreens;
use App\Http\Middleware\RecordDailyVisit;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'role' => EnsureRole::class,
        ]);

        // The QA report inbox is called by an external agent (token-gated), so it is
        // exempt from CSRF — it carries no session token.
        $middleware->validateCsrfTokens(except: ['qa/report']);

        // NA-03..10: keeps each SmoothSeas app on its own screens and adds the native bridge.
        // W4: a signed-in child's first request of the day extends her login (days-used) streak.
        $middleware->web(append: [NativeAppScreens::class, EnsureChildConfirmed::class, RecordDailyVisit::class]);
        $middleware->encryptCookies(except: ['ss_native']);

        // Behind Caddy (TLS terminates at the reverse proxy, app runs on plain HTTP :8080).
        // Trust the proxy's forwarded headers so Laravel knows the original request was HTTPS
        // and generates https:// URLs/redirects instead of http://.
        $middleware->trustProxies(at: '*', headers: Request::HEADER_X_FORWARDED_FOR |
            Request::HEADER_X_FORWARDED_HOST |
            Request::HEADER_X_FORWARDED_PORT |
            Request::HEADER_X_FORWARDED_PROTO);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->is('qa/*'),
        );
    })->create();

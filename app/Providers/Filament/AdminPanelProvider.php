<?php

namespace App\Providers\Filament;

use App\Filament\Pages\Auth\Login;
use App\Filament\Pages\Dashboard;
use App\Filament\Support\TableEmptyState;
use Filament\Http\Middleware\Authenticate;
use Filament\Http\Middleware\AuthenticateSession;
use Filament\Http\Middleware\DisableBladeIconComponents;
use Filament\Http\Middleware\DispatchServingFilamentEvent;
use Filament\Panel;
use Filament\PanelProvider;
use Filament\Support\Colors\Color;
use Filament\Tables\Table;
use Filament\View\PanelsRenderHook;
use Illuminate\Contracts\View\View;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\View\Middleware\ShareErrorsFromSession;

/**
 * TD-01 — the admin + teacher panel in SmoothSeas colours: sea primary, amber accent, Nunito with
 * Fredoka headings, Smooth the turtle as the mark (and on the sign-in card), a deep-sea sidebar that collapses to icons on desktop, and a
 * "Today" dashboard as the home page. The brand layer is plain CSS (public/css/smoothseas-admin.css)
 * on top of Filament's own stylesheet, so it needs no Tailwind build of its own.
 */
class AdminPanelProvider extends PanelProvider
{
    /** The sea palette, light to deep; 600 is the app's --sea and 700 its --sea-deep. */
    public const SEA = [
        50 => '#eef6f9',
        100 => '#e2eff5',
        200 => '#c3dfea',
        300 => '#94c6d8',
        400 => '#4f9fbd',
        500 => '#1f7d9e',
        600 => '#0b5d7a',
        700 => '#084a62',
        800 => '#073d51',
        900 => '#06323f',
        950 => '#04212b',
    ];

    public const THEME_STYLESHEET = 'css/smoothseas-admin.css';

    public function panel(Panel $panel): Panel
    {
        return $panel
            ->default()
            ->id('admin')
            ->path('admin')
            ->login(Login::class)
            ->brandName('SmoothSeas')
            ->brandLogo(fn (): View => view('filament.admin.logo'))
            ->brandLogoHeight('2.25rem')
            ->favicon(asset('brand-kit/favicon.svg'))
            ->font('Nunito')
            ->colors([
                'primary' => self::SEA,
                'warning' => '#f4b740',
                'success' => '#137a4e',
                'danger' => '#b42318',
                'info' => Color::Sky,
                'gray' => Color::Slate,
            ])
            ->sidebarCollapsibleOnDesktop()
            ->renderHook(PanelsRenderHook::HEAD_END, fn (): View => view('filament.admin.head'))
            ->renderHook(PanelsRenderHook::AUTH_LOGIN_FORM_BEFORE, fn (): View => view('filament.admin.login-smooth'))
            ->discoverResources(in: app_path('Filament/Resources'), for: 'App\Filament\Resources')
            ->discoverPages(in: app_path('Filament/Pages'), for: 'App\Filament\Pages')
            ->pages([
                Dashboard::class,
            ])
            ->discoverWidgets(in: app_path('Filament/Widgets'), for: 'App\Filament\Widgets')
            ->widgets([])
            ->middleware([
                EncryptCookies::class,
                AddQueuedCookiesToResponse::class,
                StartSession::class,
                AuthenticateSession::class,
                ShareErrorsFromSession::class,
                PreventRequestForgery::class,
                SubstituteBindings::class,
                DisableBladeIconComponents::class,
                DispatchServingFilamentEvent::class,
            ])
            ->authMiddleware([
                Authenticate::class,
            ]);
    }

    public function boot(): void
    {
        // TD-09: every table stacks into cards on a phone, and an empty one shows Smooth with one
        // honest line ("nothing yet" or "no matches").
        Table::configureUsing(fn (Table $table): Table => TableEmptyState::apply($table->stackedOnMobile()));
    }
}

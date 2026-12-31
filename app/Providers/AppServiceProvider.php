<?php

namespace App\Providers;

use App\Models\User;
use App\Services\Crews\XpLedger;
use App\Services\Motivation\StreakEconomyService;
use App\Services\Onboarding\GuardianChildCreator;
use App\Services\Pacing\PaceCalculator;
use App\Services\Pacing\SprintPlanner;
use App\Services\Push\PushTransportRegistry;
use App\Services\Push\Transports\ApnsTransport;
use App\Services\Push\Transports\FcmTransport;
use App\Services\Verification\PhoneVerifier;
use App\Services\Verification\StubPhoneVerifier;
use App\Services\Verification\TwilioPhoneVerifier;
use App\Support\PacingConfig;
use Illuminate\Auth\Events\Verified;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;
use SocialiteProviders\Manager\SocialiteWasCalled;
use SocialiteProviders\Microsoft\Provider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // AP-01 / PC: the pacing overrides and pace readings are read once per request (scoped).
        $this->app->scoped(PacingConfig::class);
        $this->app->scoped(PaceCalculator::class);
        $this->app->scoped(SprintPlanner::class);

        // Phone verification driver: Twilio Verify when fully configured,
        // otherwise the stub so dev/test exercise the flow with no live keys.
        $this->app->singleton(PhoneVerifier::class, function () {
            $sid = config('services.twilio.account_sid');
            $token = config('services.twilio.auth_token');
            $service = config('services.twilio.verify_service_sid');

            if ($sid && $token && $service) {
                return new TwilioPhoneVerifier($sid, $token, $service);
            }

            return new StubPhoneVerifier;
        });

        // Self-hosted push: resolve a transport per platform. Real transports call Apple/
        // Google directly; tests re-register fakes on this same singleton.
        $this->app->singleton(PushTransportRegistry::class, function () {
            return (new PushTransportRegistry)
                ->register(new ApnsTransport)
                ->register(new FcmTransport);
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // XP-10: XP is awarded from the actions the app already records.
        XpLedger::listen();

        // Week-sim audit W3: finishing map work re-checks the day's Voyage streak.
        StreakEconomyService::listen();

        // Allow Blade views in resources/views/layouts to be used as components,
        // so controller-returned pages can wrap themselves in <x-layouts.guardian>
        // (the same chrome Livewire pages get via #[Layout('layouts.guardian')]).
        Blade::anonymousComponentPath(resource_path('views/layouts'), 'layouts');

        // Register the community Socialite driver (Microsoft covers Hotmail/Outlook/Live).
        // Google and Facebook are built into Socialite core.
        // H1: child login mails held while the parent's email was unverified go out once it is.
        Event::listen(Verified::class, fn (Verified $event) => $event->user instanceof User
            ? GuardianChildCreator::sendHeldLoginMails($event->user) : null);

        Event::listen(function (SocialiteWasCalled $event) {
            $event->extendSocialite('microsoft', Provider::class);
        });
    }
}

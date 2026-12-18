<?php

namespace App\Support;

/**
 * Where a family gets each SmoothSeas app, per platform, with no dead links: iPhone gets the
 * App Store, else the TestFlight beta, else the web app (which works in Safari and can be added
 * to the home screen); Android gets Google Play, else the signed APK. iPhone links come first
 * for iPhone/iPad visitors.
 */
class AppLinks
{
    public function __construct(private readonly ?string $userAgent = null) {}

    public static function forRequest(): self
    {
        return new self(request()->userAgent());
    }

    /** An iPhone, iPad or iPod (iPadOS Safari reports "Macintosh" with touch, which we cannot see here). */
    public function isIos(): bool
    {
        return preg_match('/iPhone|iPad|iPod/i', (string) $this->userAgent) === 1;
    }

    /**
     * The iPhone/iPad route for an app: the store, the beta, or the web app.
     *
     * @return array{platform: string, kind: string, label: string, url: string}
     */
    public function ios(string $app): array
    {
        $config = config("apps.{$app}");

        if (filled($config['app_store'] ?? null)) {
            return ['platform' => 'ios', 'kind' => 'store', 'label' => 'iPhone / iPad', 'url' => $config['app_store']];
        }

        if (filled($config['testflight'] ?? null)) {
            return ['platform' => 'ios', 'kind' => 'beta', 'label' => 'iPhone / iPad (beta)', 'url' => $config['testflight']];
        }

        return [
            'platform' => 'ios',
            'kind' => 'web',
            'label' => 'iPhone / iPad: use the web app',
            'url' => $app === 'kids' ? route('student.login') : route('login'),
        ];
    }

    /**
     * The Android route for an app: Google Play, else the signed APK, else nothing.
     *
     * @return array{platform: string, kind: string, label: string, url: string}|null
     */
    public function android(string $app): ?array
    {
        $config = config("apps.{$app}");

        if (filled($config['play_store'] ?? null)) {
            return ['platform' => 'android', 'kind' => 'store', 'label' => 'Google Play', 'url' => $config['play_store']];
        }

        if (filled($config['apk'] ?? null)) {
            return ['platform' => 'android', 'kind' => 'apk', 'label' => 'Android', 'url' => $config['apk']];
        }

        return null;
    }

    /**
     * Every route for an app, the visitor's own platform first.
     *
     * @return list<array{platform: string, kind: string, label: string, url: string}>
     */
    public function for(string $app): array
    {
        $links = array_values(array_filter([$this->android($app), $this->ios($app)]));

        return $this->isIos() ? array_reverse($links) : $links;
    }
}

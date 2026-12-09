<?php

namespace App\Support;

use Illuminate\Http\Request;

/**
 * NA-01 — which SmoothSeas app (if any) a request comes from. Each app tags its web view's user
 * agent: `SmoothSeasKids` / `SmoothSeasParent` (current builds) or the shared `SmoothSeasApp`.
 * Builds that shipped with no tag are found by the page itself: it asks the native shell for its
 * app id and sets the `ss_native` cookie (see partials.native-detect). Otherwise an older build is
 * told apart by a remembered cookie, then by the page it starts on (/go is the Kids app's start,
 * /login the Parent app's), then by who is signed in.
 */
class NativeApp
{
    public const KIDS = 'kids';

    public const PARENT = 'parent';

    public const COOKIE = 'ss_app';

    /** Set by the page itself when it finds the native shell (builds shipped with no tag). */
    public const DETECTED_COOKIE = 'ss_native';

    public function __construct(private readonly Request $request) {}

    public static function for(Request $request): self
    {
        return new self($request);
    }

    public function isApp(): bool
    {
        return preg_match('/SmoothSeas(Kids|Parent|App|DevApp)\b/', (string) $this->request->userAgent()) === 1
            || $this->detected() !== null;
    }

    /** The app the page detected on the device ('kids' / 'parent'), if any. */
    private function detected(): ?string
    {
        $value = $this->request->cookie(self::DETECTED_COOKIE);

        return in_array($value, [self::KIDS, self::PARENT], true) ? $value : null;
    }

    /** True when the app tagged itself (current builds), rather than being inferred. */
    public function isTagged(): bool
    {
        return preg_match('/SmoothSeas(Kids|Parent)\b/', (string) $this->request->userAgent()) === 1;
    }

    /** 'kids', 'parent', or null (a browser, or an older build we cannot place yet). */
    public function kind(): ?string
    {
        if (! $this->isApp()) {
            return null;
        }

        $agent = (string) $this->request->userAgent();

        if (str_contains($agent, 'SmoothSeasKids')) {
            return self::KIDS;
        }

        if (str_contains($agent, 'SmoothSeasParent')) {
            return self::PARENT;
        }

        if (($detected = $this->detected()) !== null) {
            return $detected;
        }

        $remembered = $this->request->cookie(self::COOKIE);
        if (in_array($remembered, [self::KIDS, self::PARENT], true)) {
            return $remembered;
        }

        // The start screen only tells the apps apart on a page load (the Kids form posts to /login).
        $path = $this->request->isMethod('GET') ? trim($this->request->path(), '/') : '';
        if ($path === 'go') {
            return self::KIDS;
        }
        if (in_array($path, ['login', 'register', 'forgot-password'], true)) {
            return self::PARENT;
        }

        return match ($this->request->user()?->role) {
            'student' => self::KIDS,
            'guardian' => self::PARENT,
            default => null,
        };
    }

    /** The app's own sign-in screen. */
    public function startUrl(?string $kind = null): string
    {
        return ($kind ?? $this->kind()) === self::KIDS ? route('student.login') : route('login');
    }

    /** The account role each app is for. */
    public static function roleFor(string $kind): string
    {
        return $kind === self::KIDS ? 'student' : 'guardian';
    }
}

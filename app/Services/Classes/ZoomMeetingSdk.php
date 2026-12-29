<?php

namespace App\Services\Classes;

use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

/**
 * ZM-01/03/07 — the server side of the Zoom Meeting SDK that embeds the class meeting in the
 * app. It reads the meeting number out of the teacher's Zoom link and signs the short-lived
 * join pass (an HS256 JWT) the browser needs to join. The SDK secret stays on the server;
 * only the client id and the signed pass reach the child's page, and the pass is only ever
 * signed for an attendee (role 0), never a host.
 */
class ZoomMeetingSdk
{
    public const ROLE_ATTENDEE = 0;

    /** The SDK refuses a pass shorter than 30 minutes or longer than 48 hours. */
    private const MIN_LIFETIME_SECONDS = 1800;

    private const MAX_LIFETIME_SECONDS = 172800;

    /** Both SDK credentials are set on this server. */
    public function isConfigured(): bool
    {
        return $this->clientId() !== '' && $this->clientSecret() !== '';
    }

    public function clientId(): string
    {
        return (string) config('services.zoom.sdk_client_id');
    }

    /**
     * The meeting number in a Zoom meeting link (zoom.us or a subdomain such as us05web.zoom.us,
     * path /j/, /w/, /s/ or /wc/join/), or null — personal link names (/my/name), other Zoom
     * pages and look-alike hosts have none.
     */
    public static function meetingNumberFrom(?string $url): ?string
    {
        if ($url === null || $url === '') {
            return null;
        }

        $parts = parse_url($url);
        $host = strtolower((string) ($parts['host'] ?? ''));
        $path = (string) ($parts['path'] ?? '');

        if (! in_array($parts['scheme'] ?? '', ['https', 'http'], true)) {
            return null;
        }

        if ($host !== 'zoom.us' && ! str_ends_with($host, '.zoom.us')) {
            return null;
        }

        return preg_match('#^/(?:j|w|s|wc/join)/(\d{9,11})/?$#', $path, $match) === 1 ? $match[1] : null;
    }

    /**
     * ZM-03: an attendee-only join pass for one meeting, valid until $until (the class's end),
     * kept within the SDK's 30-minute minimum and 48-hour maximum.
     */
    public function signature(string $meetingNumber, CarbonInterface $until): string
    {
        $issuedAt = CarbonImmutable::now()->subSeconds(30)->timestamp;
        $expires = max(CarbonImmutable::instance($until)->timestamp, $issuedAt + self::MIN_LIFETIME_SECONDS);
        $expires = min($expires, $issuedAt + self::MAX_LIFETIME_SECONDS);

        $header = ['alg' => 'HS256', 'typ' => 'JWT'];
        $payload = [
            'appKey' => $this->clientId(),
            'sdkKey' => $this->clientId(),
            'mn' => $meetingNumber,
            'role' => self::ROLE_ATTENDEE,
            'iat' => $issuedAt,
            'exp' => $expires,
            'tokenExp' => $expires,
        ];

        $unsigned = $this->base64Url((string) json_encode($header)).'.'.$this->base64Url((string) json_encode($payload));

        return $unsigned.'.'.$this->base64Url(hash_hmac('sha256', $unsigned, $this->clientSecret(), true));
    }

    private function clientSecret(): string
    {
        return (string) config('services.zoom.sdk_client_secret');
    }

    private function base64Url(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }
}

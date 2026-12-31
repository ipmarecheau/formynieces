<?php

declare(strict_types=1);

namespace App\Services\Guardian;

use App\Models\GuardianProfile;
use App\Models\User;

/**
 * PU-10 — which guardian messages go out, and how, from what the parent chose (PW-07): the channels
 * (push / email / WhatsApp), how often (only when something needs me · weekly digest · daily evening
 * check-in) and quiet hours (pushes respect them through PushMessage::standard).
 *
 * A parent who never answered keeps today's behaviour: every email, and the daily summary.
 */
class NotificationRouting
{
    public const WEEKLY_DIGEST = 'weekly_digest';

    public const DAILY_SUMMARY = 'daily_summary';

    public const NEEDS_YOU = 'needs_you';

    public static function wants(User $guardian, string $kind, string $channel): bool
    {
        $profile = $guardian->guardianProfile;

        if ($profile === null || $profile->update_channels === null) {
            // Never asked: the behaviour before PU-10 (email for everything; the app push where it existed).
            return true;
        }

        // M1: a needs-you message always reaches email, whatever channels were picked.
        if ($kind === self::NEEDS_YOU && $channel === 'email') {
            return true;
        }

        if (! $profile->wantsChannel($channel)) {
            return false;
        }

        return match ($kind) {
            self::WEEKLY_DIGEST => $profile->frequency() !== GuardianProfile::DIGEST_NEEDS_ME,
            self::DAILY_SUMMARY => $profile->frequency() === GuardianProfile::DIGEST_DAILY,
            default => true, // needs-you items reach every cadence
        };
    }

    /**
     * A channel the parent explicitly chose (never the pre-PU-10 default) — for the pushes that are
     * new with PU-10, so a parent who never answered gets exactly what they got before.
     */
    public static function chose(User $guardian, string $kind, string $channel): bool
    {
        return $guardian->guardianProfile?->update_channels !== null && self::wants($guardian, $kind, $channel);
    }

    /** "Hi Maria," — the greeting the parent chose, else their first name, else "Hi there,". */
    public static function greeting(User $guardian): string
    {
        $name = $guardian->guardianProfile?->salutation
            ?: ($guardian->guardianProfile !== null ? self::firstName($guardian) : null);

        return $name ? "Hi {$name}," : 'Hi there,';
    }

    /** The parent's first name for a greeting — skipping a title ("Dr. Ann Lee" → "Ann"); null for a placeholder name. */
    public static function firstName(User $guardian): ?string
    {
        if ($guardian->hasPlaceholderName()) {
            return null;
        }
        $words = preg_split('/\s+/', trim((string) $guardian->name)) ?: [];
        while (count($words) > 1 && preg_match('/^(mr|mrs|ms|miss|mx|dr|prof|rev|sir)\.?$/i', $words[0])) {
            array_shift($words);
        }

        return ($words[0] ?? '') !== '' ? $words[0] : null;
    }

    /** @return array<int, string> the Laravel notification channels for a guardian message */
    public static function via(User $guardian, string $kind): array
    {
        return self::wants($guardian, $kind, 'email') ? ['mail'] : [];
    }
}

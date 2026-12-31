<?php

namespace App\Models;

use Database\Factories\GuardianProfileFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * PW-01 — the grown-up's own profile (1:1 with a guardian user): who they are to the child, how they
 * want to hear from us, and how far they got in the parent onboarding wizard. The relationship
 * vocabulary is shared with co_parents.relationship.
 *
 * @property array<int, string>|null $update_channels
 * @property array<int, string>|null $answered
 */
class GuardianProfile extends Model
{
    /** @use HasFactory<GuardianProfileFactory> */
    use HasFactory;

    /** Who the grown-up is to the child — the one vocabulary for guardians and co-parents. */
    public const RELATIONSHIPS = [
        'mother' => 'Mum',
        'father' => 'Dad',
        'grandparent' => 'Grandparent',
        'aunt_uncle' => 'Aunt or uncle',
        'guardian' => 'Guardian',
        'sibling' => 'Older brother or sister',
        'tutor' => 'Tutor or teacher',
        'other' => 'Other',
    ];

    /** How the grown-up is called in a sentence about the child: "Kemar's mum". */
    public const RELATIONSHIP_NOUNS = [
        'mother' => 'mum',
        'father' => 'dad',
        'grandparent' => 'grandparent',
        'aunt_uncle' => 'aunt or uncle',
        'guardian' => 'guardian',
        'sibling' => 'big brother or sister',
        'tutor' => 'tutor',
    ];

    public const CHANNELS = ['push' => 'App notifications', 'email' => 'Email', 'whatsapp' => 'WhatsApp'];

    public const DIGEST_NEEDS_ME = 'needs_me';

    public const DIGEST_WEEKLY = 'weekly';

    public const DIGEST_DAILY = 'daily';

    public const DIGEST_FREQUENCIES = [
        self::DIGEST_NEEDS_ME => 'Only when something needs me',
        self::DIGEST_WEEKLY => 'A weekly digest',
        self::DIGEST_DAILY => 'Daily check-in + weekly digest',
    ];

    /** M2: what every parent got before PU-10 — the daily summary and the weekly digest. */
    public const DIGEST_DEFAULT = self::DIGEST_DAILY;

    /**
     * M1: the channels we can actually deliver today. WhatsApp stays hidden until a sender exists
     * (services.whatsapp.enabled).
     *
     * @return array<string, string>
     */
    public static function offeredChannels(): array
    {
        return config('services.whatsapp.enabled') ? self::CHANNELS : array_diff_key(self::CHANNELS, ['whatsapp' => true]);
    }

    /**
     * H2: the channels a parent effectively has now — the saved choice, else email plus the app
     * unless they turned app notifications off.
     *
     * @return array<int, string>
     */
    public static function currentChannels(User $guardian): array
    {
        return $guardian->guardianProfile?->update_channels
            ?? ($guardian->push_opt_out ? ['email'] : ['push', 'email']);
    }

    /** A dismissed "Finish setup" row stays away this long. */
    public const SNOOZE_DAYS = 14;

    protected $fillable = [
        'user_id',
        'relationship',
        'relationship_other',
        'salutation',
        'update_channels',
        'digest_frequency',
        'children_planned',
        'onboarding_step',
        'onboarding_furthest',
        'answered',
        'onboarded_at',
        'reminded_at',
    ];

    protected function casts(): array
    {
        return [
            'update_channels' => 'array',
            'answered' => 'array',
            'onboarded_at' => 'datetime',
            'reminded_at' => 'datetime',
            'children_planned' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * A stored relationship in parent words — a vocabulary key becomes its label; older free text
     * (co-parents invited before the vocabulary) is shown as typed.
     */
    public static function relationshipLabel(?string $value, ?string $other = null): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }

        if ($value === 'other') {
            return $other !== null && $other !== '' ? $other : self::RELATIONSHIPS['other'];
        }

        return self::RELATIONSHIPS[$value] ?? $value;
    }

    /** "mum", "grandparent", or the typed "other" — for "Kemar's mum". Null when unknown. */
    public function relationshipNoun(): ?string
    {
        if ($this->relationship === 'other') {
            return $this->relationship_other ? mb_strtolower($this->relationship_other) : null;
        }

        return self::RELATIONSHIP_NOUNS[$this->relationship] ?? null;
    }

    /** @return array<int, string> the channels the grown-up chose (email when never asked). */
    public function channels(): array
    {
        return $this->update_channels ?? ['email'];
    }

    public function wantsChannel(string $channel): bool
    {
        return in_array($channel, $this->channels(), true);
    }

    public function frequency(): string
    {
        return array_key_exists((string) $this->digest_frequency, self::DIGEST_FREQUENCIES)
            ? (string) $this->digest_frequency
            : self::DIGEST_DEFAULT;
    }

    public function hasAnswered(string $step): bool
    {
        return in_array($step, $this->answered ?? [], true);
    }

    public function markAnswered(string $step): void
    {
        $answered = $this->answered ?? [];
        if (! in_array($step, $answered, true)) {
            $answered[] = $step;
            $this->answered = $answered;
        }
    }

    /** The required "who are you" answer is in. */
    public function hasRelationship(): bool
    {
        return $this->relationship !== null && $this->relationship !== '';
    }

    /** "Finish setup" is snoozed for SNOOZE_DAYS after a dismiss. */
    public function isSnoozed(): bool
    {
        return $this->reminded_at !== null && $this->reminded_at->gt(now()->subDays(self::SNOOZE_DAYS));
    }
}

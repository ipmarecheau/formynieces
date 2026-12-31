<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** OC-01..05 — a parent's booked 15-minute onboarding call (Trinidad & Tobago time). */
class OnboardingCall extends Model
{
    public const STATUSES = ['requested', 'confirmed', 'completed', 'cancelled'];

    /**
     * TD-15 — each status in plain words with a badge colour. "booked" is a legacy status some
     * older rows carry; it reads as a booking that still needs confirming.
     *
     * @var array<string, array{0: string, 1: string}>
     */
    public const STATUS_BADGES = [
        'requested' => ['Requested', 'warning'],
        'booked' => ['Booked', 'warning'],
        'confirmed' => ['Confirmed', 'info'],
        'completed' => ['Done', 'success'],
        'cancelled' => ['Cancelled', 'danger'],
    ];

    public static function statusLabel(?string $status): string
    {
        return self::STATUS_BADGES[$status][0] ?? ucfirst((string) $status);
    }

    public static function statusColor(?string $status): string
    {
        return self::STATUS_BADGES[$status][1] ?? 'gray';
    }

    protected $fillable = [
        'parent_name',
        'email',
        'phone',
        'child_standard',
        'notes',
        'call_date',
        'call_time',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'call_date' => 'date:Y-m-d',
            'call_time' => 'datetime:H:i',
        ];
    }
}

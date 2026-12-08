<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * One evening of one live class (CL-02..11). Created on demand for the class's date; the
 * *_sent_at / *_checked_at stamps make the scheduled reminder, absence check and
 * after-class summary each fire exactly once.
 */
class ClassSession extends Model
{
    protected $fillable = [
        'class_group',
        'class_date',
        'starts_at',
        'ends_at',
        'covered',
        'groups',
        'reminder_sent_at',
        'absence_checked_at',
        'summary_sent_at',
        'cancelled_at',
        'cancel_reason',
    ];

    protected function casts(): array
    {
        return [
            'class_date' => 'date:Y-m-d',
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'groups' => 'array',
            'reminder_sent_at' => 'datetime',
            'absence_checked_at' => 'datetime',
            'summary_sent_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(ClassAttendance::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(ClassMessage::class);
    }

    public function liveQuestions(): HasMany
    {
        return $this->hasMany(LiveQuestion::class);
    }

    public function isRunning(?CarbonInterface $now = null): bool
    {
        $now ??= now();

        return $now->greaterThanOrEqualTo($this->starts_at) && $now->lessThan($this->ends_at);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

class StudentProgress extends Model
{
    /** A mastered level is locked this many days, then its re-mastery comes due (LL-23/24). */
    public const MAINTENANCE_DAYS = 14;

    /** LL-61: a Learned level's no-help re-check comes due this many days after she learned it. */
    public const RECHECK_DAYS = 2;

    /** After the due day she has this many days of grace before it decays to review (LL-17/25). */
    public const GRACE_DAYS = 5;

    protected $fillable = [
        'student_id',
        'module_id',
        'status',
        'mastered_at',
        'score',
        'previous_score',
        'current_rung',
        'current_streak',
        'streak_question_ids',
        'help_rounds',
        'parked_until',
        'reopen_step',
        'stuck_noted_at',
        'last_help_at',
        'confirmed_at',
        'topped_up_at',
        'exam_ready_at',
        'exam_check_missed_at',
        'objective_review_since',
    ];

    protected $casts = [
        'score' => 'integer',
        'previous_score' => 'integer',
        'current_rung' => 'integer',
        'current_streak' => 'integer',
        'streak_question_ids' => 'array',
        'mastered_at' => 'datetime',
        'help_rounds' => 'integer',
        'parked_until' => 'datetime',
        'stuck_noted_at' => 'datetime',
        'last_help_at' => 'datetime',
        'confirmed_at' => 'datetime',
        'topped_up_at' => 'datetime',
        'exam_ready_at' => 'datetime', // PB-21
        'exam_check_missed_at' => 'datetime', // PB-22
        'objective_review_since' => 'datetime', // RQ-06
    ];

    /** Statuses that are a level she conquered, whatever polish it is due. */
    public const CONQUERED_STATUSES = ['mastered', 'mastered_review'];

    /** LL-60: cleared Tricky (or tested out) but not yet confirmed by the no-help re-check. */
    public function isLearned(): bool
    {
        return $this->status === 'mastered' && $this->confirmed_at === null;
    }

    /**
     * Loop v2 audit #2: a missed re-check sent her back to Medium for a top-up. She keeps the star —
     * the level stays conquered for the map, island locks, the gate and the week — until she re-climbs.
     */
    public function isToppingUp(): bool
    {
        return $this->topped_up_at !== null && ! in_array($this->status, self::CONQUERED_STATUSES, true);
    }

    /** A level that counts as conquered: mastered, due a polish, or being topped up after a missed re-check. */
    public function keepsStar(): bool
    {
        return in_array($this->status, self::CONQUERED_STATUSES, true) || $this->isToppingUp();
    }

    /**
     * RQ-06: a Mastered level whose objectives are on her real-question review schedule has no clock
     * review — the objective schedule replaces the 14-day re-check (Isaac, 2026-12-30).
     */
    public function isReviewedByObjectives(): bool
    {
        return $this->objective_review_since !== null && ! $this->isLearned();
    }

    /**
     * When the next re-check comes due: two days after Learned, two weeks after Mastered (LL-61).
     * Null for a level reviewed by its objectives (RQ-06): no clock re-check, no decay by the clock.
     */
    public function reviewDueAt(): ?Carbon
    {
        if ($this->isReviewedByObjectives()) {
            return null;
        }

        return $this->mastered_at?->copy()->addDays($this->isLearned() ? self::RECHECK_DAYS : self::MAINTENANCE_DAYS);
    }

    /** LL-55: the level is resting until tomorrow after she got stuck again. */
    public function isParked(): bool
    {
        return $this->parked_until !== null && $this->parked_until->isFuture();
    }

    /**
     * True while a mastered level sits in its grace window — past the due day
     * (mastered_at + 14d) but before it decays to review (+5d more). This is the
     * "needs review" state the map glows red for (LL-25).
     */
    public function isDueForReview(): bool
    {
        if ($this->status !== 'mastered' || $this->mastered_at === null) {
            return false;
        }

        $due = $this->reviewDueAt();
        if ($due === null) {
            return false;
        }
        $graceEnd = $due->copy()->addDays(self::GRACE_DAYS);

        return now()->gte($due) && now()->lt($graceEnd);
    }

    /**
     * True once a mastered level's grace has fully passed without re-mastery, so
     * it must decay to review (LL-17). Past mastered_at + 14d window + 5d grace.
     */
    public function hasDecayed(?Carbon $asOf = null): bool
    {
        if ($this->status !== 'mastered' || $this->mastered_at === null) {
            return false;
        }

        $asOf ??= now();
        $due = $this->reviewDueAt();
        if ($due === null) {
            return false;
        }
        $graceEnd = $due->addDays(self::GRACE_DAYS);

        return $asOf->gte($graceEnd);
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function module(): BelongsTo
    {
        return $this->belongsTo(SyllabusModule::class, 'module_id');
    }
}

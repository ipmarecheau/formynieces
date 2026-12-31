<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * PB-05..25 — one online attempt at real SEA questions: a full exam sitting, a drill by topic or
 * objective, or a level's exam check. Items hold each question version, the answer, mark and time.
 */
class PastPaperAttempt extends Model
{
    public const MODE_EXAM = 'exam';

    public const MODE_DRILL = 'drill';

    public const MODE_CHECK = 'check';

    /** RQ-14: today's mission real questions, checked one at a time. */
    public const MODE_MISSION = 'mission';

    /** RQ-16: the weekly mixed tide, timed and handed in like a paper. */
    public const MODE_TIDE = 'tide';

    public const STRATEGY_ORIGINAL = 'original';

    public const STRATEGY_FRESH = 'fresh';

    protected $fillable = [
        'student_id', 'mode', 'past_paper_id', 'syllabus_module_id', 'sea_objective_id', 'version_strategy',
        'time_limit_seconds', 'started_at', 'submitted_at', 'seconds_used', 'score', 'auto_marks',
        'open_marks', 'strand_breakdown', 'passed',
    ];

    protected $casts = [
        'started_at' => 'datetime',
        'submitted_at' => 'datetime',
        'strand_breakdown' => 'array',
        'passed' => 'boolean',
        'time_limit_seconds' => 'integer',
        'seconds_used' => 'integer',
        'score' => 'integer',
        'auto_marks' => 'integer',
        'open_marks' => 'integer',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function paper(): BelongsTo
    {
        return $this->belongsTo(PastPaper::class, 'past_paper_id');
    }

    public function module(): BelongsTo
    {
        return $this->belongsTo(SyllabusModule::class, 'syllabus_module_id');
    }

    public function objective(): BelongsTo
    {
        return $this->belongsTo(SeaObjective::class, 'sea_objective_id');
    }

    public function items(): HasMany
    {
        return $this->hasMany(PastPaperAttemptItem::class)->orderBy('position');
    }

    public function scopeSubmitted(Builder $query): Builder
    {
        return $query->whereNotNull('submitted_at');
    }

    public function isSubmitted(): bool
    {
        return $this->submitted_at !== null;
    }

    /** PB-16/RQ-14: drills and mission questions are marked one question at a time. */
    public function marksOneAtATime(): bool
    {
        return in_array($this->mode, [self::MODE_DRILL, self::MODE_MISSION], true);
    }

    /** Seconds left on the clock, or null for an untimed attempt. */
    public function secondsRemaining(): ?int
    {
        if ($this->time_limit_seconds === null) {
            return null;
        }

        return max(0, $this->time_limit_seconds - (int) $this->started_at->diffInSeconds(now()));
    }

    /** PB-11: a timed attempt whose clock has run out. */
    public function isOutOfTime(): bool
    {
        return $this->time_limit_seconds !== null && $this->secondsRemaining() === 0;
    }

    /** Score as a whole percentage of the auto-marked total. */
    public function percent(): ?int
    {
        if ($this->score === null || ! $this->auto_marks) {
            return null;
        }

        return (int) round($this->score / $this->auto_marks * 100);
    }
}

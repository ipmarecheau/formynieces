<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StudentJourney extends Model
{
    protected $fillable = [
        'student_id',
        'journey_start',
        'exam_date',
        'pace_status',
        'weeks_behind',
        'cap_review_required',
        'required_pace',
        'pace_recalculated_at',
        'plan_mode',
        'sprint_module_ids',
        'sprint_started_at',
        'sprint_completed_at',
        'plan_changed_by',
        'plan_changed_at',
        'daily_minutes',
        'needed_weekly_pace',
        'actual_weekly_pace',
        'tailored_weekly_cap',
        'pace_gap_flagged',
        'pace_gap_choice',
        'pace_gap_choice_at',
    ];

    protected $casts = [
        'journey_start' => 'date:Y-m-d',
        'exam_date' => 'date:Y-m-d',
        'weeks_behind' => 'integer',
        'cap_review_required' => 'boolean',
        'required_pace' => 'integer',
        'pace_recalculated_at' => 'datetime',
        'sprint_module_ids' => 'array',
        'sprint_started_at' => 'date:Y-m-d',
        'sprint_completed_at' => 'datetime',
        'plan_changed_by' => 'integer',
        'plan_changed_at' => 'datetime',
        'daily_minutes' => 'integer',
        'needed_weekly_pace' => 'float',
        'actual_weekly_pace' => 'float',
        'tailored_weekly_cap' => 'integer',
        'pace_gap_flagged' => 'boolean',
        'pace_gap_choice_at' => 'datetime',
    ];

    /** SS-01: the plan modes a guardian may choose. */
    public const PLAN_STANDARD = 'standard';

    public const PLAN_SPRINT_3M = 'sprint_3m';

    public const PLAN_SPRINT_1M = 'sprint_1m';

    public const PLAN_MODES = [self::PLAN_STANDARD, self::PLAN_SPRINT_3M, self::PLAN_SPRINT_1M];

    /** PC-08: the guardian's answers to a pace-gap flag. */
    public const GAP_MORE_TIME = 'more_time';

    public const GAP_NARROW_FOCUS = 'narrow_focus';

    public const GAP_ACCEPT_PARTIAL = 'accept_partial';

    public function isSprint(): bool
    {
        return in_array($this->plan_mode, [self::PLAN_SPRINT_3M, self::PLAN_SPRINT_1M], true);
    }

    /**
     * SS-04: the modules her plan covers — the sprint's snapshot, or null for the whole syllabus.
     *
     * @return array<int, int>|null
     */
    public function sprintModuleIds(): ?array
    {
        if (! $this->isSprint() || $this->sprint_module_ids === null) {
            return null;
        }

        return array_map('intval', $this->sprint_module_ids);
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /** AP-03: who last changed the plan or the daily minutes (guardian, admin or teacher). */
    public function planChangedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'plan_changed_by');
    }
}

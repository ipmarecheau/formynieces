<?php

namespace App\Models;

use Database\Factories\ObjectiveReviewFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * RQ-05..12 — one MOE objective on a child's review schedule: its Leitner box, when it is next due,
 * and how her real-question answers on it have gone.
 */
class ObjectiveReview extends Model
{
    /** @use HasFactory<ObjectiveReviewFactory> */
    use HasFactory;

    protected $fillable = [
        'student_id', 'sea_objective_id', 'box', 'due_at', 'last_seen_at', 'last_correct',
        'right_count', 'miss_count', 'misses_in_row',
    ];

    protected $casts = [
        'box' => 'integer',
        'due_at' => 'datetime',
        'last_seen_at' => 'datetime',
        'last_correct' => 'boolean',
        'right_count' => 'integer',
        'miss_count' => 'integer',
        'misses_in_row' => 'integer',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function objective(): BelongsTo
    {
        return $this->belongsTo(SeaObjective::class, 'sea_objective_id');
    }

    public function isDue(): bool
    {
        return $this->due_at->lte(now());
    }
}

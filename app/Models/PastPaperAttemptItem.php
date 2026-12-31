<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** PB-09/10 — one question version inside an attempt: her answer, its mark and the seconds she spent. */
class PastPaperAttemptItem extends Model
{
    protected $fillable = [
        'past_paper_attempt_id', 'past_paper_question_version_id', 'position', 'response',
        'is_correct', 'marks_awarded', 'max_marks', 'seconds_spent', 'answered_at', 'checked_at',
    ];

    protected $casts = [
        'response' => 'array',
        'is_correct' => 'boolean',
        'marks_awarded' => 'integer',
        'max_marks' => 'integer',
        'seconds_spent' => 'integer',
        'position' => 'integer',
        'answered_at' => 'datetime',
        'checked_at' => 'datetime',
    ];

    public function attempt(): BelongsTo
    {
        return $this->belongsTo(PastPaperAttempt::class, 'past_paper_attempt_id');
    }

    public function version(): BelongsTo
    {
        return $this->belongsTo(PastPaperQuestionVersion::class, 'past_paper_question_version_id');
    }
}

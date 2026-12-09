<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** ED-02: one child's sitting of a drill — one answer per question, marked by the app. */
class ExamDrillAttempt extends Model
{
    protected $fillable = ['exam_drill_id', 'student_id', 'answers', 'score', 'total', 'started_at', 'finished_at'];

    protected function casts(): array
    {
        return [
            'answers' => 'array',
            'score' => 'integer',
            'total' => 'integer',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
        ];
    }

    public function drill(): BelongsTo
    {
        return $this->belongsTo(ExamDrill::class, 'exam_drill_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function percent(): ?int
    {
        return $this->total ? (int) round($this->score / $this->total * 100) : null;
    }
}

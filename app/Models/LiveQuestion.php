<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** A live quiz question the teacher launched to the whole class (CL-08..10). */
class LiveQuestion extends Model
{
    public const STATUS_OPEN = 'open';

    public const STATUS_CLOSED = 'closed';

    public const STATUS_REVEALED = 'revealed';

    protected $fillable = [
        'class_session_id',
        'practice_question_id',
        'syllabus_module_id',
        'prompt',
        'options',
        'correct_index',
        'status',
        'closes_at',
        'revealed_at',
        'recorded_at',
    ];

    protected function casts(): array
    {
        return [
            'options' => 'array',
            'correct_index' => 'integer',
            'closes_at' => 'datetime',
            'revealed_at' => 'datetime',
            'recorded_at' => 'datetime',
        ];
    }

    public function classSession(): BelongsTo
    {
        return $this->belongsTo(ClassSession::class);
    }

    /** CL-10/15: the topic this question is evidence for, if any. */
    public function module(): BelongsTo
    {
        return $this->belongsTo(SyllabusModule::class, 'syllabus_module_id');
    }

    public function practiceQuestion(): BelongsTo
    {
        return $this->belongsTo(PracticeQuestion::class);
    }

    public function answers(): HasMany
    {
        return $this->hasMany(LiveAnswer::class);
    }

    /** Open for answers: not closed by hand, and the time limit (if any) has not run out. */
    public function acceptsAnswers(): bool
    {
        return $this->status === self::STATUS_OPEN
            && ($this->closes_at === null || now()->lessThan($this->closes_at));
    }
}

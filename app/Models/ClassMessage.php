<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Something the teacher sent ONE child during class (CL-06/07): a practice set for their
 * group, or a private nudge. Only that child ever sees it.
 */
class ClassMessage extends Model
{
    public const KIND_PRACTICE = 'practice';

    public const KIND_NUDGE = 'nudge';

    protected $fillable = ['class_session_id', 'student_id', 'kind', 'syllabus_module_id', 'body', 'seen_at'];

    protected function casts(): array
    {
        return ['seen_at' => 'datetime'];
    }

    public function classSession(): BelongsTo
    {
        return $this->belongsTo(ClassSession::class);
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function module(): BelongsTo
    {
        return $this->belongsTo(SyllabusModule::class, 'syllabus_module_id');
    }
}

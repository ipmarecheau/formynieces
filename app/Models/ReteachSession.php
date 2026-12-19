<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * An AI-assisted re-teach a student is pulled into after struggling in practice (LL-14…16, LL-22).
 * Open while `completed_at` and `expired_at` are null; completed once she proves understanding
 * (two typed answers right), which returns her to practice on the rung she left (LL-30).
 * An abandoned session expires after EXPIRY_DAYS so help can trigger again (LL-31).
 */
class ReteachSession extends Model
{
    public const TRIGGER_STREAK = 'streak';   // hard misses in a row (three on Easy, two above — LL-32)

    public const TRIGGER_WINDOW = 'window';   // five hard misses in the last seven

    /** Correct typed answers needed to prove understanding and exit the re-teach (LL-16, shortened by LL-33). */
    public const PROOF_TARGET = 2;

    /** An open re-teach she walked away from closes itself after this many days (LL-31). */
    public const EXPIRY_DAYS = 3;

    protected $fillable = [
        'student_id',
        'module_id',
        'trigger',
        'correct_count',
        'remediation_cycles',
        'left_in_progress_at',
        'lesson_completed_at',
        'started_at',
        'completed_at',
        'expired_at',
        'sayback_unconfirmed',
    ];

    protected $casts = [
        'correct_count' => 'integer',
        'remediation_cycles' => 'integer',
        'sayback_unconfirmed' => 'integer',
        'left_in_progress_at' => 'datetime',
        'lesson_completed_at' => 'datetime',
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
        'expired_at' => 'datetime',
    ];

    public function isComplete(): bool
    {
        return $this->completed_at !== null;
    }

    /** Whether she has worked back through the lesson part, so the typed proof is open (LL-31). */
    public function lessonDone(): bool
    {
        return $this->lesson_completed_at !== null;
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

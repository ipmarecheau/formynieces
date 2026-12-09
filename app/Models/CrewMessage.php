<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** CR-03: one message in a crew chat. A blocked message is kept for the teacher, never shown. */
class CrewMessage extends Model
{
    public const SHOWN = 'shown';

    public const BLOCKED = 'blocked';

    protected $fillable = ['crew_id', 'student_id', 'body', 'status', 'blocked_reason'];

    public function crew(): BelongsTo
    {
        return $this->belongsTo(Crew::class);
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }
}

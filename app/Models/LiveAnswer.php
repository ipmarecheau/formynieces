<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** One child's answer to a live quiz question (CL-08..10). */
class LiveAnswer extends Model
{
    protected $fillable = ['live_question_id', 'student_id', 'chosen_index', 'is_correct'];

    protected function casts(): array
    {
        return ['chosen_index' => 'integer', 'is_correct' => 'boolean'];
    }

    public function liveQuestion(): BelongsTo
    {
        return $this->belongsTo(LiveQuestion::class);
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** ED-01: the fortnightly exam-style drill a class sits in class time. */
class ExamDrill extends Model
{
    protected $fillable = ['class_group', 'held_on', 'question_ids', 'minutes'];

    protected function casts(): array
    {
        return [
            'held_on' => 'date:Y-m-d',
            'question_ids' => 'array',
            'minutes' => 'integer',
        ];
    }

    public function attempts(): HasMany
    {
        return $this->hasMany(ExamDrillAttempt::class);
    }
}

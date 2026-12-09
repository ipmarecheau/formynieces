<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** CP-01: one topic in a class's plan, pinned to the class day that clarifies it. */
class ClassPlanTopic extends Model
{
    protected $fillable = ['class_group', 'syllabus_module_id', 'class_date', 'position'];

    protected function casts(): array
    {
        return [
            'class_date' => 'date:Y-m-d',
            'position' => 'integer',
        ];
    }

    public function module(): BelongsTo
    {
        return $this->belongsTo(SyllabusModule::class, 'syllabus_module_id');
    }
}

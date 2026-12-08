<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** Homework set for one class (HW-01). Each child in the class gets a submission row. */
class HomeworkAssignment extends Model
{
    protected $fillable = ['class_group', 'title', 'instructions', 'due_on', 'worksheet_path', 'reminder_sent_at'];

    protected function casts(): array
    {
        return [
            'due_on' => 'date:Y-m-d',
            'reminder_sent_at' => 'datetime',
        ];
    }

    public function submissions(): HasMany
    {
        return $this->hasMany(HomeworkSubmission::class);
    }

    /** The end of the due day — anything handed in after this is late (HW-08). */
    public function dueAt(): CarbonInterface
    {
        return $this->due_on->copy()->endOfDay();
    }
}

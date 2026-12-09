<?php

namespace App\Models;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** Homework set for one class (HW-01). Each child in the class gets a submission row. */
class HomeworkAssignment extends Model
{
    /** HW-11: photos of paper work, marked by the teacher. */
    public const KIND_PAPER = 'paper';

    /** HW-11: a drill on the topic in the app, marked by the app. */
    public const KIND_APP = 'app';

    protected $fillable = ['class_group', 'syllabus_module_id', 'kind', 'questions', 'title', 'instructions', 'due_on', 'worksheet_path', 'reminder_sent_at'];

    protected function casts(): array
    {
        return [
            'due_on' => 'date:Y-m-d',
            'reminder_sent_at' => 'datetime',
            'questions' => 'integer',
        ];
    }

    public function module(): BelongsTo
    {
        return $this->belongsTo(SyllabusModule::class, 'syllabus_module_id');
    }

    public function isApp(): bool
    {
        return $this->kind === self::KIND_APP;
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

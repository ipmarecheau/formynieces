<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** One uploaded page (photo or PDF) of a homework submission, stored on the private disk. */
class HomeworkPage extends Model
{
    protected $fillable = ['homework_submission_id', 'path', 'mime', 'position'];

    public function submission(): BelongsTo
    {
        return $this->belongsTo(HomeworkSubmission::class, 'homework_submission_id');
    }

    public function isImage(): bool
    {
        return str_starts_with($this->mime, 'image/');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/** CP-08: the teacher's weekly note on one child, shown on top of the parent's class view. */
class TeacherNote extends Model
{
    protected $fillable = ['student_id', 'week_start', 'body', 'author_id'];

    protected function casts(): array
    {
        return ['week_start' => 'date:Y-m-d'];
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }
}

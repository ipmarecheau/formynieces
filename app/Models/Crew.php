<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** CR-01: a crew of about six children in one class, kept after class, with its own chatroom. */
class Crew extends Model
{
    protected $fillable = ['class_group', 'name'];

    public function members(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'crew_members', 'crew_id', 'student_id')->withTimestamps();
    }

    public function messages(): HasMany
    {
        return $this->hasMany(CrewMessage::class);
    }
}

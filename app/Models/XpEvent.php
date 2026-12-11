<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** XP-10: one action that earned XP. XP only ever rises — rows are never removed or reduced. */
class XpEvent extends Model
{
    protected $fillable = ['student_id', 'source', 'reference', 'points', 'awarded_on', 'celebrated_at'];

    protected function casts(): array
    {
        return ['points' => 'integer', 'awarded_on' => 'date:Y-m-d', 'celebrated_at' => 'datetime'];
    }
}

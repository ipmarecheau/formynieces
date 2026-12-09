<?php

namespace App\Models;

use App\Services\Auth\AppPairing;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * FR-05: a single-use 6-digit Kids app sign-in code, valid for {@see AppPairing::MINUTES}.
 */
class AppPairCode extends Model
{
    protected $fillable = ['student_id', 'created_by', 'code', 'expires_at', 'used_at'];

    protected function casts(): array
    {
        return [
            'expires_at' => 'datetime',
            'used_at' => 'datetime',
        ];
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /** @param  Builder<AppPairCode>  $query */
    public function scopeActive(Builder $query): void
    {
        $query->whereNull('used_at')->where('expires_at', '>', now());
    }
}

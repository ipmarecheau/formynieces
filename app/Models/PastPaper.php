<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PastPaper extends Model
{
    protected $fillable = [
        'title', 'subject', 'provenance', 'source_ref', 'is_published',
        'year', 'exam_code', 'duration_minutes', 'total_marks', 'start_page',
    ];

    /** PB-01: provenance of the papers imported from the AntigravityPastPapers repo. */
    public const SEA_REPLICA = 'sea_replica';

    protected $casts = ['is_published' => 'boolean', 'year' => 'integer', 'duration_minutes' => 'integer', 'total_marks' => 'integer', 'start_page' => 'integer'];

    public function questions(): HasMany
    {
        return $this->hasMany(PastPaperQuestion::class)->orderBy('number');
    }

    /** PB-01: only the imported SEA replica papers. */
    public function scopeSeaReplica(Builder $query): Builder
    {
        return $query->where('provenance', self::SEA_REPLICA);
    }

    /** PB-05: the paper's attempts (exam sittings) in the simulator. */
    public function attempts(): HasMany
    {
        return $this->hasMany(PastPaperAttempt::class);
    }

    public function publishedQuestions(): HasMany
    {
        return $this->questions()->where('qc_status', 'approved')->where('is_withdrawn', false);
    }
}

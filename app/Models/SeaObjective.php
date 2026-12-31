<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

/**
 * PB-02 — one of the 189 official MOE SEA Mathematics objectives (Assessment Framework 2025–2028).
 * The id IS the MOE objective number, so "#58" is SeaObjective::find(58).
 */
class SeaObjective extends Model
{
    public $incrementing = false;

    protected $fillable = ['id', 'subject', 'strand', 'subtopic', 'process', 'text'];

    /** Strand order as the papers and reports show it. */
    public const STRANDS = ['Number', 'Measurement', 'Geometry', 'Statistics'];

    /** Our syllabus modules that teach this objective (the primary one first). */
    public function modules(): BelongsToMany
    {
        return $this->belongsToMany(SyllabusModule::class, 'sea_objective_module')
            ->withPivot('is_primary')
            ->orderByPivot('is_primary', 'desc');
    }

    /** The past-paper questions that test this objective. */
    public function questions(): BelongsToMany
    {
        return $this->belongsToMany(PastPaperQuestion::class, 'past_paper_question_objective');
    }

    public function label(): string
    {
        return "#{$this->id} {$this->text}";
    }
}

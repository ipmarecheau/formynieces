<?php

namespace App\Models;

use App\Services\PastPapers\SvgSanitizer;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PastPaperQuestion extends Model
{
    protected $fillable = [
        'past_paper_id', 'syllabus_module_id', 'seed_question_id', 'number', 'item_type',
        'prompt', 'options', 'illustration_svg', 'correct_answer', 'mark_scheme', 'marks', 'objective',
        'difficulty', 'provenance', 'qc_status', 'qc_reason', 'is_withdrawn',
        'spec_key', 'section', 'answer_type', 'answer_meta', 'render_source',
    ];

    protected $casts = ['options' => 'array', 'mark_scheme' => 'array', 'is_withdrawn' => 'boolean', 'answer_meta' => 'array', 'section' => 'integer', 'marks' => 'integer'];

    public function getSafeIllustrationSvgAttribute(): ?string
    {
        return SvgSanitizer::clean($this->illustration_svg);
    }

    public function paper(): BelongsTo
    {
        return $this->belongsTo(PastPaper::class, 'past_paper_id');
    }

    public function module(): BelongsTo
    {
        return $this->belongsTo(SyllabusModule::class, 'syllabus_module_id');
    }

    public function seed(): BelongsTo
    {
        return $this->belongsTo(self::class, 'seed_question_id');
    }

    /** PB-01: the original (version 0) and its drill versions (1..N, 60 in the current bank). */
    public function versions(): HasMany
    {
        return $this->hasMany(PastPaperQuestionVersion::class)->orderBy('version');
    }

    /** PB-02: the MOE SEA objectives this question tests, primary first. */
    public function objectives(): BelongsToMany
    {
        return $this->belongsToMany(SeaObjective::class, 'past_paper_question_objective')
            ->withPivot('position')
            ->orderByPivot('position');
    }
}

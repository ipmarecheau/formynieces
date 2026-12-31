<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * PB-01 — one rendered version of a past-paper question: version 0 is the original exam question,
 * 1..N (60 in the current bank) are the repo's verified drill versions. The HTML is exactly what the repo's render() produced.
 * The answer and worked solution never leave the server before an attempt is marked (PB-08).
 */
class PastPaperQuestionVersion extends Model
{
    protected $fillable = [
        'past_paper_question_id', 'version', 'params', 'prompt_html', 'diagram_html',
        'answer', 'sample_text', 'solution_html', 'solution_steps', 'steps_status',
    ];

    protected $casts = [
        'version' => 'integer',
        'params' => 'array',
        'answer' => 'array',
        'sample_text' => 'array',
        'solution_steps' => 'array',
    ];

    /** PB-18: steps checked against the stored answer and kept. */
    public const STEPS_VERIFIED = 'verified';

    /** PB-18: generation tried and failed verification — the stored worked solution is used instead. */
    public const STEPS_FAILED = 'failed';

    public function question(): BelongsTo
    {
        return $this->belongsTo(PastPaperQuestion::class, 'past_paper_question_id');
    }

    public function isOriginal(): bool
    {
        return $this->version === 0;
    }

    /**
     * The diagram as the child sees it before marking: symmetry-grid solution overlays (.sym-sol)
     * are removed so the answer is not in the page (PB-08).
     */
    public function examDiagramHtml(): string
    {
        if (! str_contains($this->diagram_html, 'sym-sol')) {
            return $this->diagram_html;
        }

        return (string) preg_replace(
            ['~<g\b[^>]*class="sym-sol"[^>]*>.*?</g>~s', '~<(polyline|polygon|path|line)\b[^>]*class="sym-sol"[^>]*/>~s'],
            '',
            $this->diagram_html,
        );
    }
}

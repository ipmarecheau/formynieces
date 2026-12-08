<?php

namespace App\Services\Homework;

use App\Models\HomeworkSubmission;
use App\Services\SchoolJournal\OcrService;
use Illuminate\Support\Facades\Storage;
use Throwable;

/**
 * HW-09: reads handwritten homework with the same vision pipeline as the school journal
 * (SJ-07) and leaves the teacher a typed-out reading plus a suggested mark and comment.
 * It is only ever a suggestion: it never sets the mark and never notifies the family.
 * Any failure leaves the submission exactly as it was.
 */
class HomeworkReader
{
    public function __construct(private readonly OcrService $ocr) {}

    public function suggest(HomeworkSubmission $submission): void
    {
        $page = $submission->pages()->get()->first(fn ($p) => $p->isImage());

        if ($page === null) {
            return;
        }

        try {
            $result = $this->ocr->digitize(Storage::disk('local')->path($page->path), $page->mime);
        } catch (Throwable) {
            return;
        }

        if ($result === null) {
            return;
        }

        $questions = collect((array) ($result['questions'] ?? []));
        $lines = $questions->map(function (array $q): string {
            $mark = match ($q['is_correct'] ?? null) {
                true => ' ✓',
                false => ' ✗',
                default => '',
            };

            return 'Q'.($q['number'] ?? '?').': '.trim((string) ($q['student_answer'] ?? '—')).$mark;
        });

        $judged = $questions->filter(fn (array $q): bool => isset($q['is_correct']));
        $right = $judged->where('is_correct', true)->count();
        $toCheck = $judged->where('is_correct', false)->pluck('number')->filter()->implode(', ');

        $submission->update([
            'ai_reading' => $lines->isNotEmpty() ? $lines->implode("\n") : (string) ($result['text'] ?? ''),
            'ai_suggested_mark' => $judged->isNotEmpty() ? "{$right}/{$judged->count()}" : null,
            'ai_suggested_comment' => $judged->isEmpty() ? null
                : ($toCheck === '' ? 'Lovely work — every answer looks right.' : "Good effort. Have another look at question {$toCheck}."),
        ]);
    }
}

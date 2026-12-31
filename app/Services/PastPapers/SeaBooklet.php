<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaperAttempt;
use App\Models\PastPaperAttemptItem;
use Illuminate\Support\Collection;

/**
 * PB-06 — lays an attempt out as exam booklet pages, the same way the repo's
 * framework/build_html.mjs paginateQuestions() does: a new page per section, at most 3 questions a
 * page in Section 1, 2 in Section 2, 1 in Section 3, or where a question asks for a new page.
 */
class SeaBooklet
{
    private const PER_PAGE = [1 => 3, 2 => 2, 3 => 1];

    /**
     * @return list<array{heading: ?string, printed_page: int, items: Collection<int, PastPaperAttemptItem>, is_last: bool}>
     */
    public function pages(PastPaperAttempt $attempt): array
    {
        $items = $attempt->items()->with('version.question.objectives', 'version.question.paper')->get();
        $start = $attempt->mode === PastPaperAttempt::MODE_EXAM ? ($attempt->paper?->start_page ?: 1) : 1;
        $pages = [];
        $current = null;
        $lastSection = null;

        foreach ($items as $item) {
            $question = $item->version->question;
            $section = (int) ($question->section ?: 1);
            $max = self::PER_PAGE[$section] ?? 1;
            $newPage = (bool) ($question->answer_meta['new_page'] ?? false);

            if ($current === null || $section !== $lastSection || $newPage || $current['items']->count() >= $max) {
                if ($current !== null) {
                    $pages[] = $current;
                }
                $current = [
                    'heading' => $section !== $lastSection ? "SECTION {$section}" : null,
                    'printed_page' => $start + count($pages),
                    'items' => collect(),
                    'is_last' => false,
                ];
                $lastSection = $section;
            }
            $current['items']->push($item);
        }
        if ($current !== null) {
            $current['is_last'] = true;
            $pages[] = $current;
        }

        return $pages;
    }
}

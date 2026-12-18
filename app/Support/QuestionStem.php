<?php

declare(strict_types=1);

namespace App\Support;

/**
 * Loop re-audit 2 (N14): many bank questions are half sentences ending in "?" — "A paragraph should
 * hold one main?" — which a child reads as a broken question. Shown as a fill-in instead: "A paragraph
 * should hold one main ___." Real questions ("What is…?", "Which…?"), sums ("3/5 of 20 = ?") and
 * rich (HTML) prompts are left alone. Display only — the stored prompt and its content hash never change.
 */
final class QuestionStem
{
    private const QUESTION_WORDS = '/\b(what|which|who|whom|whose|why|when|where|how)\b|^(is|are|was|were|do|does|did|can|could|should|would|will|has|have|had)\b/iu';

    public static function readable(string $prompt): string
    {
        $text = trim($prompt);
        if ($text === '' || str_contains($text, '<') || str_contains($text, '___')
            || ! str_ends_with($text, '?') || preg_match('/=\s*\?$/u', $text) === 1
            || preg_match(self::QUESTION_WORDS, $text) === 1) {
            return $prompt;
        }

        $stem = rtrim(mb_substr($text, 0, -1));

        // "text-to-?" joins straight onto the blank; anything else gets a space before it.
        return (str_ends_with($stem, '-') ? $stem : $stem.' ').'___.';
    }
}

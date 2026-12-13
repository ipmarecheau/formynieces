<?php

declare(strict_types=1);

namespace App\Support;

/**
 * The strand taxonomy for the diagnostic banner: every strand buckets into one of four
 * kinds of question, each with its own icon. These are subjects, not places, so the only
 * islands a child ever meets are the Voyage's own (journey audit).
 */
final class IslandTaxonomy
{
    private const STORY_COVE = ['Comprehension', 'Poetry', 'Media'];

    private const WORD_HARBOUR = ['Spelling', 'Punctuation', 'Capitalisation', 'Grammar'];

    /**
     * @return array{0:string,1:string} [question kind, icon]
     */
    public static function resolve(string $strand, string $subject): array
    {
        if ($subject === 'Writing' || $strand === 'Writing') {
            return ['Writing', '🪶'];
        }
        if (in_array($strand, self::STORY_COVE, true)) {
            return ['Stories', '📖'];
        }
        if (in_array($strand, self::WORD_HARBOUR, true)) {
            return ['Words', '✏️'];
        }

        return ['Numbers', '🔢'];
    }
}

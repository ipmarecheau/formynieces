<?php

namespace App\Support;

/**
 * SaybackJudge — the deterministic half of judging a child's "say the rule back" (LL-50/51).
 *
 * `isGibberish()` screens out key-mashing, one-word answers and "idk" before anything else, so they
 * can never pass (and are never sent to the AI judge). `coversRule()` is the fallback judge used when
 * the AI judge is out of budget or unreachable: the answer must reuse enough of the rule's key words.
 */
class SaybackJudge
{
    /** Words that carry no meaning of the rule on their own. */
    private const STOPWORDS = [
        'the', 'and', 'then', 'than', 'that', 'this', 'with', 'when', 'what', 'you', 'your', 'are', 'was',
        'for', 'from', 'into', 'its', 'it', 'is', 'a', 'an', 'to', 'of', 'in', 'on', 'or', 'if',
        'be', 'by', 'as', 'at', 'so', 'do', 'does', 'can', 'just', 'like', 'have', 'has', 'they', 'them',
        'we', 'our', 'me', 'my', 'word', 'words', 'thing', 'things', 'one', 'ones',
    ];

    private const NON_ANSWERS = ['idk', 'dunno', 'i dont know', "i don't know", 'dont know', 'no idea', 'nothing', 'hmm', 'ok', 'okay', 'yes', 'no'];

    /** An answer that cannot be a restated rule: key-mashing, fewer than three real words, or a non-answer. */
    public static function isGibberish(string $said): bool
    {
        $clean = strtolower(trim(preg_replace('/\s+/', ' ', $said) ?? ''));
        if ($clean === '' || in_array(trim($clean, ' .!?'), self::NON_ANSWERS, true)) {
            return true;
        }

        $realWords = array_filter(self::tokens($clean), fn (string $word): bool => self::looksLikeAWord($word));

        return count($realWords) < 3;
    }

    /** Whether the answer reuses enough of the rule's key words: two and 40% of them, or any four. */
    public static function coversRule(string $said, string $rule): bool
    {
        if (self::isGibberish($said)) {
            return false;
        }

        $ruleKeys = self::keyStems($rule);
        if ($ruleKeys === []) {
            return true;
        }

        $hits = count(array_intersect($ruleKeys, self::keyStems($said)));

        return ($hits >= min(2, count($ruleKeys)) && $hits / count($ruleKeys) >= 0.4) || $hits >= 4;
    }

    /** @return list<string> */
    private static function tokens(string $text): array
    {
        return array_values(array_filter(preg_split("/[^a-z0-9']+/", strtolower($text)) ?: []));
    }

    /**
     * The text's meaningful words, cut to a short stem so "changes" matches "change". Single letters
     * a rule names on purpose (the y and i in "change y to i") are kept.
     *
     * @return list<string>
     */
    private static function keyStems(string $text): array
    {
        $stems = [];
        foreach (self::tokens($text) as $word) {
            if (in_array($word, self::STOPWORDS, true)) {
                continue;
            }
            if (strlen($word) === 2 && ! ctype_digit($word)) {
                continue;
            }
            $stems[] = substr(strlen($word) > 3 ? rtrim($word, 's') : $word, 0, 5);
        }

        return array_values(array_unique($stems));
    }

    /** A real word has a vowel (or is a number, or a lone letter), and isn't one letter repeated or a consonant run. */
    private static function looksLikeAWord(string $word): bool
    {
        if (ctype_digit($word) || strlen($word) === 1) {
            return true;
        }
        if (count(array_unique(str_split($word))) === 1) {
            return false;
        }
        if (! preg_match('/[aeiouy]/', $word)) {
            return false;
        }

        return ! preg_match('/[bcdfghjklmnpqrstvwxz]{5,}/', $word);
    }
}

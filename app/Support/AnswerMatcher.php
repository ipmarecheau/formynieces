<?php

declare(strict_types=1);

namespace App\Support;

/**
 * Learning loop audit (LL-34): marks a child's TYPED answer fairly.
 *
 * Copying the number style the prompt itself uses must never count as wrong, so the match ignores
 * case, stray trailing punctuation, quotes, leading articles, thousands separators ("6,000",
 * "6 000", "6000"), the multiplication sign she types ("x", "×", "*"), units after a number
 * ("25 m"), equivalent numbers ("2.50" = "2.5", a fraction in lowest terms), and a whole filled-in
 * line ("2 x 6" for "2 x ___"). Word answers stay exact apart from that tidying — a spelling
 * lesson must still mark "babys" wrong.
 */
final class AnswerMatcher
{
    /**
     * Whether $typed is a correct answer for $expected.
     *
     * @param  string  $prompt  the item's prompt — lets her type the whole filled-in line
     * @param  list<string>  $accept  authored alternative answers
     */
    public static function matches(string $typed, string $expected, string $prompt = '', array $accept = []): bool
    {
        $given = self::normalise($typed);
        if ($given === '') {
            return false;
        }

        foreach ([$expected, ...$accept] as $answer) {
            $want = self::normalise((string) $answer);
            if ($want === '') {
                continue;
            }

            if ($given === $want || self::withoutArticle($given) === self::withoutArticle($want)) {
                return true;
            }

            if (self::sameNumber($given, $want)) {
                return true;
            }

            if ($prompt !== '' && self::isFilledLine($given, $want, $prompt)) {
                return true;
            }
        }

        return false;
    }

    /** Whether an answer is a number, so the phone shows the number keyboard (inputmode). */
    public static function isNumeric(string $answer): bool
    {
        return self::numberValue(self::normalise($answer)) !== null;
    }

    /**
     * How to show a practice item's prompt as a question a child can read, instead of a bare
     * "Type the plural of 'baby'" (LL-34).
     */
    public static function questionFor(string $prompt): string
    {
        $text = trim(strip_tags($prompt));
        if ($text === '') {
            return '';
        }

        $lower = mb_strtolower($text);

        // N13: "−" (the maths minus) is an operator too, a bare sum always reads "… = ?", and the
        // question starts with a capital.
        if (! str_contains($text, '___') && ! str_contains($text, '=')
            && (preg_match('/^[\d\s.,+\-−–x×÷*\/()%$?]+$/u', $lower)
                || (! str_contains($text, '?') && preg_match('/\s[+\-−–×÷x]\s/u', $lower)))) {
            return self::ucfirst(rtrim($text, ' ?')).' = ?';
        }

        if (str_contains($text, '___') || str_contains($text, '?')) {
            return self::ucfirst($text);
        }

        if (preg_match('/^(add|write|use|put|make|fix|change|join|correct|spell|round|order|name|find|give|choose|pick|complete|rewrite|turn)\b/u', $lower)) {
            return self::ucfirst($text);
        }

        if (preg_match('/\b(is|are|was|were|has|have|create|creates|covers|cover|comes|come|means|mean|linked|shows|show)\b/u', $lower)) {
            return self::ucfirst($text).' ___';
        }

        if (preg_match('/^(the|a|an)\s/u', $lower)) {
            return 'What is '.$text.'?';
        }

        if (str_contains($lower, " of '") || str_contains($lower, ' of "') || str_contains($lower, ' for ')) {
            return 'What is the '.$text.'?';
        }

        return self::ucfirst($text).'?';
    }

    /** Tidy a typed or authored answer for comparison. */
    public static function normalise(string $value): string
    {
        $value = mb_strtolower(trim(strip_tags($value)));
        $value = strtr($value, [
            "\u{00A0}" => ' ', "\u{202F}" => ' ', "\u{2009}" => ' ',
            '×' => 'x', '✕' => 'x', '*' => 'x', '−' => '-', '–' => '-', '—' => '-',
            '‘' => "'", '’' => "'", '“' => '"', '”' => '"',
        ]);
        $value = (string) preg_replace('/\s+/u', ' ', $value);
        $value = trim($value, " \"'");
        $value = (string) preg_replace('/[.!?;:,]+$/u', '', $value);
        $value = trim($value, " \"'");

        // Thousands separators between digit groups: "6,000" / "6 000" → "6000".
        $value = (string) preg_replace('/(?<=\d)[, ](?=\d{3}(?!\d))/u', '', $value);

        // Spaces around an operator between numbers: "2 x 6" → "2x6", "3 + 4" → "3+4".
        $value = (string) preg_replace('/(?<=[\d_])\s*([x+\-=\/÷])\s*(?=[\d_])/u', '$1', $value);

        return trim($value);
    }

    private static function withoutArticle(string $value): string
    {
        return (string) preg_replace('/^(the|a|an) /u', '', $value);
    }

    /** Both are the same number: "2.50" = "2.5", "$10" = "10", "25 m" = "25", "2/3" for "6/9". */
    private static function sameNumber(string $given, string $want): bool
    {
        $wantValue = self::numberValue($want);
        if ($wantValue === null) {
            return false;
        }

        // "12 x 5 = 60": the part after the last "=" is her answer.
        if (str_contains($given, '=')) {
            $given = trim((string) substr($given, strrpos($given, '=') + 1));
        }

        $givenValue = self::numberValue($given, allowUnit: true) ?? self::wordsValue($given);
        if ($givenValue === null || abs($givenValue - $wantValue) > 1e-9) {
            return false;
        }

        // An equivalent fraction counts only in its simplest form (a "simplify" item stays honest).
        if (preg_match('#^(\d+)/(\d+)$#', $given, $m) && preg_match('#^\d+/\d+$#', $want)) {
            return self::gcd((int) $m[1], (int) $m[2]) === 1 || $given === $want;
        }

        return true;
    }

    /** The value of a plain number, decimal, money amount, percentage or fraction — null if it isn't one. */
    private static function numberValue(string $value, bool $allowUnit = false): ?float
    {
        $value = trim($value);
        $unit = $allowUnit ? '(?:\s?[a-z²³°%]+\.?)?' : '%?';
        if (! preg_match('#^[$£€]?\s?(-?\d+(?:\.\d+)?)(?:/(\d+))?'.$unit.'$#u', $value, $m)) {
            return null;
        }

        $number = (float) $m[1];
        if (isset($m[2]) && $m[2] !== '') {
            $denominator = (int) $m[2];

            return $denominator === 0 ? null : $number / $denominator;
        }

        return $number;
    }

    /**
     * N13: a whole number she spelled out — "six", "twenty-one", "three hundred and five",
     * "four thousand" — or null if it isn't one.
     */
    private static function wordsValue(string $value): ?float
    {
        $units = ['zero' => 0, 'one' => 1, 'two' => 2, 'three' => 3, 'four' => 4, 'five' => 5, 'six' => 6, 'seven' => 7,
            'eight' => 8, 'nine' => 9, 'ten' => 10, 'eleven' => 11, 'twelve' => 12, 'thirteen' => 13, 'fourteen' => 14,
            'fifteen' => 15, 'sixteen' => 16, 'seventeen' => 17, 'eighteen' => 18, 'nineteen' => 19, 'twenty' => 20,
            'thirty' => 30, 'forty' => 40, 'fifty' => 50, 'sixty' => 60, 'seventy' => 70, 'eighty' => 80, 'ninety' => 90];

        $words = preg_split('/[\s\-]+/u', trim((string) preg_replace('/\band\b/u', ' ', $value))) ?: [];
        $words = array_values(array_filter($words, fn (string $w): bool => $w !== ''));
        if ($words === []) {
            return null;
        }

        $total = 0;
        $current = 0;
        foreach ($words as $word) {
            if (isset($units[$word])) {
                $current += $units[$word];
            } elseif ($word === 'hundred') {
                $current = max(1, $current) * 100;
            } elseif ($word === 'thousand' || $word === 'million') {
                $total += max(1, $current) * ($word === 'thousand' ? 1000 : 1000000);
                $current = 0;
            } else {
                return null;
            }
        }

        return (float) ($total + $current);
    }

    /** She typed the whole line with the blank filled in: "2 x 6" for "a factor pair of 12: 2 x ___". */
    private static function isFilledLine(string $given, string $want, string $prompt): bool
    {
        if (! str_contains($prompt, '___') || strlen($given) <= strlen($want)) {
            return false;
        }

        $line = str_contains($prompt, ':') ? substr($prompt, strrpos($prompt, ':') + 1) : $prompt;
        $filled = self::normalise(str_replace('___', $want, $line));
        $full = self::normalise(str_replace('___', $want, $prompt));

        return $given === $filled || $given === $full;
    }

    private static function gcd(int $a, int $b): int
    {
        return $b === 0 ? abs($a) : self::gcd($b, $a % $b);
    }

    private static function ucfirst(string $text): string
    {
        return mb_strtoupper(mb_substr($text, 0, 1)).mb_substr($text, 1);
    }
}

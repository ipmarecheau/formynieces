<?php

declare(strict_types=1);

namespace App\Support;

/**
 * Repairs two generator defects found in the practice bank by the 2026-12-12 child-day audit:
 *
 *  1. Garbled distractors such as "1,000_0" or "1_0" (a stray "_0" suffix). They are replaced
 *     with a plausible distractor that is not already an option (for "round to the nearest
 *     thousand", the nearest-hundred value — the classic slip).
 *  2. "In the number 4,611, what is the value of the digit 1?" where the digit appears more
 *     than once, so two values are correct. The number is rewritten so the asked digit
 *     appears only in the place the marked answer intends.
 *
 * Pure and idempotent: a repaired question passes through unchanged.
 */
final class QuestionBankRepair
{
    private const DIGIT_PROMPT = '/(In the number )(\d{1,3}(?:,\d{3})*)(,? what is the value of the digit )(\d)(\?)/';

    /**
     * @param  list<string>  $options
     * @return array{prompt: string, options: list<string>, changed: bool}
     */
    public static function repair(string $prompt, array $options, int $correctIndex): array
    {
        $originalPrompt = $prompt;
        $originalOptions = $options;

        $prompt = self::repairRepeatedDigit($prompt, $options, $correctIndex);
        $options = self::repairUnderscoreOptions($prompt, $options);

        return [
            'prompt' => $prompt,
            'options' => $options,
            'changed' => $prompt !== $originalPrompt || $options !== $originalOptions,
        ];
    }

    /** @param list<string> $options */
    private static function repairRepeatedDigit(string $prompt, array $options, int $correctIndex): string
    {
        if (! preg_match(self::DIGIT_PROMPT, $prompt, $m)) {
            return $prompt;
        }

        $digits = str_replace(',', '', $m[2]);
        $digit = $m[4];
        if (substr_count($digits, $digit) < 2 || (int) $digit === 0) {
            return $prompt;
        }

        $value = self::toNumber($options[$correctIndex] ?? '');
        if ($value === null || $value <= 0) {
            return $prompt;
        }

        // The place the marked answer intends: value = digit × 10^place.
        $place = (int) round(log10($value / (int) $digit));
        $keepAt = strlen($digits) - 1 - $place;
        if ($keepAt < 0 || ($digits[$keepAt] ?? null) !== $digit) {
            return $prompt;
        }

        $chars = str_split($digits);
        foreach ($chars as $i => $c) {
            if ($i === $keepAt || $c !== $digit) {
                continue;
            }
            $substitute = ((int) $digit + 5) % 10;
            if ($i === 0 && $substitute === 0) {
                $substitute = ((int) $digit + 4) % 10;
            }
            $chars[$i] = (string) $substitute;
        }

        $number = number_format((int) implode('', $chars));

        return preg_replace(self::DIGIT_PROMPT, '${1}'.$number.'${3}${4}${5}', $prompt, 1) ?? $prompt;
    }

    /**
     * @param  list<string>  $options
     * @return list<string>
     */
    private static function repairUnderscoreOptions(string $prompt, array $options): array
    {
        foreach ($options as $i => $option) {
            if (! is_string($option) || ! str_contains($option, '_')) {
                continue;
            }

            $base = self::toNumber(str_replace('_0', '', $option));
            $candidates = [];

            if (preg_match('/Round ([\d,]+) to the nearest thousand/', $prompt, $m)) {
                $n = (int) str_replace(',', '', $m[1]);
                $candidates[] = (int) (round($n / 100) * 100);
                $candidates[] = (int) (floor($n / 100) * 100);
                $candidates[] = (int) (floor($n / 1000) * 1000) - 1000;
                $candidates[] = (int) (ceil($n / 1000) * 1000) + 1000;
            }
            if ($base !== null) {
                array_push($candidates, $base * 100, $base * 1000, intdiv($base, 10), $base + 1);
            }

            foreach ($candidates as $candidate) {
                $text = number_format($candidate);
                if ($candidate > 0 && ! in_array($text, $options, true)) {
                    $options[$i] = $text;

                    continue 2;
                }
            }

            $options[$i] = str_replace('_', '', $option);
        }

        return array_values($options);
    }

    private static function toNumber(string $text): ?int
    {
        $clean = str_replace([',', ' '], '', trim($text));

        return ctype_digit($clean) ? (int) $clean : null;
    }
}

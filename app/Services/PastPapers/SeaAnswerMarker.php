<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

/**
 * PB-10 — server-side marking for the SEA bank: a faithful PHP port of isCorrect() in the repo's
 * framework/exam_runtime.js, so a mark here is the mark the standalone booklet would give.
 *
 * Answer shapes (as exported by scripts/sea-papers/export_bank.mjs):
 *  - number:         int|float
 *  - mixed_number:   {str, dec}
 *  - text:           string | list<string|{__re, flags}>
 *  - unordered_pair: [a, b]
 *  - multi_field:    {key: number|{str,dec}|string|list|{__re,flags}|null}
 *  - symmetry_grid:  list<[col, row]>
 *  - open_rubric:    null (self-checked)
 */
class SeaAnswerMarker
{
    private const TOLERANCE = 1e-3;

    /**
     * True/false for an auto-marked question; null for a self-checked written answer.
     *
     * @param  array<string, mixed>  $meta  the question's answer_meta (require_mixed, fields …)
     */
    public function isCorrect(string $answerType, mixed $response, mixed $expected, array $meta = []): ?bool
    {
        return match ($answerType) {
            'open_rubric' => null,
            'number' => $this->numberMatches($response, $expected),
            'mixed_number' => $this->mixedMatches($response, $expected, (bool) ($meta['require_mixed'] ?? false)),
            'text' => $this->textMatches($response, $expected),
            'unordered_pair' => $this->pairMatches($response, $expected),
            'multi_field' => $this->fieldsMatch($response, $expected),
            'symmetry_grid' => $this->gridMatches($response, $expected),
            default => false,
        };
    }

    /** A written answer with nothing auto-markable in it (open_rubric, or every field open). */
    public function isSelfChecked(string $answerType, mixed $expected): bool
    {
        return $answerType === 'open_rubric';
    }

    /** Whether the child wrote anything at all. */
    public function isAnswered(string $answerType, mixed $response): bool
    {
        if ($answerType === 'symmetry_grid') {
            return is_array($response) && count($response) >= 2;
        }
        if (is_array($response)) {
            foreach ($response as $value) {
                if (is_string($value) && trim($value) !== '') {
                    return true;
                }
            }

            return false;
        }

        return is_string($response) && trim($response) !== '';
    }

    /** The answer written out for the review screen and the guided walk. */
    public function display(string $answerType, mixed $expected, mixed $sampleText = null, array $meta = []): string
    {
        return match ($answerType) {
            'open_rubric' => 'Written answer — see the worked solution',
            'symmetry_grid' => 'See the completed drawing in the solution',
            'unordered_pair' => implode(' and ', array_map('strval', (array) $expected)),
            'multi_field' => $this->displayFields((array) $expected, is_array($sampleText) ? $sampleText : [], $meta),
            default => $this->displayOne($expected, $sampleText),
        };
    }

    /**
     * A response a child could type that earns the marks — built the way the repo's
     * pipeline/audit_drills.mjs fills the inputs. Used by the bank-wide marking check and demo data.
     */
    public function correctResponse(string $answerType, mixed $expected, mixed $sampleText = null): mixed
    {
        $first = fn (mixed $value, mixed $sample): string => match (true) {
            is_array($value) && isset($value['str']) => (string) $value['str'],
            $this->isRegex($value) => (string) ($sample ?? ''),
            is_array($value) => $this->isRegex($value[0] ?? null) ? (string) ($sample ?? '') : (string) ($value[0] ?? ''),
            default => is_float($value) ? $this->jsNumber($value) : (string) $value,
        };

        return match ($answerType) {
            'open_rubric' => 'See worked solution',
            'symmetry_grid' => $expected,
            'unordered_pair' => [(string) $expected[0], (string) $expected[1]],
            'multi_field' => collect((array) $expected)->map(fn ($value, $key) => $value === null
                ? 'See worked solution'
                : $first($value, is_array($sampleText) ? ($sampleText[$key] ?? null) : null))->all(),
            default => $first($expected, $sampleText),
        };
    }

    /** A float written the way JavaScript's String(n) writes it (6.08, not 6.0800000000000001). */
    private function jsNumber(float $value): string
    {
        return floor($value) === $value && abs($value) < 1e15 ? (string) (int) $value : (string) json_decode(json_encode($value));
    }

    public static function parseNum(mixed $raw): ?float
    {
        if ($raw === null || is_array($raw)) {
            return null;
        }
        if (is_int($raw) || is_float($raw)) {
            return (float) $raw;
        }
        $s = (string) preg_replace('/[$,\s]/u', '', trim((string) $raw));
        $s = (string) preg_replace('/%$/', '', $s);
        if ($s === '' || ! is_numeric($s)) {
            return null;
        }

        return (float) $s;
    }

    public static function parseMixed(mixed $raw): ?float
    {
        if ($raw === null || is_array($raw)) {
            return null;
        }
        $s = (string) preg_replace('/\s+/u', ' ', trim((string) $raw));
        if ($s === '') {
            return null;
        }
        if (preg_match('/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/', $s, $m)) {
            $den = (int) $m[3];
            if ($den === 0) {
                return null;
            }
            $whole = (int) $m[1];

            return $whole + ($whole < 0 ? -1 : 1) * ((int) $m[2] / $den);
        }
        if (preg_match('/^(-?\d+)\s*\/\s*(\d+)$/', $s, $m)) {
            $den = (int) $m[2];

            return $den ? (int) $m[1] / $den : null;
        }

        return self::parseNum($s);
    }

    private function numberMatches(mixed $response, mixed $expected): bool
    {
        $given = self::parseNum($response);
        $want = self::parseNum($expected);

        return $given !== null && $want !== null && abs($given - $want) < self::TOLERANCE;
    }

    private function mixedMatches(mixed $response, mixed $expected, bool $requireMixed): bool
    {
        $raw = trim((string) (is_array($response) ? '' : $response));
        $given = self::parseMixed($raw);
        $want = is_array($expected) && isset($expected['dec']) ? (float) $expected['dec'] : self::parseMixed($expected);
        if ($requireMixed && ! preg_match('/^\d+\s+\d+\s*\/\s*\d+$/', $raw)) {
            return false;
        }

        return $given !== null && $want !== null && abs($given - $want) < self::TOLERANCE;
    }

    private function textMatches(mixed $response, mixed $expected): bool
    {
        $given = mb_strtolower(trim(is_array($response) ? '' : (string) $response));
        $options = $this->isRegex($expected) || ! is_array($expected) ? [$expected] : $expected;

        foreach ($options as $option) {
            if ($this->isRegex($option)) {
                if ($this->regexTest($option, $given)) {
                    return true;
                }
            } elseif ($given === mb_strtolower(trim((string) $option))) {
                return true;
            }
        }

        return false;
    }

    private function pairMatches(mixed $response, mixed $expected): bool
    {
        if (! is_array($response) || ! is_array($expected) || count($expected) < 2) {
            return false;
        }
        $a = mb_strtoupper(trim((string) ($response[0] ?? '')));
        $b = mb_strtoupper(trim((string) ($response[1] ?? '')));
        $e1 = mb_strtoupper((string) $expected[0]);
        $e2 = mb_strtoupper((string) $expected[1]);

        return ($a === $e1 && $b === $e2) || ($a === $e2 && $b === $e1);
    }

    private function fieldsMatch(mixed $response, mixed $expected): bool
    {
        if (! is_array($expected)) {
            return false;
        }
        $response = is_array($response) ? $response : [];

        foreach ($expected as $key => $want) {
            if ($want === null) {
                continue;
            }
            $raw = $response[$key] ?? '';
            $ok = match (true) {
                is_int($want) || is_float($want) => $this->numberMatches($raw, $want),
                is_array($want) && array_key_exists('dec', $want) => $this->mixedDecMatches($raw, (float) $want['dec']),
                default => $this->textMatches($raw, $want),
            };
            if (! $ok) {
                return false;
            }
        }

        return true;
    }

    private function mixedDecMatches(mixed $raw, float $dec): bool
    {
        $given = self::parseMixed($raw);

        return $given !== null && abs($given - $dec) < self::TOLERANCE;
    }

    private function gridMatches(mixed $response, mixed $expected): bool
    {
        if (! is_array($response) || ! is_array($expected)) {
            return false;
        }
        $points = [];
        foreach ($response as $point) {
            if (! is_array($point) || count($point) < 2) {
                continue;
            }
            $point = [(int) $point[0], (int) $point[1]];
            $last = end($points);
            if ($last === false || $last !== $point) {
                $points[] = $point;
            }
        }
        $want = array_map(fn ($p): array => [(int) $p[0], (int) $p[1]], $expected);

        return $points === $want || $points === array_reverse($want);
    }

    private function isRegex(mixed $value): bool
    {
        return is_array($value) && array_key_exists('__re', $value);
    }

    /** Runs a JS RegExp exported as {__re, flags} through PCRE. */
    private function regexTest(array $regex, string $subject): bool
    {
        $source = (string) preg_replace('~(?<!\\\\)#~', '\\#', (string) $regex['__re']);
        $flags = preg_replace('/[^imsu]/', '', (string) ($regex['flags'] ?? '')).'u';

        return @preg_match('#'.$source.'#'.$flags, $subject) === 1;
    }

    private function displayOne(mixed $expected, mixed $sampleText): string
    {
        if (is_array($expected) && isset($expected['str'])) {
            return (string) $expected['str'];
        }
        if (is_int($expected) || is_float($expected)) {
            return $this->formatNumber((float) $expected);
        }
        if (is_array($expected)) {
            foreach ($this->isRegex($expected) ? [$expected] : $expected as $option) {
                if (! $this->isRegex($option)) {
                    return (string) $option;
                }
            }

            return is_string($sampleText) ? $sampleText : '';
        }

        return (string) $expected;
    }

    /** @param array<string, mixed> $meta */
    private function displayFields(array $expected, array $samples, array $meta): string
    {
        $labels = collect($meta['fields'] ?? [])->keyBy('key');
        $parts = [];
        foreach ($expected as $key => $want) {
            if ($want === null) {
                continue;
            }
            $field = $labels->get($key, []);
            $value = $this->isRegex($want) ? (string) ($samples[$key] ?? '') : $this->displayOne($want, $samples[$key] ?? null);
            $parts[] = trim(strip_tags((string) ($field['label'] ?? $key)).' '.($field['prefix'] ?? '').$value.' '.($field['unit'] ?? ''));
        }

        return implode('; ', $parts);
    }

    private function formatNumber(float $value): string
    {
        return floor($value) === $value ? number_format($value, 0, '.', ',') : rtrim(rtrim(number_format($value, 4, '.', ','), '0'), '.');
    }
}

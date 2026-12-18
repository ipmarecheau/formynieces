<?php

namespace App\Services\Onboarding;

use App\Services\Pacing\ExamDateResolver;
use Carbon\CarbonImmutable;

/**
 * The SEA years a parent can pick for a child. Starts at the next SEA that can still be sat
 * (once this year's exam date has passed, this year is gone) and labels each year with the
 * Standard a child sitting it is in now, so the picker also answers "which Standard?".
 */
class SeaYears
{
    /** How many years the pickers offer. */
    public const COUNT = 4;

    /** The first SEA year that can still be sat. */
    public static function firstSittable(?CarbonImmutable $today = null): int
    {
        $today ??= CarbonImmutable::now();
        $year = (int) $today->format('Y');
        $examDay = app(ExamDateResolver::class)->resolve($year);

        return $today->startOfDay()->greaterThanOrEqualTo($examDay->startOfDay()) ? $year + 1 : $year;
    }

    /**
     * Year => label, e.g. [2027 => '2027 · Std 5 now', 2028 => '2028 · Std 4 now', …].
     *
     * @return array<int, string>
     */
    public static function options(?CarbonImmutable $today = null): array
    {
        $today ??= CarbonImmutable::now();
        $first = self::firstSittable($today);
        $options = [];

        foreach (range($first, $first + self::COUNT - 1) as $year) {
            $standard = self::standardNowFor($year, $today);
            $options[$year] = $standard !== null ? "{$year} · Std {$standard} now" : (string) $year;
        }

        return $options;
    }

    /** The Standard (3–5) a child sitting SEA in $year is in today, or null when younger. */
    public static function standardNowFor(int $year, ?CarbonImmutable $today = null): ?int
    {
        $today ??= CarbonImmutable::now();
        $schoolYearEnds = (int) $today->format('n') >= 9 ? (int) $today->format('Y') + 1 : (int) $today->format('Y');
        $standard = 5 - ($year - $schoolYearEnds);

        return $standard >= 3 && $standard <= 5 ? $standard : null;
    }
}

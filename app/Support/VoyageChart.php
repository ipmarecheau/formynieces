<?php

declare(strict_types=1);

namespace App\Support;

/**
 * OV-04..06 — the sea chart the placement quiz draws. Five islands joined by four routes:
 * the quiz is split into four legs, and each leg finished draws the next route. The islands
 * are the real Voyage's first four stops and its last (Crystal Peak, SEA day), so the chart a
 * new child sees is the same world she then sails (journey audit).
 */
final class VoyageChart
{
    /** @var array<int, array{name: string, x: int, y: int}> */
    public const ISLANDS = [
        ['name' => 'Feather Isle', 'x' => 46, 'y' => 222],
        ['name' => 'Lantern Rock', 'x' => 128, 'y' => 206],
        ['name' => 'Palm Point', 'x' => 186, 'y' => 146],
        ['name' => 'Coral Reef', 'x' => 66, 'y' => 104],
        ['name' => 'Crystal Peak', 'x' => 160, 'y' => 40],
    ];

    /** The curve control point for each route (route n joins island n-1 to island n). */
    private const BENDS = [1 => [88, 240], 2 => [176, 196], 3 => [120, 150], 4 => [80, 50]];

    /** The boat colours a child can pick (OV-02). @var array<string, string> */
    public const BOAT_COLOURS = [
        'sunny' => '#f6b71e',
        'coral' => '#f97362',
        'lagoon' => '#22d3ee',
        'violet' => '#a78bfa',
    ];

    public const ROUTES = 4;

    /**
     * How many answers end each of the first three legs, keyed by route number.
     *
     * @return array<int, int>
     */
    public static function boundaries(int $planTotal): array
    {
        $boundaries = [];

        for ($route = 1; $route < self::ROUTES; $route++) {
            $boundaries[$route] = (int) round($planTotal * $route / self::ROUTES);
        }

        return $boundaries;
    }

    /** Routes drawn after this many answers (all four once the quiz is done). */
    public static function routesDrawn(int $answered, int $planTotal, bool $complete): int
    {
        if ($complete) {
            return self::ROUTES;
        }

        return count(array_filter(self::boundaries($planTotal), fn (int $end): bool => $end > 0 && $answered >= $end));
    }

    /** The route whose break is showing right now (0 = no break). */
    public static function breakAt(int $answered, int $planTotal): int
    {
        $route = array_search($answered, self::boundaries($planTotal), true);

        return $answered > 0 && $route !== false ? (int) $route : 0;
    }

    /** The SVG path of route n. */
    public static function routePath(int $route): string
    {
        $from = self::ISLANDS[$route - 1];
        $to = self::ISLANDS[$route];
        [$cx, $cy] = self::BENDS[$route];

        return "M{$from['x']} {$from['y']} Q{$cx} {$cy} {$to['x']} {$to['y']}";
    }

    public static function islandName(int $index): string
    {
        return self::ISLANDS[$index]['name'];
    }

    public static function boatHex(?string $colour): string
    {
        return self::BOAT_COLOURS[$colour ?? ''] ?? self::BOAT_COLOURS['sunny'];
    }
}

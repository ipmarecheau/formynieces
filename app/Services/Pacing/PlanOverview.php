<?php

declare(strict_types=1);

namespace App\Services\Pacing;

use App\Models\StudentJourney;
use App\Models\User;
use App\Support\PacingConfig;

/**
 * AP-03 / CV-01 — one compact, read-only line of a child's plan for the admin roster and the
 * teacher's class view: plan mode, pace status, and where her boat is on the Voyage. Every change
 * goes through SprintPlanner::choose() or PaceCalculator::setDailyMinutes(); this only reads.
 */
final class PlanOverview
{
    public const MODE_LABELS = [
        StudentJourney::PLAN_STANDARD => 'Full syllabus',
        StudentJourney::PLAN_SPRINT_3M => '3-month sprint',
        StudentJourney::PLAN_SPRINT_1M => '1-month sprint',
    ];

    public function __construct(private readonly AdventureMapBuilder $map) {}

    /** "Sprint" · "Gap flagged" (asking now) · "Gap answered" (snoozed) · "On track" · "Standard cap" (tailored off). */
    public static function paceStatus(?StudentJourney $journey): string
    {
        return match (true) {
            $journey === null => 'No plan yet',
            $journey->isSprint() => 'Sprint',
            (bool) $journey->pace_gap_flagged => 'Gap flagged',
            $journey->tailored_weekly_cap !== null && $journey->pace_gap_choice_at !== null
                && $journey->pace_gap_choice_at->gt(now()->subWeeks(app(PacingConfig::class)->int('gap_snooze_weeks', 4)))
                && (float) $journey->needed_weekly_pace > app(PacingConfig::class)->float('gap_ratio', 1.3) * (float) $journey->actual_weekly_pace => 'Gap answered',
            $journey->tailored_weekly_cap !== null => 'On track',
            default => 'Standard cap',
        };
    }

    /**
     * TD-11 — the one wording of a pace status, shared by Student plans and the Gradebook cards.
     *
     * @var array<string, string>
     */
    public const PACE_LABELS = [
        'Standard cap' => 'Usual pace',
        'Gap flagged' => 'Behind pace',
        'Gap answered' => 'Behind · parent replied',
        'On track' => 'On track',
        'Sprint' => 'Sprint',
        'No plan yet' => 'No plan yet',
    ];

    /**
     * TD-11 — each status's tone: warn (behind), sea (sprint), good (on track), plain (usual / none).
     *
     * @var array<string, string>
     */
    public const PACE_TONES = [
        'Gap flagged' => 'warn',
        'Gap answered' => 'warn',
        'Sprint' => 'sea',
        'On track' => 'good',
    ];

    /** The same tones as Filament badge colours, for tables. */
    private const TONE_COLORS = ['warn' => 'warning', 'sea' => 'info', 'good' => 'success', 'plain' => 'gray'];

    public static function paceLabel(string $status): string
    {
        return self::PACE_LABELS[$status] ?? $status;
    }

    public static function paceTone(string $status): string
    {
        return self::PACE_TONES[$status] ?? 'plain';
    }

    public static function paceColor(string $status): string
    {
        return self::TONE_COLORS[self::paceTone($status)];
    }

    public static function modeLabel(?StudentJourney $journey): string
    {
        return self::MODE_LABELS[$journey?->plan_mode ?? StudentJourney::PLAN_STANDARD] ?? 'Full syllabus';
    }

    /**
     * @return array{island: ?string, island_number: ?int, island_done: int, island_total: int, done: int, total: int}
     */
    public function voyage(User $student): array
    {
        $islands = $this->map->buildVoyage($student);
        $index = collect($islands)->search(fn (array $island): bool => $island['current']);
        $current = $index === false ? null : $islands[$index];

        return [
            'island' => $current['name'] ?? null,
            'island_number' => $index === false ? null : $index + 1,
            'island_done' => (int) ($current['conquered'] ?? 0),
            'island_total' => (int) ($current['playable_total'] ?? $current['total'] ?? 0),
            'done' => (int) collect($islands)->sum('conquered'),
            'total' => (int) collect($islands)->sum('total'),
        ];
    }
}

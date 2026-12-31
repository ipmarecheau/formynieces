<?php

namespace App\Filament\Widgets;

use App\Services\Classes\TeachingToday;
use Filament\Widgets\ChartWidget;

/**
 * TD-06 — guided study minutes across every child for each of the last seven days.
 */
class WeeklyActivityChart extends ChartWidget
{
    protected static bool $isDiscovered = false;

    protected static bool $isLazy = false;

    protected ?string $heading = 'This week at sea';

    protected ?string $description = 'Guided study minutes, all students';

    protected ?string $maxHeight = '240px';

    protected int|string|array $columnSpan = ['default' => 'full', 'md' => 2, 'xl' => 2];

    /** @return array<string, mixed> */
    protected function getData(): array
    {
        $days = app(TeachingToday::class)->weeklyMinutes();

        return [
            'datasets' => [[
                'label' => 'Minutes',
                'data' => array_column($days, 'minutes'),
                'backgroundColor' => '#0b5d7a',
                'hoverBackgroundColor' => '#f4b740',
                'borderRadius' => 8,
                'maxBarThickness' => 36,
            ]],
            'labels' => array_column($days, 'label'),
        ];
    }

    protected function getType(): string
    {
        return 'bar';
    }

    /** @return array<string, mixed> */
    protected function getOptions(): array
    {
        return [
            'plugins' => ['legend' => ['display' => false]],
            'scales' => [
                'y' => ['beginAtZero' => true, 'ticks' => ['precision' => 0], 'grid' => ['color' => 'rgba(15,30,44,.06)']],
                'x' => ['grid' => ['display' => false]],
            ],
        ];
    }
}

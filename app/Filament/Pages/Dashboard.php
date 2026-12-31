<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Widgets\ClassSnapshot;
use App\Filament\Widgets\NeedsYou;
use App\Filament\Widgets\TodayHero;
use App\Filament\Widgets\WeeklyActivityChart;
use BackedEnum;
use Filament\Pages\Dashboard as BaseDashboard;
use Filament\Support\Icons\Heroicon;
use UnitEnum;

/**
 * TD-03..06 — the teacher-first "Today" home: a greeting and the next class, what needs the
 * teacher, a snapshot of each class, and this week's study minutes. Replaces Filament's default
 * account + info widgets.
 */
class Dashboard extends BaseDashboard
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedHome;

    protected static ?string $navigationLabel = 'Today';

    protected static ?string $title = 'Today';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Teaching;

    protected static ?int $navigationSort = 0;

    /** TD-03: no page heading — the hero's greeting and date head the page (no duplicate "Today"). */
    public function getHeading(): string
    {
        return '';
    }

    /** @return array<class-string> */
    public function getWidgets(): array
    {
        return [
            TodayHero::class,
            NeedsYou::class,
            WeeklyActivityChart::class,
            ClassSnapshot::class,
        ];
    }

    /** @return array<string, int> */
    public function getColumns(): array
    {
        return ['default' => 1, 'md' => 2, 'xl' => 3];
    }
}

<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Services\Practice\HonestProgress;
use BackedEnum;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use UnitEnum;

/**
 * HM-03 — the honest headline for the learning loop: across real children with enough exam-mix
 * answers to measure, the share who are NOT progressing against their own start.
 */
class LoopResults extends Page
{
    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Students;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedArrowPathRoundedSquare;

    protected static ?int $navigationSort = 7;

    protected string $view = 'filament.pages.loop-results';

    protected static ?string $navigationLabel = 'Loop results';

    protected static ?string $title = 'Learning loop results';

    /** @return array<string, mixed> */
    protected function getViewData(): array
    {
        return ['cohort' => app(HonestProgress::class)->cohort()];
    }
}

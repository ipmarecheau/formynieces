<?php

namespace App\Filament\Pages;

use App\Services\Practice\HonestProgress;
use Filament\Pages\Page;

/**
 * HM-03 — the honest headline for the learning loop: across real children with enough exam-mix
 * answers to measure, the share who are NOT progressing against their own start.
 */
class LoopResults extends Page
{
    protected string $view = 'filament.pages.loop-results';

    protected static ?string $navigationLabel = 'Loop results';

    protected static ?string $title = 'Learning loop results';

    /** @return array<string, mixed> */
    protected function getViewData(): array
    {
        return ['cohort' => app(HonestProgress::class)->cohort()];
    }
}

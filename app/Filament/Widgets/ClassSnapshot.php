<?php

namespace App\Filament\Widgets;

use App\Filament\Pages\Gradebook;
use App\Services\Classes\TeachingToday;
use Filament\Widgets\Widget;

/**
 * TD-05 — one card per class: how many children, the class's average Voyage progress as a ring,
 * and how many are on track, have a pace gap, or are on a sprint.
 */
class ClassSnapshot extends Widget
{
    protected static bool $isDiscovered = false;

    protected static bool $isLazy = false;

    protected string $view = 'filament.widgets.class-snapshot';

    protected int|string|array $columnSpan = ['default' => 'full', 'md' => 2, 'xl' => 1];

    /** @return array<string, mixed> */
    protected function getViewData(): array
    {
        $classes = app(TeachingToday::class)->classSnapshot();

        return [
            'classes' => array_map(fn (array $class): array => $class + ['url' => Gradebook::getUrl(['group' => $class['group']])], $classes),
        ];
    }
}

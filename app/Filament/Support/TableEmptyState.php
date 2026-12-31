<?php

namespace App\Filament\Support;

use Filament\Tables\Table;

/**
 * TD-09 — an empty table tells the truth: "nothing yet" when there is nothing, and "no matches"
 * when a search or filter hid everything. Smooth is the picture either way.
 */
class TableEmptyState
{
    public const NOTHING_YET = 'Smooth is keeping watch — nothing here yet.';

    public const NO_MATCHES_HEADING = 'No matches';

    public const NO_MATCHES = 'Nothing fits this search or filter. Clear it to see everything.';

    public static function apply(Table $table, ?string $heading = null, ?string $description = null): Table
    {
        return $table
            ->emptyStateIcon(asset('images/voyage/companion/smooth.webp'))
            ->emptyStateHeading(fn (): ?string => self::isNarrowed($table) ? self::NO_MATCHES_HEADING : $heading)
            ->emptyStateDescription(fn (): string => self::isNarrowed($table) ? self::NO_MATCHES : ($description ?? self::NOTHING_YET));
    }

    public static function isNarrowed(Table $table): bool
    {
        $livewire = $table->getLivewire();

        return filled($livewire->getTableSearch())
            || array_filter($livewire->getTableColumnSearches()) !== []
            || $table->isFiltered();
    }
}

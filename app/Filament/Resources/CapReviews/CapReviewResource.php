<?php

namespace App\Filament\Resources\CapReviews;

use App\Filament\NavigationGroup;
use App\Filament\Resources\CapReviews\Pages\ListCapReviews;
use App\Filament\Resources\CapReviews\Tables\CapReviewsTable;
use App\Filament\Support\SentenceCaseLabels;
use App\Models\StudentJourney;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use UnitEnum;

/**
 * AC-04 — read-only admin list of students the Sunday rollover flagged for cap
 * review: their feasible pace needs more modules per week than their cap allows.
 */
class CapReviewResource extends Resource
{
    use SentenceCaseLabels;

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Students;

    protected static ?int $navigationSort = 6;

    protected static ?string $model = StudentJourney::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedScale;

    protected static ?string $navigationLabel = 'Cap review';

    protected static ?string $modelLabel = 'cap review';

    protected static ?string $pluralModelLabel = 'cap reviews';

    public static function table(Table $table): Table
    {
        return CapReviewsTable::configure($table);
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->where('cap_review_required', true);
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return [
            'index' => ListCapReviews::route('/'),
        ];
    }
}

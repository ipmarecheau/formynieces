<?php

namespace App\Filament\Resources\WeeklyTargets;

use App\Filament\NavigationGroup;
use App\Filament\Resources\WeeklyTargets\Pages\CreateWeeklyTarget;
use App\Filament\Resources\WeeklyTargets\Pages\EditWeeklyTarget;
use App\Filament\Resources\WeeklyTargets\Pages\ListWeeklyTargets;
use App\Filament\Resources\WeeklyTargets\Schemas\WeeklyTargetForm;
use App\Filament\Resources\WeeklyTargets\Tables\WeeklyTargetsTable;
use App\Filament\Support\SentenceCaseLabels;
use App\Models\WeeklyTarget;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

class WeeklyTargetResource extends Resource
{
    use SentenceCaseLabels;

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Students;

    protected static ?int $navigationSort = 4;

    protected static ?string $model = WeeklyTarget::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedFlag;

    protected static ?string $recordTitleAttribute = 'week_start_date';

    protected static ?string $navigationLabel = 'Weekly targets';

    protected static ?string $pluralModelLabel = 'weekly targets';

    public static function form(Schema $schema): Schema
    {
        return WeeklyTargetForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return WeeklyTargetsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListWeeklyTargets::route('/'),
            'create' => CreateWeeklyTarget::route('/create'),
            'edit' => EditWeeklyTarget::route('/{record}/edit'),
        ];
    }
}

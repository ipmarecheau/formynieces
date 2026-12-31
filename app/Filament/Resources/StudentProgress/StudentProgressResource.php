<?php

namespace App\Filament\Resources\StudentProgress;

use App\Filament\NavigationGroup;
use App\Filament\Resources\StudentProgress\Pages\CreateStudentProgress;
use App\Filament\Resources\StudentProgress\Pages\EditStudentProgress;
use App\Filament\Resources\StudentProgress\Pages\ListStudentProgress;
use App\Filament\Resources\StudentProgress\Schemas\StudentProgressForm;
use App\Filament\Resources\StudentProgress\Tables\StudentProgressTable;
use App\Filament\Support\SentenceCaseLabels;
use App\Models\StudentProgress;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

class StudentProgressResource extends Resource
{
    use SentenceCaseLabels;

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Students;

    protected static ?int $navigationSort = 3;

    protected static ?string $model = StudentProgress::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedChartBar;

    protected static ?string $recordTitleAttribute = 'status';

    protected static ?string $navigationLabel = 'Progress';

    public static function form(Schema $schema): Schema
    {
        return StudentProgressForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return StudentProgressTable::configure($table);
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
            'index' => ListStudentProgress::route('/'),
            'create' => CreateStudentProgress::route('/create'),
            'edit' => EditStudentProgress::route('/{record}/edit'),
        ];
    }
}

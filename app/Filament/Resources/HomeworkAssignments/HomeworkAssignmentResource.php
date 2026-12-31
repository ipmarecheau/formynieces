<?php

namespace App\Filament\Resources\HomeworkAssignments;

use App\Filament\NavigationGroup;
use App\Filament\Resources\HomeworkAssignments\Pages\CreateHomeworkAssignment;
use App\Filament\Resources\HomeworkAssignments\Pages\EditHomeworkAssignment;
use App\Filament\Resources\HomeworkAssignments\Pages\ListHomeworkAssignments;
use App\Filament\Resources\HomeworkAssignments\RelationManagers\SubmissionsRelationManager;
use App\Filament\Resources\HomeworkAssignments\Schemas\HomeworkAssignmentForm;
use App\Filament\Resources\HomeworkAssignments\Tables\HomeworkAssignmentsTable;
use App\Filament\Support\SentenceCaseLabels;
use App\Models\HomeworkAssignment;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

/**
 * HW-01/05/06 — the teacher sets homework for a class, then sees and marks every child's
 * submission (handed in, late or missing) from the assignment's page.
 */
class HomeworkAssignmentResource extends Resource
{
    use SentenceCaseLabels;

    protected static ?string $model = HomeworkAssignment::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedPencilSquare;

    protected static ?string $navigationLabel = 'Homework';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Teaching;

    protected static ?int $navigationSort = 4;

    protected static ?string $recordTitleAttribute = 'title';

    protected static ?string $pluralModelLabel = 'homework';

    public static function form(Schema $schema): Schema
    {
        return HomeworkAssignmentForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return HomeworkAssignmentsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            SubmissionsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListHomeworkAssignments::route('/'),
            'create' => CreateHomeworkAssignment::route('/create'),
            'edit' => EditHomeworkAssignment::route('/{record}/edit'),
        ];
    }
}

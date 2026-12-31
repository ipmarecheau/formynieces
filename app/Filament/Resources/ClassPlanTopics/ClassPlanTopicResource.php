<?php

namespace App\Filament\Resources\ClassPlanTopics;

use App\Filament\NavigationGroup;
use App\Filament\Resources\ClassPlanTopics\Pages\CreateClassPlanTopic;
use App\Filament\Resources\ClassPlanTopics\Pages\EditClassPlanTopic;
use App\Filament\Resources\ClassPlanTopics\Pages\ListClassPlanTopics;
use App\Filament\Resources\ClassPlanTopics\Schemas\ClassPlanTopicForm;
use App\Filament\Resources\ClassPlanTopics\Tables\ClassPlanTopicsTable;
use App\Filament\Support\SentenceCaseLabels;
use App\Models\ClassPlanTopic;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

class ClassPlanTopicResource extends Resource
{
    use SentenceCaseLabels;

    protected static ?string $model = ClassPlanTopic::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCalendarDays;

    protected static ?string $navigationLabel = 'Class plans';

    protected static ?string $modelLabel = 'plan topic';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Teaching;

    protected static ?int $navigationSort = 6;

    public static function form(Schema $schema): Schema
    {
        return ClassPlanTopicForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return ClassPlanTopicsTable::configure($table);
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
            'index' => ListClassPlanTopics::route('/'),
            'create' => CreateClassPlanTopic::route('/create'),
            'edit' => EditClassPlanTopic::route('/{record}/edit'),
        ];
    }
}

<?php

namespace App\Filament\Resources\ClassPlanTopics\Schemas;

use App\Services\Classes\ClassTimetable;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

/** CP-01: the teacher moves a topic to another class day or changes its order. */
class ClassPlanTopicForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            Select::make('class_group')
                ->label('Class')
                ->options(fn (): array => collect(app(ClassTimetable::class)->groups())->mapWithKeys(fn ($g) => [$g => app(ClassTimetable::class)->name($g)])->all())
                ->required(),
            Select::make('syllabus_module_id')
                ->label('Topic')
                ->relationship('module', 'topic')
                ->searchable()
                ->preload()
                ->required(),
            DatePicker::make('class_date')
                ->label('Class day')
                ->native(false)
                ->required(),
            TextInput::make('position')
                ->numeric()
                ->minValue(0)
                ->default(0),
        ]);
    }
}

<?php

namespace App\Filament\Resources\HomeworkAssignments\Schemas;

use App\Services\Classes\ClassTimetable;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

/** HW-01: title, instructions, due date and an optional worksheet, for one class. */
class HomeworkAssignmentForm
{
    public static function configure(Schema $schema): Schema
    {
        $timetable = app(ClassTimetable::class);

        return $schema
            ->components([
                Select::make('class_group')
                    ->label('Class')
                    ->options(collect($timetable->groups())->mapWithKeys(fn (string $group): array => [$group => $timetable->name($group)])->all())
                    ->required(),
                TextInput::make('title')
                    ->required()
                    ->maxLength(120)
                    ->placeholder('Fractions practice'),
                DatePicker::make('due_on')
                    ->label('Due')
                    ->required()
                    ->native(false)
                    ->minDate(today()),
                Textarea::make('instructions')
                    ->rows(4)
                    ->columnSpanFull(),
                FileUpload::make('worksheet_path')
                    ->label('Worksheet (optional)')
                    ->disk('local')
                    ->directory('homework/worksheets')
                    ->visibility('private')
                    ->acceptedFileTypes(['application/pdf', 'image/jpeg', 'image/png', 'image/webp'])
                    ->maxSize(25600)
                    ->columnSpanFull(),
            ]);
    }
}

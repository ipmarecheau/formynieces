<?php

namespace App\Filament\Resources\HomeworkAssignments\Schemas;

use App\Models\HomeworkAssignment;
use App\Models\SyllabusModule;
use App\Services\Classes\ClassTimetable;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Schema;

/** HW-01/11: kind, topic, title, instructions, due date and an optional worksheet, for one class. */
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
                // HW-11: homework is on a plan topic — paper (photos the teacher marks) or app
                // (a drill on the topic the app marks).
                Select::make('kind')
                    ->options([HomeworkAssignment::KIND_PAPER => 'Paper — photos, I mark it', HomeworkAssignment::KIND_APP => 'App — a drill, the app marks it'])
                    ->default(HomeworkAssignment::KIND_PAPER)
                    ->required()
                    ->live(),
                Select::make('syllabus_module_id')
                    ->label('Topic')
                    ->options(fn () => SyllabusModule::orderBy('subject')->orderBy('sequence_order')->pluck('topic', 'id')->all())
                    ->searchable()
                    ->required(fn (Get $get): bool => $get('kind') === HomeworkAssignment::KIND_APP),
                TextInput::make('questions')
                    ->label('Questions to answer')
                    ->numeric()->minValue(3)->maxValue(40)->default(10)
                    ->visible(fn (Get $get): bool => $get('kind') === HomeworkAssignment::KIND_APP),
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

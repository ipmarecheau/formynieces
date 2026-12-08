<?php

namespace App\Filament\Resources\HomeworkAssignments\Tables;

use App\Models\HomeworkAssignment;
use App\Services\Classes\ClassTimetable;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class HomeworkAssignmentsTable
{
    public static function configure(Table $table): Table
    {
        $timetable = app(ClassTimetable::class);
        $classes = collect($timetable->groups())->mapWithKeys(fn (string $group): array => [$group => $timetable->name($group)])->all();

        return $table
            ->defaultSort('due_on', 'desc')
            ->columns([
                TextColumn::make('title')->searchable(),
                TextColumn::make('class_group')->label('Class')->formatStateUsing(fn (string $state): string => $classes[$state] ?? $state),
                TextColumn::make('due_on')->label('Due')->date('D j M'),
                TextColumn::make('handed_in')
                    ->label('Handed in')
                    ->state(fn (HomeworkAssignment $record): string => $record->submissions()->whereNotNull('submitted_at')->count().' / '.$record->submissions()->count()),
                TextColumn::make('to_mark')
                    ->label('To mark')
                    ->state(fn (HomeworkAssignment $record): int => $record->submissions()->whereNotNull('submitted_at')->whereNull('marked_at')->count()),
            ])
            ->filters([
                SelectFilter::make('class_group')->label('Class')->options($classes),
            ])
            ->recordActions([
                EditAction::make()->label('Open'),
            ]);
    }
}

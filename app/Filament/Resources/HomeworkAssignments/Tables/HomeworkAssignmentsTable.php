<?php

namespace App\Filament\Resources\HomeworkAssignments\Tables;

use App\Filament\Support\TableEmptyState;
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

        return TableEmptyState::apply($table, 'No homework set yet')
            ->defaultSort('due_on', 'desc')
            ->columns([
                TextColumn::make('title')
                    ->searchable()
                    ->weight('bold')
                    ->description(fn (HomeworkAssignment $record): string => 'Due '.$record->due_on?->format('D j M'), position: 'below')
                    ->wrap(),
                TextColumn::make('class_group')
                    ->label('Class')
                    ->badge()
                    ->color('primary')
                    ->formatStateUsing(fn (string $state): string => $classes[$state] ?? $state)
                    ->visibleFrom('md'),
                TextColumn::make('due_on')->label('Due')->date('D j M')->sortable()->visibleFrom('lg'),
                TextColumn::make('handed_in')
                    ->label('Handed in')
                    ->state(fn (HomeworkAssignment $record): string => $record->submissions()->whereNotNull('submitted_at')->count().' / '.$record->submissions()->count())
                    ->visibleFrom('md'),
                TextColumn::make('to_mark')
                    ->label('To mark')
                    ->badge()
                    ->color(fn (int $state): string => $state > 0 ? 'warning' : 'gray')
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

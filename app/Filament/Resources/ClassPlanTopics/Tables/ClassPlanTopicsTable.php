<?php

namespace App\Filament\Resources\ClassPlanTopics\Tables;

use App\Services\Classes\ClassTimetable;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

/** CP-01: a class's plan, in class-day order. */
class ClassPlanTopicsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->defaultSort('class_date')
            ->columns([
                TextColumn::make('class_date')->label('Class day')->date('D j M Y')->sortable(),
                TextColumn::make('class_group')->label('Class')
                    ->formatStateUsing(fn (string $state): string => app(ClassTimetable::class)->name($state)),
                TextColumn::make('module.subject')->label('Subject'),
                TextColumn::make('module.topic')->label('Topic')->searchable()->wrap(),
                TextColumn::make('position')->label('#')->sortable(),
            ])
            ->filters([
                SelectFilter::make('class_group')->label('Class')
                    ->options(fn (): array => collect(app(ClassTimetable::class)->groups())->mapWithKeys(fn ($g) => [$g => app(ClassTimetable::class)->name($g)])->all()),
            ])
            ->recordActions([
                EditAction::make(),
            ]);
    }
}

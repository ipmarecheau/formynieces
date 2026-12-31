<?php

namespace App\Filament\Resources\WeeklyTargets\Tables;

use App\Filament\Support\PersonColumn;
use App\Filament\Support\TableEmptyState;
use App\Models\WeeklyTarget;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Grouping\Group;
use Filament\Tables\Table;

/**
 * TD-09 — each child's weekly topics, newest week first. On a phone: child, topic, done.
 * TD-17 — grouped by child: one card per child headed by her week ("2 of 5 done"), and a topic
 * not done yet is a quiet open circle, not a red cross.
 */
class WeeklyTargetsTable
{
    public static function configure(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No weekly targets yet')
            ->extraAttributes(['class' => 'ss-group-cards'])
            ->groups([
                Group::make('student.name')
                    ->label('Child')
                    ->titlePrefixedWithLabel(false)
                    ->getDescriptionFromRecordUsing(fn (WeeklyTarget $record): string => self::weekStatus($record))
                    ->collapsible(),
            ])
            ->defaultGroup('student.name')
            ->groupingSettingsHidden()
            ->columns([
                PersonColumn::make('student.name')
                    ->label('Student')
                    ->searchable()
                    ->sortable()
                    ->visibleFrom('md'),
                TextColumn::make('module.topic')
                    ->label('Topic')
                    ->description(fn (WeeklyTarget $record): ?string => $record->module?->subject, position: 'below')
                    ->wrap()
                    ->searchable(),
                TextColumn::make('week_start_date')
                    ->label('Week of')
                    ->date('j M Y')
                    ->sortable()
                    ->visibleFrom('md'),
                IconColumn::make('is_completed')
                    ->label('Done')
                    ->boolean()
                    ->falseIcon(Heroicon::OutlinedStopCircle)
                    ->falseColor('gray'),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->defaultSort('week_start_date', 'desc')
            ->filters([
                TernaryFilter::make('is_completed')
                    ->label('Done'),
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    /** "Week of 4 Jan · 2 of 5 done" — the child's week that this group opens on. */
    public static function weekStatus(WeeklyTarget $record): string
    {
        $week = WeeklyTarget::query()
            ->where('student_id', $record->student_id)
            ->whereDate('week_start_date', $record->week_start_date)
            ->selectRaw('count(*) as total, sum(case when is_completed then 1 else 0 end) as done')
            ->first();

        return 'Week of '.$record->week_start_date->format('j M').' · '.(int) $week->done.' of '.(int) $week->total.' done';
    }
}

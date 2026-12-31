<?php

namespace App\Filament\Resources\CapReviews\Tables;

use App\Filament\Support\PersonColumn;
use App\Filament\Support\TableEmptyState;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

/**
 * AC-04 — children whose feasible pace needs more levels a week than their cap allows.
 * TD-17 — on a phone each child is one dense card: avatar, name, then chips.
 */
class CapReviewsTable
{
    public static function configure(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No caps to review')
            ->extraAttributes(['class' => 'ss-chip-cards'])
            ->columns([
                PersonColumn::make('student.name')
                    ->label('Student')
                    ->searchable(),
                TextColumn::make('required_pace')
                    ->label('Required pace')
                    ->badge()
                    ->color('warning')
                    ->suffix(' levels/wk')
                    ->sortable(),
                TextColumn::make('exam_date')
                    ->label('Exam')
                    ->date('j M Y')
                    ->badge()
                    ->color('gray')
                    ->sortable(),
            ])
            ->defaultSort('required_pace', 'desc');
    }
}

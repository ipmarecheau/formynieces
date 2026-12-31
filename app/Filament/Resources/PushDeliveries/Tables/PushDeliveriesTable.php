<?php

namespace App\Filament\Resources\PushDeliveries\Tables;

use App\Filament\Support\PersonColumn;
use App\Filament\Support\TableEmptyState;
use App\Models\PushDelivery;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

/**
 * PN-08 — every push attempt. TD-17 — on a phone each push is one dense card: who, when, chips.
 */
class PushDeliveriesTable
{
    public static function configure(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No pushes sent yet')
            ->extraAttributes(['class' => 'ss-chip-cards'])
            ->columns([
                PersonColumn::make('user.name')
                    ->label('To')
                    ->searchable(),
                TextColumn::make('created_at')
                    ->label('When')
                    ->since()
                    ->dateTimeTooltip()
                    ->sortable(),
                TextColumn::make('type')
                    ->label('Type')
                    ->badge()
                    ->searchable(),
                TextColumn::make('criticality')
                    ->badge()
                    ->visibleFrom('md')
                    ->color(fn (PushDelivery $record): string => $record->criticality === 'critical' ? 'warning' : 'gray'),
                TextColumn::make('platform')
                    ->badge()
                    ->visibleFrom('md'),
                TextColumn::make('outcome')
                    ->badge()
                    ->color(fn (PushDelivery $record): string => match ($record->outcome) {
                        PushDelivery::OUTCOME_DELIVERED => 'success',
                        PushDelivery::OUTCOME_SUPPRESSED => 'gray',
                        PushDelivery::OUTCOME_RETRYABLE => 'warning',
                        default => 'danger',
                    }),
                TextColumn::make('reason')
                    ->label('Reason')
                    ->toggleable()
                    ->visibleFrom('md')
                    ->placeholder('—'),
            ])
            ->filters([
                SelectFilter::make('outcome')
                    ->options([
                        PushDelivery::OUTCOME_DELIVERED => 'Delivered',
                        PushDelivery::OUTCOME_SUPPRESSED => 'Suppressed',
                        PushDelivery::OUTCOME_FAILED => 'Failed',
                        PushDelivery::OUTCOME_RETRYABLE => 'Retryable',
                    ]),
                SelectFilter::make('criticality')
                    ->options(['standard' => 'Standard', 'critical' => 'Critical']),
            ])
            ->defaultSort('created_at', 'desc');
    }
}

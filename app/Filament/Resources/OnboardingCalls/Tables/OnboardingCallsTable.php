<?php

namespace App\Filament\Resources\OnboardingCalls\Tables;

use App\Filament\Support\PersonColumn;
use App\Models\OnboardingCall;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class OnboardingCallsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('call_date')
                    ->label('Day')
                    ->date('D j M')
                    ->description(fn (OnboardingCall $record): string => $record->call_time->format('g:ia').' TT', position: 'below')
                    ->sortable(),
                PersonColumn::make('parent_name')
                    ->label('Parent')
                    ->wrap()
                    ->tooltip(fn (OnboardingCall $record): ?string => $record->notes)
                    ->searchable(),
                // TD-16: email and phone share one cell so the table fits a laptop.
                TextColumn::make('phone')
                    ->label('Contact')
                    ->copyable()
                    ->wrap()
                    ->description(fn (OnboardingCall $record): ?string => $record->email, position: 'below')
                    ->searchable(['phone', 'email']),
                TextColumn::make('child_standard')
                    ->visibleFrom('md')
                    ->label('Std')
                    ->placeholder('—'),
                // TD-15: every status reads in plain words with a colour, legacy "booked" included.
                TextColumn::make('status')
                    ->badge()
                    ->formatStateUsing(fn (?string $state): string => OnboardingCall::statusLabel($state))
                    ->color(fn (?string $state): string => OnboardingCall::statusColor($state)),
                TextColumn::make('notes')
                    ->limit(40)
                    ->wrap()
                    ->placeholder('—')
                    ->tooltip(fn (OnboardingCall $record): ?string => $record->notes)
                    ->visibleFrom('2xl'),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->options(collect(OnboardingCall::STATUS_BADGES)->map(fn (array $badge): string => $badge[0])->all()),
            ])
            ->actions([
                EditAction::make(),
            ])
            ->defaultSort('call_date', 'asc')
            ->modifyQueryUsing(fn ($query) => $query->orderBy('call_time'));
    }
}

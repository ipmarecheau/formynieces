<?php

namespace App\Filament\Resources\Users\Tables;

use App\Filament\Support\PersonColumn;
use App\Filament\Support\TableEmptyState;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;

/**
 * TD-09 — everyone with an account. On a phone the list keeps to name, role and the edit action.
 */
class UsersTable
{
    public const ROLE_COLORS = [
        'admin' => 'danger',
        'guardian' => 'warning',
        'parent' => 'warning',
        'student' => 'primary',
    ];

    public static function configure(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No accounts yet')
            // TD-17: on a phone each account is one dense card — avatar, name, then chips.
            ->extraAttributes(['class' => 'ss-chip-cards'])
            ->columns([
                PersonColumn::make('name')
                    ->searchable(['name', 'email'])
                    ->sortable()
                    ->weight('bold')
                    ->description(fn (User $record): ?string => $record->email, position: 'below')
                    ->wrap(),
                TextColumn::make('role')
                    ->badge()
                    ->color(fn (?string $state): string => self::ROLE_COLORS[$state] ?? 'gray')
                    ->formatStateUsing(fn (?string $state): string => ucfirst((string) $state))
                    ->searchable(),
                TextColumn::make('parent.name')
                    ->label('Guardian')
                    ->placeholder('—')
                    ->visibleFrom('md')
                    ->searchable(),
                TextColumn::make('class_group')
                    ->label('Class')
                    ->badge()
                    ->color('primary')
                    ->formatStateUsing(fn (?string $state): string => $state && app(ClassTimetable::class)->exists($state) ? app(ClassTimetable::class)->name($state) : (string) $state)
                    ->placeholder('—')
                    ->visibleFrom('lg'),
                IconColumn::make('email_verified_at')
                    ->label('Verified')
                    ->boolean()
                    ->state(fn (User $record): bool => $record->email_verified_at !== null)
                    ->visibleFrom('lg'),
                TextColumn::make('email')
                    ->label('Email address')
                    ->searchable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('created_at')
                    ->label('Joined')
                    ->since()
                    ->sortable()
                    ->visibleFrom('md'),
                TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                SelectFilter::make('role')
                    ->options(['admin' => 'Admin', 'guardian' => 'Guardian', 'student' => 'Student']),
                TernaryFilter::make('is_test')
                    ->label('QA test accounts'),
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
}

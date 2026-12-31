<?php

namespace App\Filament\Resources\SupportTickets\Tables;

use App\Filament\Support\PersonColumn;
use App\Filament\Support\TableEmptyState;
use App\Models\SupportTicket;
use Filament\Actions\Action;
use Filament\Actions\ActionGroup;
use Filament\Forms\Components\Textarea;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

class SupportTicketsTable
{
    public static function configure(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No help tickets')
            ->columns([
                TextColumn::make('status')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => ucfirst($state))
                    ->color(fn (string $state): string => match ($state) {
                        SupportTicket::STATUS_OPEN => 'danger',
                        SupportTicket::STATUS_TRIAGED => 'warning',
                        SupportTicket::STATUS_RESOLVED => 'success',
                        default => 'gray',
                    }),
                PersonColumn::make('user.name')
                    ->label('From')
                    ->placeholder('Guest')
                    ->description(fn (SupportTicket $r): ?string => $r->student?->name ? 'Child: '.$r->student->name : null, position: 'below')
                    ->searchable(),
                TextColumn::make('message')
                    ->limit(90)
                    ->wrap()
                    ->placeholder('— voice note —')
                    ->tooltip(fn (SupportTicket $r): ?string => $r->message)
                    ->searchable(),
                TextColumn::make('kind')
                    ->visibleFrom('md')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => match ($state) {
                        'issue' => 'Something\'s wrong',
                        'question' => 'Question',
                        'idea' => 'Idea',
                        default => ucfirst($state),
                    })
                    ->color(fn (string $state): string => match ($state) {
                        'issue' => 'danger',
                        'question' => 'info',
                        'idea' => 'success',
                        default => 'gray',
                    }),
                IconColumn::make('audio_path')
                    ->label('Voice')
                    ->boolean()
                    ->trueIcon('heroicon-m-microphone')
                    ->falseIcon('heroicon-m-minus')
                    ->getStateUsing(fn (SupportTicket $r): bool => filled($r->audio_path))
                    ->visibleFrom('lg'),
                TextColumn::make('created_at')
                    ->label('When')
                    ->since()
                    ->sortable(),
                TextColumn::make('role')
                    ->label('Role')
                    ->badge()
                    ->color('gray')
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('url')
                    ->label('Where')
                    ->limit(28)
                    ->tooltip(fn (SupportTicket $r): ?string => $r->url)
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->options([
                        SupportTicket::STATUS_OPEN => 'Open',
                        SupportTicket::STATUS_TRIAGED => 'Triaged',
                        SupportTicket::STATUS_RESOLVED => 'Resolved',
                    ]),
                SelectFilter::make('kind')
                    ->options(['issue' => 'Something\'s wrong', 'question' => 'Question', 'idea' => 'Idea']),
            ])
            ->recordActions([
                ActionGroup::make([
                    Action::make('playAudio')
                        ->label('Play')
                        ->icon('heroicon-m-play')
                        ->color('info')
                        ->url(fn (SupportTicket $r): string => route('support.audio', $r))
                        ->openUrlInNewTab()
                        ->visible(fn (SupportTicket $r): bool => filled($r->audio_path)),
                    Action::make('triage')
                        ->label('Triage')
                        ->icon('heroicon-m-eye')
                        ->color('warning')
                        ->visible(fn (SupportTicket $r): bool => $r->status === SupportTicket::STATUS_OPEN)
                        ->action(fn (SupportTicket $r) => $r->update(['status' => SupportTicket::STATUS_TRIAGED])),
                    Action::make('resolve')
                        ->label('Resolve')
                        ->icon('heroicon-m-check-circle')
                        ->color('success')
                        ->visible(fn (SupportTicket $r): bool => $r->status !== SupportTicket::STATUS_RESOLVED)
                        ->schema([
                            Textarea::make('admin_notes')
                                ->label('Resolution notes (optional)')
                                ->rows(3),
                        ])
                        ->fillForm(fn (SupportTicket $r): array => ['admin_notes' => $r->admin_notes])
                        ->action(fn (array $data, SupportTicket $r) => $r->update([
                            'status' => SupportTicket::STATUS_RESOLVED,
                            'admin_notes' => $data['admin_notes'] ?? $r->admin_notes,
                        ])),
                ])
                    ->label('Ticket actions')
                    ->tooltip('Ticket actions'),
            ])
            // TD-15: open tickets first, then triaged, then resolved; newest first within each.
            ->defaultSort(fn (Builder $query): Builder => $query
                ->orderByRaw('CASE status WHEN ? THEN 0 WHEN ? THEN 1 ELSE 2 END', [SupportTicket::STATUS_OPEN, SupportTicket::STATUS_TRIAGED])
                ->orderByDesc('created_at'));
    }
}

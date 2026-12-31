<?php

namespace App\Filament\Resources\PastPaperAttempts;

use App\Filament\NavigationGroup;
use App\Filament\Resources\PastPaperAttempts\Pages\ListPastPaperAttempts;
use App\Filament\Support\PersonColumn;
use App\Filament\Support\SentenceCaseLabels;
use App\Filament\Support\TableEmptyState;
use App\Models\PastPaperAttempt;
use App\Services\PastPapers\SeaAnswerMarker;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use UnitEnum;

/**
 * PB-25 — every finished sitting, drill and exam check on real SEA questions, with score and time;
 * opening one shows each question's answer, mark and the seconds the child spent on it.
 */
class PastPaperAttemptResource extends Resource
{
    use SentenceCaseLabels;

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Students;

    protected static ?int $navigationSort = 5;

    protected static ?string $model = PastPaperAttempt::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedDocumentCheck;

    protected static ?string $navigationLabel = 'SEA paper results';

    protected static ?string $modelLabel = 'SEA paper result';

    protected static ?string $pluralModelLabel = 'SEA paper results';

    protected static ?string $slug = 'sea-paper-results';

    public const MODE_LABELS = ['exam' => 'Full paper', 'drill' => 'Drill', 'check' => 'Exam check', 'mission' => 'Mission', 'tide' => 'Weekly tide'];

    public static function table(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No SEA paper results yet', 'Results appear when a child hands in a paper, drill or exam check.')
            ->defaultSort('submitted_at', 'desc')
            ->columns([
                PersonColumn::make('student.name')->label('Student')->searchable()->sortable(),
                TextColumn::make('mode')->badge()
                    ->formatStateUsing(fn (string $state): string => self::MODE_LABELS[$state] ?? $state)
                    ->color(fn (string $state): string => match ($state) {
                        'exam' => 'primary', 'check' => 'warning', default => 'gray'
                    }),
                TextColumn::make('what')->label('Paper / topic')->wrap()
                    ->state(fn (PastPaperAttempt $record): string => $record->paper?->title
                        ?? $record->module?->topic
                        ?? ($record->objective ? 'MOE #'.$record->objective->id : '—')),
                TextColumn::make('score')->label('Score')
                    ->state(fn (PastPaperAttempt $record): string => "{$record->score} / {$record->auto_marks}")
                    ->description(fn (PastPaperAttempt $record): string => ($record->percent() ?? 0).'%'),
                TextColumn::make('seconds_used')->label('Time')
                    ->formatStateUsing(fn (?int $state, PastPaperAttempt $record): string => intdiv((int) $state, 60).' min'
                        .($record->time_limit_seconds ? ' / '.intdiv($record->time_limit_seconds, 60) : '')),
                TextColumn::make('passed')->label('Check')->badge()->placeholder('—')
                    ->formatStateUsing(fn (?bool $state): string => $state ? 'Exam-ready' : 'Not yet')
                    ->color(fn (?bool $state): string => $state ? 'success' : 'warning')->visibleFrom('md'),
                TextColumn::make('submitted_at')->label('Handed in')->since()->sortable(),
            ])
            ->filters([
                SelectFilter::make('mode')->options(self::MODE_LABELS),
            ])
            ->recordActions([
                Action::make('open')
                    ->label('Open')
                    ->icon(Heroicon::OutlinedEye)
                    ->modalHeading(fn (PastPaperAttempt $record): string => $record->student->name.' — '.(self::MODE_LABELS[$record->mode] ?? ''))
                    ->modalContent(fn (PastPaperAttempt $record) => view('filament.sea-papers.attempt-items', [
                        'attempt' => $record,
                        'items' => $record->items()->with('version.question.objectives')->get(),
                        'marker' => app(SeaAnswerMarker::class),
                    ]))
                    ->modalSubmitAction(false)
                    ->modalCancelActionLabel('Close'),
            ]);
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->submitted()->with(['student', 'paper', 'module', 'objective']);
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return ['index' => ListPastPaperAttempts::route('/')];
    }
}

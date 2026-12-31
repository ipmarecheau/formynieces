<?php

namespace App\Filament\Resources\StudentPlans\Tables;

use App\Filament\Support\PersonColumn;
use App\Filament\Support\TableEmptyState;
use App\Models\StudentJourney;
use App\Models\SyllabusModule;
use App\Services\Classes\ClassTimetable;
use App\Services\Pacing\PaceCalculator;
use App\Services\Pacing\PlanOverview;
use App\Services\Pacing\SprintPlanner;
use DomainException;
use Filament\Actions\Action;
use Filament\Actions\ActionGroup;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Infolists\Components\TextEntry;
use Filament\Notifications\Notification;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\Filter;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;

/**
 * AP-03 — the admin roster of study plans. Columns read the journey's stored pace reading (written
 * by every rollover); actions reuse SprintPlanner::choose() and PaceCalculator — no logic here.
 */
class StudentPlansTable
{
    public static function configure(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No study plans yet', 'A plan appears after a child finishes the placement check.')
            // TD-17: on a phone each plan is one dense card — avatar, name, then chips.
            ->extraAttributes(['class' => 'ss-chip-cards'])
            ->columns([
                PersonColumn::make('student.name')
                    ->label('Student')
                    ->searchable()
                    ->sortable(),
                // TD-13: the class the timetable places her in (teacher's choice, else her SEA year).
                TextColumn::make('class')
                    ->label('Class')
                    ->badge()
                    ->color('primary')
                    ->placeholder('—')
                    ->state(fn (StudentJourney $record): ?string => $record->student ? app(ClassTimetable::class)->groupFor($record->student) : null)
                    ->formatStateUsing(fn (?string $state): string => $state ? app(ClassTimetable::class)->name($state) : '—')
                    ->visibleFrom('lg'),
                TextColumn::make('plan_mode')
                    ->label('Plan')
                    ->badge()
                    ->formatStateUsing(fn (?string $state): string => PlanOverview::MODE_LABELS[$state ?? 'standard'] ?? 'Full syllabus')
                    ->color(fn (?string $state): string => $state === StudentJourney::PLAN_STANDARD ? 'gray' : 'info'),
                // TD-11: the same plain words as the Gradebook cards ("Usual pace", "Behind pace").
                TextColumn::make('pace')
                    ->label('Pace')
                    ->badge()
                    ->state(fn (StudentJourney $record): string => PlanOverview::paceStatus($record))
                    ->formatStateUsing(fn (string $state): string => PlanOverview::paceLabel($state))
                    ->color(fn (string $state): string => PlanOverview::paceColor($state)),
                TextColumn::make('tailored_weekly_cap')
                    ->visibleFrom('md')
                    ->label('Cap/wk')
                    ->placeholder('usual')
                    ->sortable(),
                // TD-16: the pace readings fold behind the column toggle so the table fits a laptop.
                TextColumn::make('needed_weekly_pace')
                    ->label('Needed/wk')
                    ->numeric(1)
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('actual_weekly_pace')
                    ->label('Actual/wk')
                    ->numeric(1)
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('daily_minutes')
                    ->visibleFrom('md')
                    ->label('Min/day')
                    ->state(fn (StudentJourney $record): int => app(PaceCalculator::class)->dailyMinutes($record)),
                TextColumn::make('pace_gap_choice')
                    ->label('Guardian answer')
                    ->formatStateUsing(fn (?string $state): string => match ($state) {
                        StudentJourney::GAP_MORE_TIME => 'More time',
                        StudentJourney::GAP_NARROW_FOCUS => 'Narrower focus',
                        StudentJourney::GAP_ACCEPT_PARTIAL => 'Accepts partial',
                        default => '—',
                    })
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('exam_date')
                    ->visibleFrom('md')
                    ->label('Exam')
                    ->date('j M y')
                    ->sortable(),
                TextColumn::make('plan_changed_at')
                    ->label('Plan changed')
                    ->since()
                    ->description(fn (StudentJourney $record): ?string => $record->planChangedBy?->name)
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('plan_mode')
                    ->label('Plan')
                    ->options(PlanOverview::MODE_LABELS),
                Filter::make('gap_flagged')
                    ->label('Behind pace')
                    ->toggle()
                    ->query(fn (Builder $query): Builder => $query->where('pace_gap_flagged', true)),
                Filter::make('on_sprint')
                    ->label('On a sprint')
                    ->toggle()
                    ->query(fn (Builder $query): Builder => $query->where('plan_mode', '!=', StudentJourney::PLAN_STANDARD)),
            ])
            ->recordActions([
                ActionGroup::make([
                    Action::make('changePlan')
                        ->label('Change plan')
                        ->icon(Heroicon::OutlinedMap)
                        ->authorize(fn (): bool => (bool) auth()->user()?->isAdmin())
                        ->fillForm(fn (StudentJourney $record): array => ['plan_mode' => $record->plan_mode])
                        ->schema([
                            Select::make('plan_mode')
                                ->label('Plan')
                                ->options(PlanOverview::MODE_LABELS)
                                ->required()
                                ->helperText('Sprints follow their eligibility window (Pacing Settings). Mastery rules never change.'),
                        ])
                        ->action(fn (StudentJourney $record, array $data) => self::choose($record, $data['plan_mode'])),
                    Action::make('regenerateSprint')
                        ->label('Regenerate sprint topics')
                        ->icon(Heroicon::OutlinedArrowPath)
                        ->visible(fn (StudentJourney $record): bool => $record->isSprint())
                        ->authorize(fn (): bool => (bool) auth()->user()?->isAdmin())
                        ->requiresConfirmation()
                        ->modalDescription('Re-picks the sprint topics from her progress today and restarts the sprint clock.')
                        ->action(fn (StudentJourney $record) => self::choose($record, $record->plan_mode, regenerate: true)),
                    Action::make('resetStandard')
                        ->label('Back to full syllabus')
                        ->icon(Heroicon::OutlinedArrowUturnLeft)
                        ->visible(fn (StudentJourney $record): bool => $record->isSprint())
                        ->authorize(fn (): bool => (bool) auth()->user()?->isAdmin())
                        ->requiresConfirmation()
                        ->action(fn (StudentJourney $record) => self::choose($record, StudentJourney::PLAN_STANDARD)),
                    Action::make('dailyMinutes')
                        ->label('Daily minutes')
                        ->icon(Heroicon::OutlinedClock)
                        ->authorize(fn (): bool => (bool) auth()->user()?->isAdmin())
                        ->fillForm(fn (StudentJourney $record): array => ['minutes' => app(PaceCalculator::class)->dailyMinutes($record)])
                        ->schema([
                            TextInput::make('minutes')
                                ->label('Planned study minutes a day')
                                ->integer()
                                ->required()
                                ->minValue(15)
                                ->maxValue(fn (): int => app(PaceCalculator::class)->guidedCapMinutes()),
                        ])
                        ->action(function (StudentJourney $record, array $data): void {
                            app(PaceCalculator::class)->setDailyMinutes($record->student, (int) $data['minutes'], auth()->user());
                            app(PaceCalculator::class)->refresh($record->student);
                            Notification::make()->title('Daily minutes saved')->success()->send();
                        }),
                    Action::make('viewSprint')
                        ->label('Sprint topics')
                        ->icon(Heroicon::OutlinedListBullet)
                        ->visible(fn (StudentJourney $record): bool => $record->isSprint())
                        ->modalSubmitAction(false)
                        ->modalCancelActionLabel('Close')
                        ->schema([
                            TextEntry::make('topics')
                                ->label(fn (StudentJourney $record): string => count($record->sprint_module_ids ?? []).' topics, started '.$record->sprint_started_at?->format('j M Y'))
                                ->state(fn (StudentJourney $record): array => SyllabusModule::whereIn('id', $record->sprint_module_ids ?? [])
                                    ->orderBy('sequence_order')->get()->map(fn (SyllabusModule $m): string => "{$m->subject} · {$m->topic}")->all())
                                ->listWithLineBreaks()
                                ->bulleted(),
                        ]),
                ]),
            ])
            ->defaultSort('pace_gap_flagged', 'desc');
    }

    private static function choose(StudentJourney $record, string $mode, bool $regenerate = false): void
    {
        try {
            app(SprintPlanner::class)->choose($record->student, $mode, auth()->user(), $regenerate);
        } catch (DomainException $e) {
            Notification::make()->title('Plan not changed')->body($e->getMessage())->danger()->send();

            return;
        }

        Notification::make()->title('Plan saved: '.(PlanOverview::MODE_LABELS[$mode] ?? $mode))->success()->send();
    }
}

<?php

namespace App\Filament\Resources\SeaObjectives;

use App\Filament\NavigationGroup;
use App\Filament\Resources\SeaObjectives\Pages\ListSeaObjectives;
use App\Filament\Support\SentenceCaseLabels;
use App\Filament\Support\TableEmptyState;
use App\Models\SeaObjective;
use App\Models\SyllabusModule;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\Select;
use Filament\Notifications\Notification;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;
use UnitEnum;

/**
 * PB-03 — the 189 MOE SEA objectives with the syllabus modules they map to and how many real
 * past-paper questions test them. An admin can re-point an objective at different modules; the
 * importer never overwrites a mapping once it exists.
 */
class SeaObjectiveResource extends Resource
{
    use SentenceCaseLabels;

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Content;

    protected static ?int $navigationSort = 20;

    protected static ?string $model = SeaObjective::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedListBullet;

    protected static ?string $navigationLabel = 'SEA objectives';

    protected static ?string $modelLabel = 'SEA objective';

    protected static ?string $pluralModelLabel = 'SEA objectives';

    protected static ?string $slug = 'sea-objectives';

    public static function table(Table $table): Table
    {
        return TableEmptyState::apply($table, 'No SEA objectives yet', 'Run sea-papers:import to load the bank.')
            ->defaultSort('id')
            ->columns([
                TextColumn::make('id')->label('#')->sortable(),
                TextColumn::make('strand')->badge()->color(fn (string $state): string => match ($state) {
                    'Number' => 'info', 'Measurement' => 'warning', 'Geometry' => 'primary', default => 'success',
                }),
                TextColumn::make('text')->label('Objective')->wrap()->searchable()
                    ->description(fn (SeaObjective $record): string => $record->subtopic.' · '.$record->process),
                TextColumn::make('modules.code')->label('Modules')->badge()->color('gray')->placeholder('Not mapped'),
                TextColumn::make('questions_count')->label('Questions')->counts('questions')->sortable(),
            ])
            ->filters([
                SelectFilter::make('strand')->options(array_combine(SeaObjective::STRANDS, SeaObjective::STRANDS)),
            ])
            ->recordActions([
                Action::make('modules')
                    ->label('Change modules')
                    ->icon(Heroicon::OutlinedArrowsRightLeft)
                    ->fillForm(fn (SeaObjective $record): array => ['modules' => $record->modules->pluck('id')->all()])
                    ->schema([
                        Select::make('modules')
                            ->label('Modules (first is the main one)')
                            ->multiple()
                            ->required()
                            ->options(fn (): array => SyllabusModule::query()->where('subject', 'Math')->whereNotNull('code')
                                ->orderBy('sequence_order')->get()
                                ->mapWithKeys(fn (SyllabusModule $m): array => [$m->id => "{$m->code} {$m->topic}"])->all())
                            ->searchable(),
                    ])
                    ->action(function (SeaObjective $record, array $data): void {
                        static::remap($record, array_map('intval', $data['modules']));
                        Notification::make()->title('Modules updated')->success()->send();
                    }),
            ]);
    }

    /** @param list<int> $moduleIds the first becomes the primary module */
    public static function remap(SeaObjective $objective, array $moduleIds): void
    {
        DB::transaction(function () use ($objective, $moduleIds): void {
            $objective->modules()->sync(collect($moduleIds)->values()->mapWithKeys(fn (int $id, int $i): array => [$id => ['is_primary' => $i === 0]])->all());
        });
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->with('modules');
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return ['index' => ListSeaObjectives::route('/')];
    }
}

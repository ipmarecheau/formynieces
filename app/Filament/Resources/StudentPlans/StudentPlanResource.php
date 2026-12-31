<?php

namespace App\Filament\Resources\StudentPlans;

use App\Filament\NavigationGroup;
use App\Filament\Resources\StudentPlans\Pages\ListStudentPlans;
use App\Filament\Resources\StudentPlans\Tables\StudentPlansTable;
use App\Filament\Support\SentenceCaseLabels;
use App\Models\StudentJourney;
use App\Services\Classes\TeachingToday;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use UnitEnum;

/**
 * AP-03 — every child's study plan in one roster: plan mode, the pace reading, planned daily minutes
 * and the guardian's answer to a pace note, with actions to change the plan, regenerate or end a
 * sprint and set daily minutes. All actions go through SprintPlanner / PaceCalculator.
 */
class StudentPlanResource extends Resource
{
    use SentenceCaseLabels;

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Students;

    protected static ?int $navigationSort = 2;

    protected static ?string $model = StudentJourney::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedMap;

    protected static ?string $navigationLabel = 'Student plans';

    protected static ?string $modelLabel = 'student plan';

    protected static ?string $pluralModelLabel = 'student plans';

    protected static ?string $slug = 'student-plans';

    /** TD-02: how many children's plans are flagging a pace gap right now. */
    public static function getNavigationBadge(): ?string
    {
        $flagged = TeachingToday::gapFlagged()->count();

        return $flagged > 0 ? (string) $flagged : null;
    }

    public static function getNavigationBadgeColor(): string
    {
        return 'warning';
    }

    public static function getNavigationBadgeTooltip(): string
    {
        return 'Pace gaps flagged';
    }

    public static function table(Table $table): Table
    {
        return StudentPlansTable::configure($table);
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()->with(['student', 'planChangedBy'])->whereHas('student', fn (Builder $q) => $q->where('role', 'student'));
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return [
            'index' => ListStudentPlans::route('/'),
        ];
    }
}

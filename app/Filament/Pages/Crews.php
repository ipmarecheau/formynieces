<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Pages\Concerns\HasIconHeading;
use App\Models\Crew;
use App\Models\CrewMessage;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Crews\CrewBuilder;
use App\Services\Crews\Leaderboards;
use BackedEnum;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Collection;
use UnitEnum;

/**
 * CW-01/05 — the teacher sets each class's crews once a term (about six, mixed ability, balanced
 * by XP), moves any child, and reads every crew chat — blocked messages included.
 */
class Crews extends Page
{
    use HasIconHeading;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedUserGroup;

    protected static ?string $navigationLabel = 'Crews';

    protected static ?string $title = 'Crews';

    protected ?string $subheading = 'Crews, their XP and every crew chat.';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Teaching;

    protected static ?int $navigationSort = 5;

    protected string $view = 'filament.pages.crews';

    public string $group = 'foundation';

    /** @return array<string, string> */
    public function classOptions(): array
    {
        $timetable = app(ClassTimetable::class);

        return collect($timetable->groups())->mapWithKeys(fn (string $group): array => [$group => $timetable->name($group)])->all();
    }

    /** @return Collection<int, Crew> */
    public function crews(): Collection
    {
        return Crew::with(['members' => fn ($q) => $q->orderBy('name')])->where('class_group', $this->group)->orderBy('id')->get();
    }

    /** @return Collection<int, User> children in the class who are in no crew */
    public function unplaced(): Collection
    {
        $placed = $this->crews()->flatMap->members->pluck('id');

        return app(ClassTimetable::class)->studentsIn($this->group)->whereNotIn('id', $placed)->orderBy('name')->get();
    }

    /** @return Collection<int, CrewMessage> recent chat across the class's crews, blocked included */
    public function messages(): Collection
    {
        return CrewMessage::with(['crew', 'student'])
            ->whereIn('crew_id', $this->crews()->pluck('id'))
            ->latest('id')->limit(60)->get();
    }

    public function weeklyXp(User $student): int
    {
        return app(Leaderboards::class)->weeklyXp($student);
    }

    public function buildCrews(CrewBuilder $builder): void
    {
        $crews = $builder->build($this->group);

        Notification::make()->title("{$crews->count()} crews set")->success()->send();
    }

    public function moveTo(int $studentId, int|string $crewId, CrewBuilder $builder): void
    {
        $crew = $crewId === '' ? null : Crew::where('class_group', $this->group)->find((int) $crewId);
        $student = app(ClassTimetable::class)->studentsIn($this->group)->find($studentId);

        if ($crew && $student) {
            $builder->move($student, $crew);
        }
    }
}

<?php

namespace App\Services\Crews;

use App\Models\Crew;
use App\Models\User;
use App\Models\XpEvent;
use App\Services\Classes\ClassTimetable;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * CR-01 — the teacher sets crews once a term: about six children each, mixed ability and
 * balanced by XP. Children are dealt out in XP order, snaking back and forth, so every crew
 * gets a spread. The teacher can then move any child. One-off topic breakouts in class do not
 * change crews.
 */
class CrewBuilder
{
    public const SIZE = 6;

    public const NAMES = ['Dolphins', 'Turtles', 'Marlins', 'Pelicans', 'Manatees', 'Seahorses', 'Stingrays', 'Flying Fish', 'Hummingbirds', 'Scarlet Ibis', 'Octopuses', 'Parrotfish'];

    public function __construct(private readonly ClassTimetable $timetable) {}

    /**
     * Replace the class's crews with a fresh, balanced set.
     *
     * @return Collection<int, Crew>
     */
    public function build(string $group): Collection
    {
        $students = $this->timetable->studentsIn($group)->get();
        $xp = XpEvent::whereIn('student_id', $students->pluck('id'))->groupBy('student_id')
            ->selectRaw('student_id, sum(points) as total')->pluck('total', 'student_id');
        $ordered = $students->sortBy([fn (User $a, User $b) => ($xp[$b->id] ?? 0) <=> ($xp[$a->id] ?? 0), fn (User $a, User $b) => $a->id <=> $b->id])->values();
        $count = max(1, (int) round($ordered->count() / self::SIZE));

        return DB::transaction(function () use ($group, $ordered, $count): Collection {
            Crew::where('class_group', $group)->delete();

            $crews = collect(range(0, $count - 1))->map(fn (int $i) => Crew::create([
                'class_group' => $group,
                'name' => self::NAMES[$i % count(self::NAMES)].($i >= count(self::NAMES) ? ' '.(intdiv($i, count(self::NAMES)) + 1) : ''),
            ]));

            foreach ($ordered as $i => $student) {
                $round = intdiv($i, $count);
                $slot = $i % $count;
                $crews[$round % 2 === 0 ? $slot : $count - 1 - $slot]->members()->attach($student->id);
            }

            return $crews;
        });
    }

    /** Move one child to another crew in the same class. */
    public function move(User $student, Crew $to): void
    {
        DB::table('crew_members')->where('student_id', $student->id)->delete();
        $to->members()->attach($student->id);
    }

    public function crewOf(User $student): ?Crew
    {
        return Crew::whereHas('members', fn ($q) => $q->whereKey($student->id))->first();
    }
}

<?php

namespace App\Services\Crews;

use App\Models\Crew;
use App\Models\User;
use App\Models\XpEvent;
use App\Services\Classes\ClassTimetable;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;

/**
 * XP-11..13 — each class's weekly boards, inside the app only (never shown in class). Weekly XP
 * resets on Monday (T&T time) while lifetime XP is kept. Children appear by playful nickname;
 * the board shows the top 10 plus the viewer's own place. A crew's score is its members'
 * average, so crew size does not matter. A child whose parent opted out still earns XP but is
 * not on the boards and sees none.
 */
class Leaderboards
{
    public const TOP = 10;

    private const ADJECTIVES = ['Brave', 'Bright', 'Swift', 'Calm', 'Clever', 'Bold', 'Sunny', 'Steady', 'Lucky', 'Jolly', 'Keen', 'Mighty'];

    private const ANIMALS = ['Dolphin', 'Turtle', 'Marlin', 'Pelican', 'Manatee', 'Seahorse', 'Stingray', 'Flying Fish', 'Hummingbird', 'Ibis', 'Octopus', 'Parrotfish'];

    public function __construct(private readonly ClassTimetable $timetable) {}

    public function weekStart(?CarbonInterface $now = null): CarbonImmutable
    {
        return CarbonImmutable::instance($now ?? now())->setTimezone($this->timetable->timezone())->startOfWeek();
    }

    public function weeklyXp(User $student, ?CarbonInterface $now = null): int
    {
        return (int) XpEvent::where('student_id', $student->id)->where('awarded_on', '>=', $this->weekStart($now)->toDateString())->sum('points');
    }

    public function lifetimeXp(User $student): int
    {
        return (int) XpEvent::where('student_id', $student->id)->sum('points');
    }

    /**
     * The class's individual board: top 10 by weekly XP, plus the viewer's own place.
     *
     * @return Collection<int, array{rank: int, name: string, xp: int, me: bool}>
     */
    public function individual(string $group, ?User $viewer = null, ?CarbonInterface $now = null): Collection
    {
        $students = $this->timetable->studentsIn($group)->where('leaderboard_opt_out', false)->get();
        $xp = $this->weeklyTotals($students->pluck('id'), $now);

        $ranked = $students
            ->map(fn (User $s): array => ['id' => $s->id, 'name' => $this->nickname($s), 'xp' => (int) ($xp[$s->id] ?? 0)])
            ->sortBy([['xp', 'desc'], ['name', 'asc']])
            ->values()
            ->map(fn (array $row, int $i): array => ['rank' => $i + 1, 'name' => $row['name'], 'xp' => $row['xp'], 'me' => $viewer?->id === $row['id']]);

        $board = $ranked->take(self::TOP);
        $mine = $ranked->firstWhere('me', true);

        return $mine && $mine['rank'] > self::TOP ? $board->push($mine) : $board;
    }

    /**
     * The class's crew board: each crew's average weekly XP.
     *
     * @return Collection<int, array{rank: int, name: string, xp: int, mine: bool}>
     */
    public function crews(string $group, ?User $viewer = null, ?CarbonInterface $now = null): Collection
    {
        $crews = Crew::with('members')->where('class_group', $group)->get();
        $xp = $this->weeklyTotals($crews->flatMap->members->pluck('id'), $now);

        return $crews
            ->map(fn (Crew $crew): array => [
                'name' => $crew->name,
                'xp' => $crew->members->isEmpty() ? 0 : (int) round($crew->members->avg(fn (User $m) => (int) ($xp[$m->id] ?? 0))),
                'mine' => $viewer !== null && $crew->members->contains('id', $viewer->id),
            ])
            ->sortBy([['xp', 'desc'], ['name', 'asc']])
            ->values()
            ->map(fn (array $row, int $i): array => ['rank' => $i + 1] + $row);
    }

    /** XP-12: a playful nickname, given once and kept. */
    public function nickname(User $student): string
    {
        if ($student->nickname) {
            return $student->nickname;
        }

        // On a clash, try the next adjective/animal pairing rather than a number ("Hummingbird 2"
        // read like a glitch — child-day audit). A number is only a last resort once all are taken.
        $seed = crc32((string) $student->id);
        $adjectives = count(self::ADJECTIVES);
        $pairs = $adjectives * count(self::ANIMALS);
        $name = null;

        for ($try = 0; $try < $pairs; $try++) {
            $index = ($seed + $try * 7919) % $pairs;
            $candidate = self::ADJECTIVES[$index % $adjectives].' '.self::ANIMALS[intdiv($index, $adjectives)];
            if (! User::where('nickname', $candidate)->exists()) {
                $name = $candidate;
                break;
            }
        }

        if ($name === null) {
            $base = self::ADJECTIVES[$seed % $adjectives].' '.self::ANIMALS[intdiv($seed, $adjectives) % count(self::ANIMALS)];
            $name = $base;
            for ($n = 2; User::where('nickname', $name)->exists(); $n++) {
                $name = "{$base} {$n}";
            }
        }

        $student->forceFill(['nickname' => $name])->save();

        return $name;
    }

    /**
     * @param  Collection<int, int>  $ids
     * @return Collection<int, int> weekly XP keyed by student id
     */
    private function weeklyTotals(Collection $ids, ?CarbonInterface $now): Collection
    {
        return XpEvent::whereIn('student_id', $ids)
            ->where('awarded_on', '>=', $this->weekStart($now)->toDateString())
            ->groupBy('student_id')
            ->selectRaw('student_id, sum(points) as total')
            ->pluck('total', 'student_id');
    }
}

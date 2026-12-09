<?php

namespace App\Services\Classes;

use App\Models\ClassPlanTopic;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * CP-01..06 — each live class's plan: an ordered list of topics, each pinned to the class day
 * that clarifies it. The app sets the plan; the class and the child's app follow it, and every
 * topic goes round the study loop (introduce in the app → clarify in class → test and drill).
 */
class ClassPlan
{
    public function __construct(private readonly ClassTimetable $timetable) {}

    /**
     * CP-01: lay out the default plan for a class from a date — syllabus order, N new topics a
     * week, each pinned to a real class day (holidays and cancelled classes are skipped).
     * Replaces the class's existing plan. Returns how many topics were placed.
     */
    public function buildDefault(string $group, CarbonInterface $from): int
    {
        $perWeek = max(1, (int) config("classes.groups.{$group}.topics_per_week", 3));
        $modules = SyllabusModule::orderBy('pacing_week')->orderBy('sequence_order')->orderBy('id')->pluck('id');
        $classDays = $this->classDaysFrom($group, CarbonImmutable::instance($from), (int) ceil($modules->count() / $perWeek) + 30);

        $rows = [];
        $position = 0;
        foreach ($classDays->groupBy(fn (CarbonImmutable $day) => $day->startOfWeek()->toDateString()) as $days) {
            foreach ($days->take($perWeek) as $day) {
                if ($position >= $modules->count()) {
                    break 2;
                }
                $rows[] = [
                    'class_group' => $group,
                    'syllabus_module_id' => $modules[$position],
                    'class_date' => $day->toDateString(),
                    'position' => $position + 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
                $position++;
            }
        }

        DB::transaction(function () use ($group, $rows): void {
            ClassPlanTopic::where('class_group', $group)->delete();
            foreach (array_chunk($rows, 200) as $chunk) {
                ClassPlanTopic::insert($chunk);
            }
        });

        return count($rows);
    }

    public function hasPlan(?string $group): bool
    {
        return $group !== null && ClassPlanTopic::where('class_group', $group)->exists();
    }

    /** @return Collection<int, ClassPlanTopic> the topics the class clarifies on a local date */
    public function topicsOn(string $group, CarbonInterface $date): Collection
    {
        return ClassPlanTopic::with('module')
            ->where('class_group', $group)
            ->whereDate('class_date', $this->localDate($date))
            ->orderBy('position')
            ->get();
    }

    /** @return Collection<int, ClassPlanTopic> the class's topics pinned to days in [from, to] */
    public function topicsBetween(string $group, CarbonInterface $from, CarbonInterface $to): Collection
    {
        return ClassPlanTopic::with('module')
            ->where('class_group', $group)
            ->whereDate('class_date', '>=', $this->localDate($from))
            ->whereDate('class_date', '<=', $this->localDate($to))
            ->orderBy('class_date')->orderBy('position')
            ->get();
    }

    /**
     * CP-03: the topics of the child's next class (today's, until that class ends), so the app
     * can introduce them first. Empty when the child has no class or the class has no plan.
     *
     * @return Collection<int, ClassPlanTopic>
     */
    public function upcomingFor(User $student, ?CarbonInterface $now = null): Collection
    {
        $group = $this->timetable->groupFor($student);

        if (! $this->hasPlan($group)) {
            return collect();
        }

        $next = $this->timetable->nextOccurrence($group, $now);

        return $this->topicsOn($group, $next['starts_at']);
    }

    /**
     * CP-05: topics the class has already clarified (class over) that the child has not mastered —
     * the recent ones, so the drill list stays short. Older unfinished topics carry over through
     * the weekly targets.
     *
     * @return Collection<int, ClassPlanTopic>
     */
    public function toDrillFor(User $student, ?CarbonInterface $now = null, int $days = 14, int $limit = 3): Collection
    {
        $group = $this->timetable->groupFor($student);

        if (! $this->hasPlan($group)) {
            return collect();
        }

        $now = CarbonImmutable::instance($now ?? now());
        $local = $now->setTimezone($this->timetable->timezone());
        $mastered = StudentProgress::where('student_id', $student->id)->where('status', 'mastered')->pluck('module_id');

        return $this->topicsBetween($group, $local->subDays($days), $local)
            ->filter(function (ClassPlanTopic $topic) use ($group, $now): bool {
                $occurrence = $this->timetable->occurrenceOn($group, CarbonImmutable::parse($topic->class_date->toDateString(), $this->timetable->timezone()));
                $endsAt = $occurrence['ends_at'] ?? CarbonImmutable::parse($topic->class_date->toDateString(), $this->timetable->timezone())->endOfDay();

                return $now->greaterThanOrEqualTo($endsAt);
            })
            ->reject(fn (ClassPlanTopic $topic) => $mastered->contains($topic->syllabus_module_id))
            ->sortByDesc(fn (ClassPlanTopic $topic) => $topic->class_date->toDateString())
            ->take($limit)
            ->values();
    }

    /**
     * CP-02: the module ids the class plan pins to the week starting $weekStart.
     *
     * @return Collection<int, int>
     */
    public function moduleIdsForWeek(string $group, CarbonInterface $weekStart): Collection
    {
        $start = CarbonImmutable::parse($this->localDate($weekStart), $this->timetable->timezone())->startOfWeek();

        return $this->topicsBetween($group, $start, $start->endOfWeek())->pluck('syllabus_module_id');
    }

    /** @return Collection<int, CarbonImmutable> the class's real class days (local midnight), from a date */
    public function classDaysFrom(string $group, CarbonImmutable $from, int $weeks): Collection
    {
        $day = $from->setTimezone($this->timetable->timezone())->startOfDay();
        $end = $day->addWeeks($weeks);
        $days = collect();

        for (; $day->lessThan($end); $day = $day->addDay()) {
            if ($this->timetable->occurrenceOn($group, $day) !== null) {
                $days->push($day);
            }
        }

        return $days;
    }

    private function localDate(CarbonInterface $date): string
    {
        return CarbonImmutable::instance($date)->setTimezone($this->timetable->timezone())->toDateString();
    }
}

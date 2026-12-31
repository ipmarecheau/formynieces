<?php

declare(strict_types=1);

namespace App\Services\Classes;

use App\Models\HomeworkAssignment;
use App\Models\HomeworkSubmission;
use App\Models\PracticeAttempt;
use App\Models\StudentGuidedTime;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SupportTicket;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Pacing\PlanOverview;
use Carbon\CarbonImmutable;
use Illuminate\Container\Attributes\Scoped;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use RuntimeException;

/**
 * TD-03..06 — the numbers behind the teacher's "Today" dashboard. Read-only: every count comes
 * from the same tables the pages it links to read (Marking inbox, Student plans, Help inbox,
 * the Gradebook's Voyage card), so a number on the dashboard always matches the page behind it.
 * Synthetic QA accounts (is_test) are left out; class counts use ClassTimetable::activeStudentsIn(). Scoped: one instance per request, so the hero
 * and the Needs-you tiles share one set of counts.
 */
#[Scoped]
final class TeachingToday
{
    public const QUIET_DAYS = 7;

    /** @var array{marking: int, gap: int, quiet: int, tickets: int}|null */
    private ?array $needsYou = null;

    public function __construct(private readonly ClassTimetable $timetable) {}

    /** HW-12's queue: handed-in paper homework with no mark yet. */
    public static function markingWaiting(): Builder
    {
        return HomeworkSubmission::query()
            ->whereNotNull('submitted_at')
            ->whereNull('marked_at')
            ->whereHas('assignment', fn (Builder $q) => $q->where('kind', HomeworkAssignment::KIND_PAPER));
    }

    /**
     * Real children whose plan is asking the guardian about a pace gap right now. Counted exactly as
     * PlanOverview::paceStatus() labels "Gap flagged": a child on a sprint reads "Sprint" instead.
     */
    public static function gapFlagged(): Builder
    {
        return StudentJourney::query()
            ->where('pace_gap_flagged', true)
            ->where(fn (Builder $q) => $q->whereNull('plan_mode')->orWhereNotIn('plan_mode', [StudentJourney::PLAN_SPRINT_3M, StudentJourney::PLAN_SPRINT_1M]))
            ->whereHas('student', fn (Builder $q) => $q->where('role', 'student')->where('is_test', false));
    }

    /**
     * Real children who are meant to be studying (set up, confirmed, not paused, with a plan, on the
     * books for at least a week) but logged no practice and no guided time in the last week.
     */
    public static function quietStudents(): Builder
    {
        $since = now()->subDays(self::QUIET_DAYS);

        return User::query()
            ->where('role', 'student')
            ->inClass()
            ->whereNotNull('onboarding_completed_at')
            ->where('created_at', '<=', $since)
            ->whereHas('studentJourney')
            ->whereNotIn('id', PracticeAttempt::query()->select('student_id')->where('created_at', '>=', $since))
            ->whereNotIn('id', StudentGuidedTime::query()->select('student_id')
                ->where('day', '>=', $since->toDateString())->where('active_seconds', '>', 0));
    }

    /**
     * @return array{marking: int, gap: int, quiet: int, tickets: int}
     */
    public function needsYou(): array
    {
        return $this->needsYou ??= [
            'marking' => self::markingWaiting()->count(),
            'gap' => self::gapFlagged()->count(),
            'quiet' => self::quietStudents()->count(),
            'tickets' => SupportTicket::where('status', SupportTicket::STATUS_OPEN)->count(),
        ];
    }

    /**
     * The class that is running now, or the next one to start, across every class.
     *
     * @return array{group: string, name: string, when: string, live: bool, joinable: bool, meeting_url: ?string, students: int}|null
     */
    public function nextClass(): ?array
    {
        $next = null;

        foreach ($this->timetable->groups() as $group) {
            try {
                $occurrence = $this->timetable->nextOccurrence($group);
            } catch (RuntimeException) {
                continue;
            }

            if ($next === null || $occurrence['starts_at']->lessThan($next['occurrence']['starts_at'])) {
                $next = ['group' => $group, 'occurrence' => $occurrence];
            }
        }

        if ($next === null) {
            return null;
        }

        $group = $next['group'];

        return [
            'group' => $group,
            'name' => $this->timetable->name($group),
            'when' => $this->timetable->localDayAndTime($next['occurrence']['starts_at']),
            'live' => now()->greaterThanOrEqualTo($next['occurrence']['starts_at']),
            'joinable' => $this->timetable->isJoinable($group),
            'meeting_url' => $this->timetable->meetingUrl($group),
            'students' => $this->timetable->activeStudentsIn($group)->count(),
        ];
    }

    /**
     * One row per class: size, the class's average Voyage progress (share of levels conquered),
     * and how many children are on track, have a pace gap, or are on a sprint.
     *
     * @return list<array{group: string, name: string, students: int, voyage_percent: int, on_track: int, gap: int, sprint: int, no_plan: int}>
     */
    public function classSnapshot(): array
    {
        $levels = SyllabusModule::count();

        return collect($this->timetable->groups())->map(function (string $group) use ($levels): array {
            $students = $this->timetable->activeStudentsIn($group)->with('studentJourney')->get();
            $statuses = $students->map(fn (User $student): string => PlanOverview::paceStatus($student->studentJourney));
            $conquered = $this->conqueredCounts($students);
            $percents = $students->map(fn (User $student): float => $levels > 0 ? ($conquered[$student->id] ?? 0) / $levels : 0.0);

            return [
                'group' => $group,
                'name' => $this->timetable->name($group),
                'students' => $students->count(),
                'voyage_percent' => (int) round(($percents->avg() ?? 0) * 100),
                'gap' => $statuses->filter(fn (string $s): bool => in_array($s, ['Gap flagged', 'Gap answered'], true))->count(),
                'sprint' => $statuses->filter(fn (string $s): bool => $s === 'Sprint')->count(),
                'no_plan' => $statuses->filter(fn (string $s): bool => $s === 'No plan yet')->count(),
                'on_track' => $statuses->filter(fn (string $s): bool => in_array($s, ['On track', 'Standard cap'], true))->count(),
            ];
        })->values()->all();
    }

    /**
     * Levels each child has conquered, in one query — the same rule the Voyage map uses
     * (StudentProgress::keepsStar(): mastered, due a polish, or topping up).
     *
     * @param  Collection<int, User>  $students
     * @return array<int, int>
     */
    private function conqueredCounts(Collection $students): array
    {
        if ($students->isEmpty()) {
            return [];
        }

        return StudentProgress::whereIn('student_id', $students->pluck('id'))
            ->get()
            ->filter(fn (StudentProgress $progress): bool => $progress->keepsStar())
            ->countBy('student_id')
            ->all();
    }

    /**
     * Guided study minutes across every real child, for each of the last seven days (oldest first).
     *
     * @return list<array{day: string, label: string, minutes: int}>
     */
    public function weeklyMinutes(): array
    {
        $today = CarbonImmutable::now($this->timetable->timezone())->startOfDay();
        $first = $today->subDays(6);

        $seconds = StudentGuidedTime::query()
            ->where('day', '>=', $first->toDateString())
            ->whereHas('student', fn (Builder $q) => $q->where('is_test', false))
            ->get(['day', 'active_seconds'])
            ->groupBy(fn (StudentGuidedTime $row): string => $row->day->toDateString())
            ->map(fn ($rows): int => (int) $rows->sum('active_seconds'));

        return collect(range(0, 6))->map(function (int $offset) use ($first, $seconds): array {
            $day = $first->addDays($offset);

            return [
                'day' => $day->toDateString(),
                'label' => $day->format('D'),
                'minutes' => (int) round(($seconds[$day->toDateString()] ?? 0) / 60),
            ];
        })->all();
    }
}

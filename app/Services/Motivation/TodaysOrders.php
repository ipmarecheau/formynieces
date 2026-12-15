<?php

namespace App\Services\Motivation;

use App\Models\DailyPlan;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Pacing\AdventureMapBuilder;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon;

/**
 * Today's Captain's Orders as ONE list (Captain's Orders audit, 2026-12-14).
 *
 * Every surface that answers "what do I do next?" reads this: the Orders sheet and its ring, Smooth's
 * morning briefing, the "Orders" chip in the Voyage nav, the Continue card, and each order's "Next"
 * hand-off. So they can never disagree.
 *
 *  - CO-17: today is today. The map order carries ONE lesson — the next unfinished weekly target —
 *    by name; the week's other lessons live on the mission card, not in today's list.
 *  - CO-18: one source of truth for "next": the first unfinished weekly target (one she has started
 *    comes first, then curriculum order), else the level her boat is on.
 *  - The ring counts every row that has a button (or is already done); a class that has not opened
 *    yet is shown, but not counted.
 *
 * Child-layer only: names, states and buttons — never a pace number or a deadline.
 */
class TodaysOrders
{
    /** Child-facing names of the daily duties. */
    public const DUTY_LABELS = [
        'morning_tide' => 'Morning Tide',
        'map' => 'Sail the map',
        'writing' => "Writer's Log",
    ];

    /**
     * What each duty asks of her — about how long, and XP only where the ledger really awards it
     * (a finished lesson is +20 XP; reading and writing earn none, so none is promised).
     *
     * @var array<string, string>
     */
    public const DUTY_HINTS = [
        'morning_tide' => 'About 10 min',
        'map' => 'About 20 min · +20 XP a lesson',
        'writing' => 'About 15 min',
    ];

    public function __construct(
        private readonly DailyPlanComposer $composer,
        private readonly AdventureMapBuilder $map,
        private readonly StudyLoopTasks $classTasks,
    ) {}

    /**
     * CO-18 — the one lesson to do next.
     *
     * @param  array<int, array<string, mixed>>|null  $islands  an already-built voyage, to name the island
     * @return array{id:int, topic:string, title:string, subject:string, started:bool, island:?string}|null
     */
    public function nextLesson(User $student, ?Carbon $on = null, ?array $islands = null): ?array
    {
        $on ??= Carbon::today();

        $open = WeeklyTarget::with('module')
            ->where('student_id', $student->id)
            ->where('week_start_date', $on->copy()->startOfWeek()->toDateString())
            ->get()
            ->filter(fn (WeeklyTarget $target): bool => $target->module !== null)
            ->map(fn (WeeklyTarget $target): array => ['target' => $target, 'state' => $target->state()])
            ->reject(fn (array $row): bool => $row['state'] === 'completed')
            ->sortBy(fn (array $row): string => sprintf(
                '%d-%010d-%010d',
                $row['state'] === 'in_progress' ? 0 : 1,
                (int) $row['target']->module->sequence_order,
                $row['target']->module_id,
            ));

        $module = $open->first()['target']->module ?? null;

        if ($module === null) {
            $current = $this->map->currentLevel($student, $islands);
            $module = $current !== null ? SyllabusModule::find($current['id']) : null;
        }

        if ($module === null) {
            return null;
        }

        return [
            'id' => $module->id,
            'topic' => (string) $module->topic,
            'title' => $module->childTitle(),
            'subject' => SyllabusModule::childSubject((string) $module->subject),
            'started' => $this->hasStarted($student->id, $module->id),
            'island' => $this->islandFor($module->id, $islands),
        ];
    }

    /**
     * Today's orders: every row on the sheet, with its state and button, and the ring's count.
     *
     * @return array{
     *     rows: list<array{key:string, kind:string, label:string, detail:?string, subject:?string, hint:?string, state:string, url:?string, verb:?string, counted:bool}>,
     *     done:int, total:int, plan:DailyPlan, nextLesson:?array
     * }
     */
    public function for(User $student, ?Carbon $on = null, ?CarbonInterface $now = null): array
    {
        $on ??= Carbon::today();
        $plan = $this->composer->forDay($student->id, $on);
        $nextLesson = array_key_exists('map', $plan->duties ?? []) ? $this->nextLesson($student, $on) : null;

        $rows = [];
        foreach ($plan->duties ?? [] as $key => $done) {
            if (! isset(self::DUTY_LABELS[$key])) {
                continue;
            }

            $started = $key === 'map' && ($nextLesson['started'] ?? false);
            $rows[] = [
                'key' => $key,
                'kind' => 'duty',
                'label' => self::DUTY_LABELS[$key],
                'detail' => $key === 'map' ? ($nextLesson['title'] ?? null) : null,
                'subject' => $key === 'map' ? ($nextLesson['subject'] ?? null) : null,
                'hint' => self::DUTY_HINTS[$key] ?? null,
                'state' => $done ? 'done' : ($started ? 'started' : 'todo'),
                'url' => $this->dutyUrl($key, $nextLesson),
                'verb' => $started ? 'Continue' : 'Start',
                'counted' => true,
            ];
        }

        foreach ($this->classTasks->for($student, $now) as $index => $task) {
            $rows[] = [
                'key' => $task['kind'].'-'.$index,
                'kind' => $task['kind'],
                'label' => $task['label'],
                'detail' => null,
                'subject' => null,
                'hint' => null,
                'state' => $task['done'] ? 'done' : ($task['url'] === null ? 'info' : 'todo'),
                'url' => $task['url'],
                'verb' => $task['note'],
                'counted' => $task['done'] || $task['url'] !== null,
            ];
        }

        $counted = collect($rows)->where('counted', true);

        return [
            'rows' => $rows,
            'done' => $counted->where('state', 'done')->count(),
            'total' => $counted->count(),
            'plan' => $plan,
            'nextLesson' => $nextLesson,
        ];
    }

    /**
     * Journey audit: the next unfinished order after the one she just did, so a finished task can
     * chain on ("Next: Writer's Log →"). Null when nothing is left.
     *
     * @return array{label:string, url:string}|null
     */
    public function nextAfter(User $student, string $justDone): ?array
    {
        foreach ($this->for($student)['rows'] as $row) {
            if ($row['key'] === $justDone || ! $row['counted'] || $row['state'] === 'done' || $row['url'] === null) {
                continue;
            }

            return [
                'label' => $row['detail'] !== null ? "{$row['label']}: {$row['detail']}" : $row['label'],
                'url' => $row['url'],
            ];
        }

        return null;
    }

    /** @param  array{id:int}|null  $nextLesson */
    private function dutyUrl(string $key, ?array $nextLesson): string
    {
        return match ($key) {
            'morning_tide' => route('student.morning-tide'),
            'writing' => route('student.writing'),
            default => $nextLesson !== null ? route('practice.enter', $nextLesson['id']) : route('student.voyage'),
        };
    }

    private function hasStarted(int $studentId, int $moduleId): bool
    {
        return ModuleStageCompletion::where('student_id', $studentId)->where('module_id', $moduleId)->exists()
            || PracticeAttempt::where('student_id', $studentId)->where('module_id', $moduleId)->exists()
            || StudentProgress::where('student_id', $studentId)->where('module_id', $moduleId)->where('status', 'needs_work')->exists();
    }

    /** @param  array<int, array<string, mixed>>|null  $islands */
    private function islandFor(int $moduleId, ?array $islands): ?string
    {
        foreach ($islands ?? [] as $island) {
            if (collect($island['levels'])->contains('id', $moduleId)) {
                return (string) $island['name'];
            }
        }

        return null;
    }
}

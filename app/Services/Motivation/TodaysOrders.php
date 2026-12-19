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
use Illuminate\Support\Facades\Cache;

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
 *  - The ring counts every row that has a button (or is already done), and the class itself on a
 *    class day — joining class is one of the day's jobs (Isaac, 2026-12-17). Only an exam drill
 *    run in class is shown but never counted.
 *  - A ticked "Sail the map" names the lesson she actually worked on today, not the next one.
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
        'map' => 'About 10–15 min · +20 XP a lesson',   // audit v2 #16: the same length the mission says
        'writing' => 'About 15 min',
    ];

    /** Rows shown on the sheet but never counted in the ring: an exam drill run in class. */
    public const UNCOUNTED_KINDS = ['drill_exam'];

    /** Child-facing names of the learning stages, for "Today so far". */
    private const STAGE_WORDS = [
        ModuleStageCompletion::STAGE_CHECK => 'the quick check',
        ModuleStageCompletion::STAGE_LESSON => 'the lesson',
        ModuleStageCompletion::STAGE_TUTORIAL => 'the worked examples',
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
            // Audit v2 #6: a level resting until tomorrow is not today's level — she carries on with another.
            ->reject(fn (array $row): bool => (bool) StudentProgress::where('student_id', $student->id)
                ->where('module_id', $row['target']->module_id)->first()?->isParked())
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
     *     rows: list<array{key:string, kind:string, label:string, detail:?string, subject:?string, hint:?string, state:string, url:?string, verb:?string, counted:bool, locked:bool, starts?:?string}>,
     *     done:int, total:int, plan:DailyPlan, nextLesson:?array
     * }
     */
    public function for(User $student, ?Carbon $on = null, ?CarbonInterface $now = null): array
    {
        $on ??= Carbon::today();
        $plan = $this->composer->forDay($student->id, $on);
        $nextLesson = array_key_exists('map', $plan->duties ?? []) ? $this->nextLesson($student, $on) : null;

        $mapDone = (bool) (($plan->duties ?? [])['map'] ?? false);
        $lessonDone = $mapDone ? $this->lessonWorkedOn($student->id, $on) : null;

        $rows = [];
        foreach ($plan->duties ?? [] as $key => $done) {
            if (! isset(self::DUTY_LABELS[$key])) {
                continue;
            }

            // Orders re-audit 2 (N1): a done map row names the lesson she did today, never "next".
            $mapLesson = $done ? $lessonDone : $nextLesson;
            $started = $key === 'map' && ($nextLesson['started'] ?? false);
            $rows[] = [
                'key' => $key,
                'kind' => 'duty',
                'label' => self::DUTY_LABELS[$key],
                'detail' => $key === 'map' ? ($mapLesson['title'] ?? null) : null,
                'subject' => $key === 'map' ? ($mapLesson['subject'] ?? null) : null,
                'hint' => self::DUTY_HINTS[$key] ?? null,
                'state' => $done ? 'done' : ($started ? 'started' : 'todo'),
                'url' => $this->dutyUrl($key, $nextLesson),
                'verb' => $started ? 'Continue' : 'Start',
                'counted' => true,
                'locked' => false,
            ];
        }

        foreach ($this->classTasks->for($student, $now) as $index => $task) {
            $isClass = $task['kind'] === 'class';
            $rows[] = [
                'key' => $task['kind'].'-'.$index,
                'kind' => $task['kind'],
                'label' => $task['label'],
                'detail' => $task['detail'] ?? null,
                'subject' => $task['subject'] ?? null,
                'hint' => $task['hint'] ?? null,
                'state' => $task['done'] ? 'done' : ($task['url'] === null && ! $isClass ? 'info' : 'todo'),
                'url' => $task['url'],
                'verb' => $task['note'],
                'counted' => ! in_array($task['kind'], self::UNCOUNTED_KINDS, true) && ($isClass || $task['done'] || $task['url'] !== null),
                'locked' => (bool) ($task['locked'] ?? false),
                'starts' => $task['starts'] ?? null,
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
            default => route('student.mission'),   // DM-01: the map order opens today's mission
        };
    }

    /**
     * Orders re-audit 2 (N1): the lesson her map work today was on — the latest stage she finished,
     * else a level she mastered today, else the level she answered most practice questions on.
     *
     * @return array{id:int, title:string, subject:string}|null
     */
    public function lessonWorkedOn(int $studentId, ?Carbon $on = null): ?array
    {
        $day = ($on ?? Carbon::today())->toDateString();

        $moduleId = ModuleStageCompletion::where('student_id', $studentId)->whereDate('created_at', $day)
            ->latest('id')->value('module_id')
            ?? StudentProgress::where('student_id', $studentId)->where('status', 'mastered')->whereDate('updated_at', $day)
                ->latest('updated_at')->value('module_id')
            ?? PracticeAttempt::where('student_id', $studentId)->whereDate('created_at', $day)
                ->selectRaw('module_id, count(*) as answers')->groupBy('module_id')
                ->orderByDesc('answers')->value('module_id');

        $module = $moduleId !== null ? SyllabusModule::find($moduleId) : null;

        return $module === null ? null : [
            'id' => $module->id,
            'title' => $module->childTitle(),
            'subject' => SyllabusModule::childSubject((string) $module->subject),
        ];
    }

    /**
     * Orders re-audit 2: the map work she finished today, for the Ship's Log's "Today so far" —
     * "the quick check on Factors and primes", "mastered Adding and subtracting".
     *
     * @return list<string>
     */
    public function mapWorkOn(int $studentId, ?Carbon $on = null): array
    {
        $day = ($on ?? Carbon::today())->toDateString();

        $stages = ModuleStageCompletion::with('module')->where('student_id', $studentId)->whereDate('created_at', $day)
            ->orderBy('id')->get()
            ->filter(fn (ModuleStageCompletion $stage): bool => $stage->module !== null && isset(self::STAGE_WORDS[$stage->stage]))
            ->map(fn (ModuleStageCompletion $stage): string => 'You did '.self::STAGE_WORDS[$stage->stage].' on '.$stage->module->childTitle());

        $mastered = StudentProgress::with('module')->where('student_id', $studentId)->where('status', 'mastered')
            ->whereDate('updated_at', $day)->get()
            ->filter(fn (StudentProgress $progress): bool => $progress->module !== null)
            ->map(fn (StudentProgress $progress): string => 'You mastered '.$progress->module->childTitle());

        return $stages->toBase()->merge($mastered->toBase())->unique()->values()->all();
    }

    /**
     * Started = a stage done, an answer given, practice marked needs-work — or a quick check left
     * part-way (LL-41's cache, written by ModuleEntry::saveCheckProgress), so a half-done check
     * says "Continue", never "Start" (Orders re-audit 2).
     */
    private function hasStarted(int $studentId, int $moduleId): bool
    {
        return Cache::has(self::checkProgressKey($studentId, $moduleId))
            || ModuleStageCompletion::where('student_id', $studentId)->where('module_id', $moduleId)->exists()
            || PracticeAttempt::where('student_id', $studentId)->where('module_id', $moduleId)->exists()
            || StudentProgress::where('student_id', $studentId)->where('module_id', $moduleId)->where('status', 'needs_work')->exists();
    }

    /** The cache key ModuleEntry keeps a part-done quick check under (must match ModuleEntry::checkKey). */
    public static function checkProgressKey(int $studentId, int $moduleId): string
    {
        return 'check-progress:'.$studentId.':'.$moduleId;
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

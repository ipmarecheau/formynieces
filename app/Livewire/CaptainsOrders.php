<?php

namespace App\Livewire;

use App\Models\DailyPlan;
use App\Models\DailyReadingAssignment;
use App\Models\StudentStreak;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingSubmission;
use App\Models\XpEvent;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\ExamDrills;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Pacing\AdventureMapBuilder;
use Illuminate\Contracts\View\View;
use Illuminate\Support\Carbon;
use Livewire\Attributes\Session;
use Livewire\Component;

/**
 * Captain's Orders — the collapsible Voyage sidebar (CO / SL).
 *
 * Three tabs: Orders (today's brief + this week's goal), Journal (streaks +
 * milestones), and Logs (the day-by-day record).
 * The student is always resolved from the session, never a URL. No pace deficit,
 * percentage, or weeks-behind figure ever appears here (CO-10 / SL-07); a kind
 * weekly goal count is allowed (CO-11).
 */
class CaptainsOrders extends Component
{
    /** Remembered for the visit, so orders she has put away stay away as she sails about. */
    #[Session(key: 'captains-orders.collapsed')]
    public bool $collapsed = false;

    public string $tab = 'orders';

    /** Debug-only day override for previewing another weekday (e.g. ?as_of=2026-08-17). */
    public ?string $asOf = null;

    /** Orders + the Ship's Log (SL-01). The log folds streaks, milestones, grades and recent days into one tab. */
    private const TABS = ['orders', 'journal'];

    public const DUTY_LABELS = [
        'morning_tide' => 'Morning Tide',
        'map' => 'Sail the map',
        'writing' => "Writer's Log",
    ];

    /**
     * Journey audit: what each order asks of her — about how long, and the XP it can earn where
     * the ledger really awards some (a finished lesson is +20 XP). Never an invented reward.
     *
     * @var array<string, string>
     */
    public const DUTY_HINTS = [
        'morning_tide' => 'about 10 min',
        'map' => 'about 20 min · +20 XP a lesson',
        'writing' => 'about 15 min',
    ];

    /** The day the sheet last opened itself, so it opens on the first visit of each day. */
    #[Session(key: 'captains-orders.opened-on')]
    public ?string $openedOn = null;

    /** The day "Orders cleared!" was last celebrated, so it plays once a day. */
    #[Session(key: 'captains-orders.celebrated-on')]
    public ?string $celebratedOn = null;

    /** Sub-streak display: label => the StudentStreak type it reads. */
    private const SUBSTREAKS = [
        'Reading' => 'reading',
        'Vocabulary' => 'vocabulary',
        'Writing' => 'writing',
        'Map' => 'mastery',
    ];

    private const MILESTONES = [3, 7, 14, 30];

    public function mount(): void
    {
        if (config('app.debug') && ($raw = request()->query('as_of'))) {
            try {
                $this->asOf = Carbon::parse($raw)->toDateString();
            } catch (\Throwable) {
                $this->asOf = null;
            }
        }

        // TP-01: a child fresh from onboarding meets the map first; the orders start rolled up
        // until they've had the orders tip, so Smooth offers it the first time they open them.
        $user = auth()->user();
        $today = $this->today()->toDateString();
        if ($user?->isStudent() && $user->world_revealed_at !== null && ! $user->hasSeenGuide('orders')
            && $user->world_revealed_at->isToday()) {
            $this->collapsed = true;
        } elseif ($this->openedOn !== $today) {
            // Journey audit: the first visit of each day opens on today's orders.
            $this->collapsed = false;
        }
        $this->openedOn = $today;
    }

    public function toggle(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function showTab(string $tab): void
    {
        $tab = $tab === 'logs' ? 'journal' : $tab; // the old Logs tab now lives inside the Ship's Log
        $this->tab = in_array($tab, self::TABS, true) ? $tab : 'orders';
    }

    /**
     * Journey audit: the next unfinished order of today's, after the one she just did, so a
     * finished task can chain on ("Next: Writer's Log →"). Null when nothing is left.
     *
     * @return array{label:string, url:string}|null
     */
    public static function nextOrderFor(User $student, string $justDone): ?array
    {
        $plan = app(DailyPlanComposer::class)->forDay($student->id, Carbon::today());

        foreach ($plan->duties ?? [] as $key => $done) {
            if ($done || $key === $justDone || ! isset(self::DUTY_LABELS[$key])) {
                continue;
            }

            $url = match ($key) {
                'morning_tide' => route('student.morning-tide'),
                'writing' => route('student.writing'),
                default => ($level = app(AdventureMapBuilder::class)->currentLevel($student)) !== null
                    ? route('practice.enter', $level['id'])
                    : route('student.voyage'),
            };

            return ['label' => self::DUTY_LABELS[$key], 'url' => $url];
        }

        return null;
    }

    private function today(): Carbon
    {
        return $this->asOf ? Carbon::parse($this->asOf) : Carbon::today();
    }

    /**
     * Child-day audit: the evening wrap-up — what the child actually did today, the XP it earned,
     * and when the next class is. Null when nothing has been done yet today.
     *
     * @return array{read: ?string, wrote: ?string, xp: int, nextClass: ?string}|null
     */
    private function todayLog(User $student, Carbon $today): ?array
    {
        $read = DailyReadingAssignment::with('passage')
            ->where('student_id', $student->id)
            ->whereDate('date', $today->toDateString())
            ->whereNotNull('completed_at')
            ->first()?->passage?->title;

        $wrote = WritingSubmission::with('prompt')
            ->where('student_id', $student->id)
            ->whereDate('created_at', $today->toDateString())
            ->latest('id')
            ->first()?->prompt?->title;

        $xp = (int) XpEvent::where('student_id', $student->id)
            ->where('awarded_on', $today->toDateString())
            ->sum('points');

        if ($read === null && $wrote === null && $xp === 0) {
            return null;
        }

        $nextClass = null;
        $timetable = app(ClassTimetable::class);
        $group = $timetable->groupFor($student);
        if ($group !== null) {
            $next = $timetable->nextOccurrence($group, $this->asOf ? Carbon::parse($this->asOf) : now());
            $nextClass = $next['starts_at']->setTimezone($timetable->timezone())->format('l \a\t g:i a');
        }

        return ['read' => $read, 'wrote' => $wrote, 'xp' => $xp, 'nextClass' => $nextClass];
    }

    public function render(): View
    {
        $studentId = (int) auth()->id();
        $today = $this->today();

        $composer = app(DailyPlanComposer::class);
        $plan = $composer->forDay($studentId, $today);

        // CO-02 — today's paced lessons, as a check-off task list toward the exam.
        $lessonTasks = $composer->todaysLessonTasks($studentId, $today);

        // Journey audit: "Sail the map" leads straight to the level she is on.
        $currentLevel = array_key_exists('map', $plan->duties ?? [])
            ? app(AdventureMapBuilder::class)->currentLevel(auth()->user())
            : null;

        $duties = collect($plan->duties)->map(fn ($done, $key) => [
            'key' => $key,
            'label' => self::DUTY_LABELS[$key] ?? ucfirst($key),
            'hint' => self::DUTY_HINTS[$key] ?? null,
            'done' => (bool) $done,
            'url' => match ($key) {
                'morning_tide' => route('student.morning-tide'),
                'writing' => route('student.writing'),
                'map' => $currentLevel !== null ? route('practice.enter', $currentLevel['id']) : route('student.voyage'),
                default => null,
            },
        ])->values();
        $ordersDone = $duties->where('done', true)->count();

        // Journey audit: a short "Orders cleared!" moment, once a day, the first time all are done.
        $celebrate = $duties->isNotEmpty() && $ordersDone === $duties->count() && $this->celebratedOn !== $today->toDateString();
        if ($celebrate) {
            $this->celebratedOn = $today->toDateString();
        }

        // This week's goal + progress — a kind count, never a pace number (CO-11).
        $weekStart = $today->copy()->startOfWeek()->toDateString();
        $targets = WeeklyTarget::where('student_id', $studentId)
            ->where('week_start_date', $weekStart)->get();
        $weeklyGoal = $targets->count();
        $weeklyDone = $targets->filter(fn ($t) => $t->state() === 'completed')->count();

        $streaks = StudentStreak::where('student_id', $studentId)->pluck('count', 'type');
        $voyageStreak = (int) ($streaks['voyage'] ?? 0);

        $subStreaks = collect(self::SUBSTREAKS)->map(fn ($type, $label) => [
            'label' => $label,
            'count' => (int) ($streaks[$type] ?? 0),
        ])->values();

        $milestones = collect(self::MILESTONES)->map(fn ($m) => [
            'days' => $m,
            'reached' => $voyageStreak >= $m,
        ]);

        // Journey audit: a day she did anything (any XP — reading, writing, a level) is never a
        // "rest day", weekend or not.
        $plans = DailyPlan::where('student_id', $studentId)->orderByDesc('date')->take(7)->get();
        $activeDays = XpEvent::where('student_id', $studentId)
            ->whereIn('awarded_on', $plans->map(fn ($p) => Carbon::parse($p->date)->toDateString()))
            ->where('points', '>', 0)
            ->pluck('awarded_on')
            ->map(fn ($d) => Carbon::parse($d)->toDateString())
            ->unique();
        $logs = $plans->map(fn ($p) => [
            'date' => Carbon::parse($p->date)->format('D j M'),
            'rest' => $p->duties === [] && ! $activeDays->contains(Carbon::parse($p->date)->toDateString()),
            'done' => $p->isMinimumMet(),
            // Level climb audit: a day she did some work but didn't clear the orders is "a bit done",
            // never "at sea" (which a child reads as "I sailed that day").
            'some' => $activeDays->contains(Carbon::parse($p->date)->toDateString())
                || collect($p->duties ?? [])->contains(true),
        ]);

        // CP-03..06: the class side of the one to-do list (class, introduce, drill, homework).
        $student = auth()->user();
        $classTasks = app(StudyLoopTasks::class)->for($student, $this->asOf ? Carbon::parse($this->asOf)->setTimeFrom(now()) : null);

        // ED-04: the child's own grades, framed kindly — never anyone else's, never a ranking.
        $grades = app(ExamDrills::class)->gradesFor($student)->take(5)
            ->map(fn (array $g) => $g + ['kind_word' => ExamDrills::kindWord($g['percent'])]);

        return view('livewire.captains-orders', [
            'todayLog' => $this->todayLog($student, $today),
            'classTasks' => $classTasks,
            'grades' => $grades,
            'duties' => $duties,
            'lessonTasks' => $lessonTasks,
            'writingDay' => $plan->is_writing_day,
            'writingDone' => (bool) ($plan->duties['writing'] ?? true),
            'isRestDay' => $plan->duties === [],
            'isEvening' => ($this->asOf ? Carbon::parse($this->asOf)->hour : Carbon::now()->hour) >= 17,
            'allDone' => $plan->isMinimumMet(),
            'ordersDone' => $ordersDone,
            'ordersTotal' => $duties->count(),
            'celebrate' => $celebrate,
            'weeklyGoal' => $weeklyGoal,
            'weeklyDone' => $weeklyDone,
            'weeklyPct' => $weeklyGoal > 0 ? (int) round($weeklyDone / $weeklyGoal * 100) : 0,
            'voyageStreak' => $voyageStreak,
            'subStreaks' => $subStreaks,
            'milestones' => $milestones,
            'logs' => $logs,
        ]);
    }
}

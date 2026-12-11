<?php

namespace App\Livewire;

use App\Models\DailyPlan;
use App\Models\StudentStreak;
use App\Models\WeeklyTarget;
use App\Services\Classes\ExamDrills;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Motivation\DailyPlanComposer;
use Illuminate\Contracts\View\View;
use Illuminate\Support\Carbon;
use Livewire\Attributes\On;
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

    private const DUTY_LABELS = [
        'morning_tide' => 'Morning Tide',
        'map' => 'Sail the map',
        'writing' => "Ship's writing",
    ];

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

        // TR-07: during the overworld tour the orders start rolled up, so opening
        // them is a step of the tour (the student taps the scroll to expand it).
        if (auth()->user()?->tour_stage === 'overworld') {
            $this->collapsed = true;
        }
    }

    public function toggle(): void
    {
        $this->collapsed = ! $this->collapsed;
        // Let the tour advance when the student opens the orders (TR-07).
        $this->dispatch('orders-toggled', collapsed: $this->collapsed);
    }

    /** TR-07 — the tour rolls the orders back up before the island hand-off. */
    #[On('tour-collapse-orders')]
    public function collapseForTour(): void
    {
        $this->collapsed = true;
    }

    public function showTab(string $tab): void
    {
        $tab = $tab === 'logs' ? 'journal' : $tab; // the old Logs tab now lives inside the Ship's Log
        $this->tab = in_array($tab, self::TABS, true) ? $tab : 'orders';
    }

    /** TR-07 — the tour switches tabs as Smooth walks the student through each one. */
    #[On('tour-show-tab')]
    public function showTabForTour(string $tab): void
    {
        $this->collapsed = false;
        $this->showTab($tab);
    }

    private function today(): Carbon
    {
        return $this->asOf ? Carbon::parse($this->asOf) : Carbon::today();
    }

    public function render(): View
    {
        $studentId = (int) auth()->id();
        $today = $this->today();

        $composer = app(DailyPlanComposer::class);
        $plan = $composer->forDay($studentId, $today);

        // CO-02 — today's paced lessons, as a check-off task list toward the exam.
        $lessonTasks = $composer->todaysLessonTasks($studentId, $today);

        $duties = collect($plan->duties)->map(fn ($done, $key) => [
            'key' => $key,
            'label' => self::DUTY_LABELS[$key] ?? ucfirst($key),
            'done' => (bool) $done,
        ])->values();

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

        $logs = DailyPlan::where('student_id', $studentId)
            ->orderByDesc('date')->take(7)->get()
            ->map(fn ($p) => [
                'date' => Carbon::parse($p->date)->format('D j M'),
                'rest' => $p->duties === [],
                'done' => $p->isMinimumMet(),
            ]);

        // CP-03..06: the class side of the one to-do list (class, introduce, drill, homework).
        $student = auth()->user();
        $classTasks = app(StudyLoopTasks::class)->for($student, $this->asOf ? Carbon::parse($this->asOf)->setTimeFrom(now()) : null);

        // ED-04: the child's own grades, framed kindly — never anyone else's, never a ranking.
        $grades = app(ExamDrills::class)->gradesFor($student)->take(5)
            ->map(fn (array $g) => $g + ['kind_word' => ExamDrills::kindWord($g['percent'])]);

        return view('livewire.captains-orders', [
            'classTasks' => $classTasks,
            'grades' => $grades,
            'duties' => $duties,
            'lessonTasks' => $lessonTasks,
            'writingDay' => $plan->is_writing_day,
            'writingDone' => (bool) ($plan->duties['writing'] ?? true),
            'isRestDay' => $plan->duties === [],
            'isEvening' => ($this->asOf ? Carbon::parse($this->asOf)->hour : Carbon::now()->hour) >= 17,
            'allDone' => $plan->isMinimumMet(),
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

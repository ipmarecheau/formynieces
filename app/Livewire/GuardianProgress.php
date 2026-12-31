<?php

namespace App\Livewire;

use App\Models\PracticeAttempt;
use App\Models\StudentGuidedTime;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Estimator\PerformanceEstimator;
use App\Services\Guardian\ChildContext;
use App\Services\Guardian\ChildIntake;
use App\Services\Guardian\ChildProgressReport;
use App\Services\Pacing\PaceCalculator;
use App\Services\Pacing\SprintPlanner;
use App\Services\PastPapers\SeaProgressReport;
use App\Services\Practice\HonestProgress;
use App\Support\PacingConfig;
use DomainException;
use Illuminate\Support\Carbon;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * PH-03 / PU-05 — Progress, grouped by the parent's questions: are they on pace for SEA (ONE card —
 * Pace | Plan | Estimate), where do they need help, what have they mastered, writing, and the year
 * ahead; pause and retake at the bottom. Every count comes from ChildProgressReport, the same source as Home.
 * The full year calendar folds away at the bottom.
 */
class GuardianProgress extends Component
{
    /**
     * M3 (audit r2 N2): the child this page was opened for, locked after mount. Every action acts on
     * this child — re-checked as this guardian's own — even if another tab switched the chosen child.
     */
    #[Locked]
    public ?int $studentId = null;

    /** PC-08: the plan chooser opens when the grown-up picks "narrow the focus". */
    public bool $showPlans = false;

    public ?string $flash = null;

    public function mount(ChildContext $context): void
    {
        $this->studentId = $context->current(auth()->user())?->id;
    }

    #[Layout('layouts.guardian')]
    public function render(ChildContext $context, ChildProgressReport $reports, PerformanceEstimator $estimator, SprintPlanner $sprints)
    {
        $child = $this->child() ?? $context->current(auth()->user());
        $this->studentId = $child?->id;
        $report = $child ? $reports->for($child) : null;
        $journey = $child?->studentJourney;
        $sprintsOn = app(PacingConfig::class)->bool('sprints_enabled', false);
        $calendar = $child ? $this->calendar($child, $report) : [];

        return view('livewire.guardian-progress', [
            'child' => $child,
            'hasChild' => $child !== null,
            'report' => $report,
            'buckets' => $report ? array_map(fn (array $s): array => $s['buckets'], $report['mastery']['subjects']) : [],
            'estimate' => $child && $report ? $estimator->estimate($child, $report['analysis']['subject_analysis'] ?? []) : null,
            'calendar' => $calendar,
            'nextWeeks' => $this->nextWeeks($calendar),
            'weeksChart' => $child ? $this->weeksChart($child) : ['unit' => 'minutes', 'weeks' => []],
            'soft' => $child !== null && app(ChildIntake::class)->wantsSoftTone($child),
            // P3: "Sprint the big topics" only when a sprint can actually be chosen now.
            'sprintOffer' => $child && $sprintsOn && $sprints->canSprint($child),
            // PC-10 / SS-06: one guardian-only pace story, and the free plan options with honest forecasts.
            'journey' => $journey,
            'tailored' => $report['tailored'] ?? null,
            'forecasts' => $child && $journey && $sprintsOn
                ? collect(StudentJourney::PLAN_MODES)->mapWithKeys(fn (string $mode): array => [$mode => $sprints->forecast($child, $mode)])->filter()->all()
                : [],
            'sprintsOn' => $sprintsOn,
            // PU-05: the pace card opens on the tab that answers the parent's question right now.
            'examTrend' => $child ? app(HonestProgress::class)->forStudent($child) : null,   // HM-01/02, moved from Home
            'seaProgress' => $child ? app(SeaProgressReport::class)->forStudent($child->id) : null,   // PB-24
            'paceTab' => $this->showPlans || ($journey?->plan_mode ?? StudentJourney::PLAN_STANDARD) !== StudentJourney::PLAN_STANDARD ? 'plan' : 'pace',
            'sprintFinished' => $journey?->sprint_completed_at !== null && $journey->sprint_completed_at->gt(now()->subDays(14)),
        ]);
    }

    /** PC-08: the grown-up's answer to "the plan needs more than her recent pace". */
    public function answerPaceGap(string $choice, PaceCalculator $pace): void
    {
        $child = $this->child();
        $journey = $child ? $pace->answerGap($child, $choice, auth()->user()) : null;

        if ($journey === null) {
            return;
        }

        $this->flash = match ($choice) {
            StudentJourney::GAP_MORE_TIME => 'Planned study time is now about '.$pace->dailyMinutes($journey).' minutes a day.',
            StudentJourney::GAP_ACCEPT_PARTIAL => 'Got it — the plan keeps its steady pace, and covers what fits.',
            default => null,
        };
        $this->showPlans = $choice === StudentJourney::GAP_NARROW_FOCUS;
    }

    /** SS-01: choose the child's plan — the full syllabus or a SEA Sprint (free; no pricing here). */
    public function choosePlan(string $mode, SprintPlanner $sprints): void
    {
        $child = $this->child();

        if ($child?->studentJourney === null || ! in_array($mode, StudentJourney::PLAN_MODES, true)) {
            return;
        }

        try {
            $sprints->choose($child, $mode, auth()->user());
        } catch (DomainException $e) {
            $this->flash = $e->getMessage();

            return;
        }

        $this->showPlans = false;
        $this->flash = $mode === StudentJourney::PLAN_STANDARD
            ? 'Back on the full syllabus plan.'
            : 'Sprint chosen — the weekly topics now follow the sprint.';
    }

    /**
     * The design pass: practice per week for the last eight weeks, oldest first, for the bar chart.
     * Guided-time minutes when there are any; polish pass: else answers, so a child who practised
     * without guided-time rows still gets a chart. The unit travels with the bars.
     *
     * @return array{unit: string, weeks: array<int, array{label: string, value: int, now: bool}>}
     */
    private function weeksChart(User $child): array
    {
        $start = Carbon::today()->startOfWeek()->subWeeks(7);
        $byDay = StudentGuidedTime::where('student_id', $child->id)->where('day', '>=', $start->toDateString())
            ->get(['day', 'active_seconds']);
        $useMinutes = $byDay->sum('active_seconds') >= 60;
        $answers = $useMinutes ? collect() : PracticeAttempt::where('student_id', $child->id)->where('created_at', '>=', $start)->pluck('created_at');
        $weeks = [];

        for ($i = 0; $i < 8; $i++) {
            $from = $start->copy()->addWeeks($i);
            $to = $from->copy()->addWeek();
            $value = $useMinutes
                ? (int) round($byDay->filter(fn (StudentGuidedTime $d): bool => $d->day->gte($from) && $d->day->lt($to))->sum('active_seconds') / 60)
                : $answers->filter(fn ($at): bool => Carbon::parse($at)->gte($from) && Carbon::parse($at)->lt($to))->count();
            $weeks[] = ['label' => $from->format('j M'), 'value' => $value, 'now' => $i === 7];
        }

        return ['unit' => $useMinutes ? 'minutes' : 'answers', 'weeks' => $weeks];
    }

    /**
     * The next three weeks of the year ahead (from this week), flattened from the calendar.
     *
     * @param  array<int, array<string, mixed>>  $calendar
     * @return array<int, array<string, mixed>>
     */
    private function nextWeeks(array $calendar): array
    {
        $weeks = collect($calendar)->flatMap(fn (array $m): array => $m['weeks'])->values();
        $now = $weeks->search(fn (array $w): bool => $w['is_current']);

        return $weeks->slice($now === false ? 0 : $now, 3)->values()->all();
    }

    /** The child on screen (the locked id), re-checked as this guardian's own on every request. */
    private function child(): ?User
    {
        return app(ChildContext::class)->owned(auth()->user(), $this->studentId);
    }

    /**
     * The whole syllabus as month → week → topics, dated from the child's journey, each topic in its
     * parent bucket. Folded away by default; "this week" is marked.
     *
     * @return array<int, array{key: string, label: string, is_current: bool, mastered: int, total: int, weeks: array<int, array{week_no: int, date: string, is_current: bool, topics: array<int, array{topic: string, bucket: string}>}>}>
     */
    private function calendar(User $child, array $report): array
    {
        $journey = $child->studentJourney;

        if ($journey?->journey_start === null) {
            return [];
        }

        $currentWeek = (int) ($report['analysis']['current_week'] ?? 0);
        $statuses = StudentProgress::where('student_id', $child->id)->pluck('status', 'module_id');
        $anchor = Carbon::parse($journey->journey_start)->startOfWeek();
        $months = [];

        foreach (SyllabusModule::orderBy('pacing_week')->orderBy('sequence_order')->get(['id', 'topic', 'pacing_week']) as $module) {
            $weekNo = (int) $module->pacing_week;
            $date = $anchor->copy()->addWeeks($weekNo - 1);
            $key = $date->format('Y-m');
            $bucket = ChildProgressReport::BUCKETS[$statuses->get($module->id) ?? 'not_started'] ?? 'not_started';

            $months[$key] ??= ['key' => $key, 'label' => $date->format('F Y'), 'is_current' => false, 'mastered' => 0, 'total' => 0, 'weeks' => []];
            $months[$key]['weeks'][$weekNo] ??= ['week_no' => $weekNo, 'date' => $date->format('j M'), 'is_current' => $weekNo === $currentWeek, 'topics' => []];
            $months[$key]['weeks'][$weekNo]['topics'][] = ['topic' => ChildProgressReport::topicName((string) $module->topic), 'bucket' => $bucket];
            $months[$key]['total']++;
            $months[$key]['mastered'] += $bucket === 'mastered' ? 1 : 0;
            $months[$key]['is_current'] = $months[$key]['is_current'] || $weekNo === $currentWeek;
        }

        return array_values(array_map(function (array $m): array {
            $m['weeks'] = array_values($m['weeks']);

            return $m;
        }, $months));
    }
}

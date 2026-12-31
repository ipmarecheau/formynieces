<?php

namespace App\Livewire;

use App\Models\ClassAttendance;
use App\Models\ClassSession;
use App\Models\HomeworkSubmission;
use App\Models\PracticeAttempt;
use App\Models\StudentGuidedTime;
use App\Models\StudentJourney;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Diagnostic\ReconciliationResolver;
use App\Services\ExamAgentService;
use App\Services\Guardian\ChildContext;
use App\Services\Guardian\ChildIntake;
use App\Services\Guardian\ChildProgressReport;
use App\Services\Guardian\GuardianActionList;
use App\Services\Guardian\NotificationRouting;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\PaceCalculator;
use App\Services\Pacing\PauseService;
use App\Services\Pacing\SprintPlanner;
use App\Support\PacingConfig;
use App\Support\VoyageIslands;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Attributes\Url;
use Livewire\Component;

/**
 * PH-01 / PU-01..03 — the parent's Home, in the Voyage's colours: a greeting, the hero card (the
 * child's boat on their island, a ring of islands conquered, one status line, one button), "Needs
 * you" (only when something does), this week in three tiles, the road to SEA, Smooth's note led by the
 * family's goals, and what's coming up. Every figure comes from ChildProgressReport, so Home and
 * Progress always agree. Explanations live on Progress, never here.
 */
class GuardianDashboard extends Component
{
    /** Child on screen; a deep link may name it (?studentId=). Locked after mount (audit r2 N2). */
    #[Url]
    #[Locked]
    public ?int $studentId = null;

    /** Retired in-page sections redirect to the tab that now holds them (PH-01). */
    #[Url]
    public string $section = '';

    /** The weekly AI note, loaded after first paint and cached per child per week. */
    public ?string $aiSummary = null;

    public bool $aiSummaryLoaded = false;

    public ?string $flash = null;

    /** PU-02: the bottom sheet open over Home — 'pace' or 'placement' — or null. */
    public ?string $sheet = null;

    public function mount(ChildContext $context)
    {
        $redirect = match ($this->section) {
            'pace', 'estimator' => route('guardian.progress'),
            'rewards' => route('guardian.account'),
            default => null,
        };

        if ($redirect !== null) {
            return $this->redirect($redirect);
        }

        // PW-02: a new parent finishes the wizard's required screens first.
        if (auth()->user()->needsParentOnboarding()) {
            return $this->redirect(route('parent.onboard'));
        }

        if ($this->studentId !== null) {
            $context->choose(auth()->user(), $this->studentId);
        }

        $this->studentId = $context->current(auth()->user())?->id;
    }

    #[Layout('layouts.guardian')]
    public function render(ChildContext $context, ChildProgressReport $reports, GuardianActionList $actions, ChildIntake $intake)
    {
        $guardian = auth()->user();
        $students = $context->children($guardian);
        $child = $this->child() ?? $context->current($guardian);
        $this->studentId = $child?->id;
        $report = $child ? $reports->for($child) : null;
        $tiles = $child && $report ? $this->tiles($child, $report, $intake) : null;
        $isNew = $report !== null && in_array($report['stage'], ['not_signed_in', 'getting_started'], true);

        return view('livewire.guardian-dashboard', [
            'students' => $students,
            'child' => $child,
            'report' => $report,
            'greeting' => $this->greeting($guardian),
            'soft' => $child !== null && $intake->wantsSoftTone($child),
            'needs' => $child ? $actions->for($guardian, $child, $report) : [],
            'hero' => $child && $report ? $this->hero($child, $report) : null,
            'tiles' => $tiles,
            'road' => $child && $report ? $this->road($child, $report) : null,
            // A new child's Home shows no topics, so the goal line can't point at any.
            'goalLine' => $child ? $intake->goalSentence($child, $report['first_name'], $isNew ? [] : ($tiles['topics'] ?? [])) : null,
            'comingUp' => $child && $report ? $this->comingUp($child, $report, $intake) : [],
            'sprintsOn' => app(PacingConfig::class)->bool('sprints_enabled', false),
            // P3: the sheet only offers a sprint that can be chosen now.
            'sprintOffer' => $child !== null && app(PacingConfig::class)->bool('sprints_enabled', false) && app(SprintPlanner::class)->canSprint($child),
        ]);
    }

    /**
     * The weekly AI note — only once the child has done enough for it to say something true
     * (PH-04). Written with the family's goals and worries (PU-09). Cached per child per week.
     */
    public function loadAiSummary(ExamAgentService $examAgent, ChildProgressReport $reports, ChildIntake $intake): void
    {
        $this->aiSummaryLoaded = true;
        $child = $this->child();

        if ($child === null || ! $reports->for($child)['has_evidence']) {
            $this->aiSummary = null;

            return;
        }

        $tags = $intake->tags($child, auth()->user()->guardianProfile);
        $analysis = $examAgent->analyse($child) + ['child_name' => $reports->firstName($child), 'parent_tags' => $tags];
        $week = (int) ($analysis['current_week'] ?? 0);

        $this->aiSummary = Cache::remember(
            "guardian-ai-summary:v3:{$child->id}:{$week}:".md5(implode('|', $tags)),
            now()->addWeek(),
            fn (): string => $examAgent->generateSummary($analysis, 'guardian'),
        );
    }

    public function openSheet(string $sheet): void
    {
        $this->sheet = in_array($sheet, ['pace', 'placement'], true) ? $sheet : null;
    }

    public function closeSheet(): void
    {
        $this->sheet = null;
    }

    /** PU-02: the pace decision, answered from Home's bottom sheet — the same answer as on Progress. */
    public function answerPaceGap(string $choice, PaceCalculator $pace): void
    {
        $child = $this->child();
        $journey = $child ? $pace->answerGap($child, $choice, auth()->user()) : null;
        $this->sheet = null;

        if ($journey === null) {
            return;
        }

        if ($choice === StudentJourney::GAP_NARROW_FOCUS) {
            $this->redirect(route('guardian.progress').'#pace');

            return;
        }

        $this->flash = $choice === StudentJourney::GAP_MORE_TIME
            ? 'Now about '.$pace->dailyMinutes($journey).' minutes a day.'
            : 'Done — the plan covers what fits.';
    }

    /** "Setup" row: not now — away for 14 days (PW-08). */
    public function snoozeSetup(GuardianActionList $actions): void
    {
        $actions->snoozeSetup(auth()->user());
    }

    /** The paused hero's one action: resume, for the child on screen (PH-05). */
    public function resumeJourney(PauseService $pauses, ChildProgressReport $reports): void
    {
        $child = $this->child();

        if ($child !== null && $child->isPaused()) {
            $pauses->resume($child);
            $this->flash = $reports->firstName($child)."'s learning is back on.";
            $this->dispatch('journey-resumed');
        }
    }

    /** Follow the placement check over the areas the parent named [RR-04, PH-02]. */
    public function proceedWithDiagnostic(ReconciliationResolver $resolver): void
    {
        $this->sheet = null;
        if ($child = $this->child()) {
            $resolver->proceedWithDiagnostic($child);
            $this->flash = 'Done — '.app(ChildProgressReport::class)->firstName($child)."'s plan follows the placement check.";
        }
    }

    /** Keep the areas the parent named [RR-04/05, PH-02]. */
    public function keepWeakAreas(ReconciliationResolver $resolver): void
    {
        $this->sheet = null;
        if ($child = $this->child()) {
            $resolver->keepStatedWeakAreas($child);
            $this->flash = 'Done — '.app(ChildProgressReport::class)->firstName($child)."'s plan keeps the areas you named.";
        }
    }

    /** The child on screen (the locked id), re-checked as this guardian's own on every request. */
    private function child(): ?User
    {
        return app(ChildContext::class)->owned(auth()->user(), $this->studentId);
    }

    /** "Good evening, Maria" — the greeting the parent chose, else their first name (PU-08). */
    private function greeting(User $guardian): string
    {
        $hour = (int) now(app(ClassTimetable::class)->timezone())->format('G');
        $part = $hour < 12 ? 'Good morning' : ($hour < 17 ? 'Good afternoon' : 'Good evening');
        $profile = $guardian->guardianProfile;
        $name = $profile?->salutation ?: NotificationRouting::firstName($guardian);

        return $name ? "{$part}, {$name}" : $part;
    }

    /**
     * The hero: the island the boat is on, islands conquered of 13, and the pace line.
     *
     * @param  array<string, mixed>  $report
     * @return array{conquered: int, total: int, island: ?string, slug: string, pace: ?string, needs_pace: bool, choice: ?string}
     */
    private function hero(User $child, array $report): array
    {
        $islands = $child->studentJourney !== null ? app(AdventureMapBuilder::class)->buildVoyage($child) : [];
        $conquered = collect($islands)->where('state', 'mastered')->count();
        $current = collect($islands)->firstWhere('current', true);
        $index = $current ? array_search($current['slug'] ?? null, array_column(VoyageIslands::all(), 'slug'), true) : false;
        $tailored = $report['tailored'] ?? null;
        $needsPace = $tailored !== null && $tailored['gap'] && $tailored['show_gap'];

        $pace = null;
        if ($report['exam']['label'] && ! $report['exam']['passed'] && in_array($report['stage'], ['on_track', 'slightly_behind', 'behind'], true)) {
            $parts = ['SEA in '.$report['exam']['days'].' days', $this->planLabel($child)];
            if ($needsPace) {
                $parts[] = 'Pace: needs a decision';
            } elseif ($tailored !== null) {
                $parts[] = $tailored['per_week'].' topics a week';
            }
            $pace = implode(' · ', $parts);
        }

        return [
            'conquered' => $conquered,
            'total' => VoyageIslands::COUNT,
            'island' => $current ? ($index !== false ? 'Island '.($index + 1).' · ' : '').$current['name'] : null,
            'slug' => $current['slug'] ?? 'feather-isle',
            'pace' => $pace,
            'needs_pace' => $needsPace,
            // G-1: once answered, Home says what was chosen — the same story as Progress.
            'choice' => $tailored !== null && $tailored['gap'] && ! $needsPace && $tailored['choice']
                ? ChildProgressReport::choiceWords($tailored['choice'], $tailored['choice_at']) : null,
        ];
    }

    private function planLabel(User $child): string
    {
        $mode = $child->studentJourney?->plan_mode ?? StudentJourney::PLAN_STANDARD;

        return $mode === StudentJourney::PLAN_STANDARD
            ? 'Full syllabus'
            : (string) (config("pacing.sprints.{$mode}.label") ?? 'Sprint');
    }

    /**
     * This week in three tiles, the first three topics (Maths first for a Maths goal), and the change
     * in active days on last week.
     *
     * @param  array<string, mixed>  $report
     * @return array{days: int, minutes: int, done: int, total: int, topics: array<int, array<string, mixed>>, more: int, trend: int}
     */
    private function tiles(User $child, array $report, ChildIntake $intake): array
    {
        $week = $report['week'];
        $topics = collect($week['topics']);

        if (($lead = $intake->leadSubject($child)) !== null) {
            $topics = $topics->sortBy(fn (array $t): int => $t['subject'] === $lead ? 0 : 1)->values();
        }

        return [
            'days' => $week['days_active'],
            'minutes' => $week['minutes'],
            'done' => $week['topics_done'],
            'total' => $week['topics_total'],
            'topics' => $topics->take(3)->all(),
            'more' => max(0, $topics->count() - 3),
            'trend' => $week['days_active'] - $this->lastWeekDays($child),
        ];
    }

    private function lastWeekDays(User $child): int
    {
        $start = Carbon::today()->startOfWeek()->subWeek();
        $end = $start->copy()->addWeek();

        return PracticeAttempt::where('student_id', $child->id)->where('created_at', '>=', $start)->where('created_at', '<', $end)->pluck('created_at')
            ->map(fn ($d): string => Carbon::parse($d)->toDateString())
            ->merge(StudentGuidedTime::where('student_id', $child->id)->where('day', '>=', $start->toDateString())->where('day', '<', $end->toDateString())->where('active_seconds', '>', 0)->pluck('day')
                ->map(fn ($d): string => Carbon::parse($d)->toDateString()))
            ->unique()->count();
    }

    /**
     * Road to SEA: topics mastered of all, where the plan expects by now, the plan, the countdown.
     *
     * @param  array<string, mixed>  $report
     * @return array{mastered: int, total: int, at: int, expected: ?int, plan: string, days: ?int}|null
     */
    private function road(User $child, array $report): ?array
    {
        $total = (int) $report['mastery']['total'];

        if ($total === 0 || ! ($report['analysis']['has_journey'] ?? false)) {
            return null;
        }

        $expected = (int) collect($report['analysis']['subject_analysis'] ?? [])->sum(fn (array $s): int => (int) ($s['expected'] ?? 0));

        return [
            'mastered' => (int) $report['mastery']['mastered'],
            'total' => $total,
            'at' => (int) round($report['mastery']['mastered'] / $total * 100),
            'expected' => $expected > 0 ? (int) round(min($expected, $total) / $total * 100) : null,
            'plan' => $this->planLabel($child),
            'days' => $report['exam']['passed'] ? null : $report['exam']['days'],
        ];
    }

    /**
     * Coming up: the next class, the next homework due, the latest writing mark — one row each, the
     * writing row first for a family whose goal is reading & writing.
     *
     * @param  array<string, mixed>  $report
     * @return array<int, array{icon: string, label: string, value: string, url: ?string, live?: bool}>
     */
    private function comingUp(User $child, array $report, ChildIntake $intake): array
    {
        $rows = [];
        $timetable = app(ClassTimetable::class);

        if (($group = $timetable->groupFor($child)) !== null) {
            $today = $timetable->sessionOn($group);
            $live = $today !== null && $timetable->isJoinable($group) && now()->lessThan($today->ends_at);
            $rows[] = [
                'icon' => 'class', 'label' => 'Class',
                'value' => $live ? 'On now' : $timetable->localDayAndTime($timetable->nextOccurrence($group)['starts_at']),
                'url' => route('guardian.class'), 'live' => $live,
            ];

            // Audit r2 N6: a missed class, never one that ended before the child's account existed.
            $last = ClassSession::where('class_group', $group)->where('ends_at', '<', now())->where('ends_at', '>', $child->created_at)->latest('ends_at')->first();
            if (! $live && $last && ! ClassAttendance::where('class_session_id', $last->id)->where('student_id', $child->id)->exists()) {
                $rows[] = ['icon' => 'class', 'label' => 'Missed', 'value' => $last->starts_at->setTimezone($timetable->timezone())->format('l')."'s class", 'url' => route('guardian.class')];
            }
        }

        $due = HomeworkSubmission::where('student_id', $child->id)->whereNull('submitted_at')->with('assignment')->get()
            ->filter(fn (HomeworkSubmission $s): bool => $s->status() === HomeworkSubmission::STATUS_NOT_HANDED_IN)
            ->sortBy(fn (HomeworkSubmission $s) => $s->assignment->due_on)->first();
        if ($due !== null) {
            $rows[] = ['icon' => 'paper', 'label' => 'Homework', 'value' => 'Due '.$due->assignment->due_on->format('D j M'), 'url' => route('guardian.homework', ['student' => $child->id])];
        }

        if ($report['writing']) {
            $writing = ['icon' => 'pen', 'label' => 'Writing', 'value' => $report['writing']['average'].' / 10 avg', 'url' => route('guardian.progress').'#writing'];
            if ($intake->promotesWriting($child)) {
                array_unshift($rows, $writing);
            } else {
                $rows[] = $writing;
            }
        }

        return $rows;
    }
}

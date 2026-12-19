<?php

namespace App\Livewire;

use App\Models\ClassAttendance;
use App\Models\ClassSession;
use App\Models\HomeworkSubmission;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Diagnostic\DiagnosticReconciliation;
use App\Services\Diagnostic\ReconciliationResolver;
use App\Services\ExamAgentService;
use App\Services\Guardian\ChildContext;
use App\Services\Guardian\ChildProgressReport;
use App\Services\Pacing\PauseService;
use App\Services\Practice\HonestProgress;
use Illuminate\Support\Facades\Cache;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Attributes\Url;
use Livewire\Component;

/**
 * PH-01 — the parent's Home. One question, answered in five seconds: how is my child doing, and what
 * should I do? A hero sentence and one action lead; this week's effort, the next topic, the class and
 * writing follow as single lines. Every figure comes from ChildProgressReport, so Home and Progress
 * always agree. Heavier detail lives on Progress; controls live in Settings.
 */
class GuardianDashboard extends Component
{
    /**
     * A deep link may name the child (?studentId=); it becomes the remembered choice. After mount it
     * is the child on screen, locked so the client can't change it (audit r2 N2): every action acts on
     * this child, even if another tab has since switched the session's chosen child.
     */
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

    public function mount(ChildContext $context): void
    {
        $redirect = match ($this->section) {
            'pace', 'estimator' => route('guardian.progress'),
            'rewards' => route('guardian.account'),
            default => null,
        };

        if ($redirect !== null) {
            $this->redirect($redirect);

            return;
        }

        if ($this->studentId !== null) {
            $context->choose(auth()->user(), $this->studentId);
        }

        $this->studentId = $context->current(auth()->user())?->id;
    }

    #[Layout('layouts.guardian')]
    public function render(ChildContext $context, ChildProgressReport $reports)
    {
        $guardian = auth()->user();
        $students = $context->children($guardian);
        // The child this page was opened for stays on screen; only a removed child falls back.
        $child = $this->child() ?? $context->current($guardian);
        $this->studentId = $child?->id;
        $report = $child ? $reports->for($child) : null;

        $reconciliation = app(DiagnosticReconciliation::class);
        $reconciliationPending = $child !== null && $reconciliation->isPending($child);

        return view('livewire.guardian-dashboard', [
            'students' => $students,
            'child' => $child,
            'report' => $report,
            'classLine' => $child ? $this->classLine($child, $report) : null,
            'reconciliationPending' => $reconciliationPending,
            'clearedStrands' => $reconciliationPending ? $reconciliation->clearedStrands($child) : [],
            'examTrend' => $child ? app(HonestProgress::class)->forStudent($child) : null,   // HM-01/02
        ]);
    }

    /**
     * The weekly AI note — only once the child has done enough for it to say something true
     * (PH-04). Cached per child per teaching week; degrades to the LLM fallback string.
     */
    public function loadAiSummary(ExamAgentService $examAgent, ChildProgressReport $reports): void
    {
        $this->aiSummaryLoaded = true;
        $child = $this->child();

        if ($child === null || ! $reports->for($child)['has_evidence']) {
            $this->aiSummary = null;

            return;
        }

        $analysis = $examAgent->analyse($child) + ['child_name' => $reports->firstName($child)];
        $week = (int) ($analysis['current_week'] ?? 0);

        $this->aiSummary = Cache::remember(
            "guardian-ai-summary:v2:{$child->id}:{$week}",
            now()->addWeek(),
            fn (): string => $examAgent->generateSummary($analysis, 'guardian'),
        );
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

    /** Accept the placement check's result over the stated weak areas — for the child on screen [RR-04, PH-02]. */
    public function proceedWithDiagnostic(ReconciliationResolver $resolver): void
    {
        if ($child = $this->child()) {
            $resolver->proceedWithDiagnostic($child);
            $this->flash = 'Done — '.app(ChildProgressReport::class)->firstName($child)."'s plan now follows the placement check.";
        }
    }

    /** Keep the weak areas the parent named — for the child on screen [RR-04/05, PH-02]. */
    public function keepWeakAreas(ReconciliationResolver $resolver): void
    {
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

    /**
     * The live class in one row: "Class is on now" while a session is open (audit r2 N7), else the
     * next class; a missed class, but never one that ended before the child's account existed (N6);
     * homework not handed in.
     *
     * @param  array<string, mixed>  $report
     * @return array{live: bool, line: string}|null
     */
    private function classLine(User $child, array $report): ?array
    {
        $timetable = app(ClassTimetable::class);
        $group = $timetable->groupFor($child);

        if ($group === null) {
            return null;
        }

        $name = $report['first_name'];
        $live = false;
        $today = $timetable->sessionOn($group);

        if ($today !== null && $timetable->isJoinable($group) && now()->lessThan($today->ends_at)) {
            $live = true;
            $joined = ClassAttendance::where('class_session_id', $today->id)->where('student_id', $child->id)->first();
            $parts = [$joined
                ? "Class is on now · {$name} joined at ".$joined->joined_at->setTimezone($timetable->timezone())->format('g:i a')
                : "Class is on now · {$name} hasn't joined yet"];
        } else {
            $parts = ['Next class '.$timetable->localDayAndTime($timetable->nextOccurrence($group)['starts_at'])];
        }

        $last = ClassSession::where('class_group', $group)->where('ends_at', '<', now())
            ->where('ends_at', '>', $child->created_at)->latest('ends_at')->first();
        if (! $live && $last && ! ClassAttendance::where('class_session_id', $last->id)->where('student_id', $child->id)->exists()) {
            $parts[] = "didn't join ".$last->starts_at->setTimezone($timetable->timezone())->format('l')."'s class";
        }

        $missing = HomeworkSubmission::where('student_id', $child->id)->with('assignment')->get()
            ->filter(fn (HomeworkSubmission $s): bool => $s->status() === HomeworkSubmission::STATUS_MISSING)->count();
        if ($missing > 0) {
            $parts[] = $missing.' homework '.($missing === 1 ? 'piece' : 'pieces').' not handed in';
        }

        return ['live' => $live, 'line' => implode(' · ', $parts)];
    }
}

<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Pages\Concerns\HasIconHeading;
use App\Models\ExamDrill;
use App\Models\ExamDrillAttempt;
use App\Models\HomeworkSubmission;
use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\TeacherNote;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\ExamDrills;
use App\Services\Pacing\PaceCalculator;
use App\Services\Pacing\PlanOverview;
use App\Services\Pacing\SprintPlanner;
use App\Support\PacingConfig;
use BackedEnum;
use Carbon\CarbonImmutable;
use DomainException;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Collection;
use Livewire\Attributes\Computed;
use Livewire\Attributes\Url;
use UnitEnum;

/**
 * ED-03/04 — the class gradebook: every child's exam-drill scores and homework marks in one
 * table, and for the latest drill the questions most children got wrong, to review next class.
 * CP-08 — the teacher's weekly note on each child, shown to the parent.
 * CV-01..03 — each child's Voyage and study plan, with sprint and daily-minute controls.
 */
class Gradebook extends Page
{
    use HasIconHeading;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedAcademicCap;

    protected static ?string $navigationLabel = 'Gradebook';

    protected static ?string $title = 'Gradebook';

    protected ?string $subheading = 'Drill scores, homework marks and each child\'s plan.';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Teaching;

    protected static ?int $navigationSort = 3;

    protected string $view = 'filament.pages.gradebook';

    /** TD-05: a class card on Today opens the Gradebook on that class (?group=…). */
    #[Url]
    public string $group = 'foundation';

    /** @var array<int, string> CP-08: this week's note per child, keyed by student id */
    public array $notes = [];

    public function mount(): void
    {
        if (! app(ClassTimetable::class)->exists($this->group)) {
            $this->group = 'foundation';
        }

        $this->loadNotes();
    }

    public function updatedGroup(): void
    {
        $this->loadNotes();
    }

    /** @return Collection<int, User> the class's children, for the weekly notes */
    public function noteStudents(): Collection
    {
        return app(ClassTimetable::class)->activeStudentsIn($this->group)->orderBy('name')->get();
    }

    /** CP-08: save one child's note for this week; it shows on top of the parent's class view. */
    public function saveNote(int $studentId): void
    {
        if (! $this->noteStudents()->contains('id', $studentId)) {
            return;
        }

        $body = trim($this->notes[$studentId] ?? '');
        $week = $this->weekStart();

        if ($body === '') {
            TeacherNote::where('student_id', $studentId)->where('week_start', $week)->delete();
        } else {
            TeacherNote::updateOrCreate(
                ['student_id' => $studentId, 'week_start' => $week],
                ['body' => $body, 'author_id' => auth()->id()],
            );
        }

        Notification::make()->title('Note saved')->success()->send();
    }

    public function weekStart(): string
    {
        return CarbonImmutable::now(app(ClassTimetable::class)->timezone())->startOfWeek()->toDateString();
    }

    private function loadNotes(): void
    {
        $this->notes = TeacherNote::whereIn('student_id', $this->noteStudents()->pluck('id'))
            ->where('week_start', $this->weekStart())
            ->pluck('body', 'student_id')
            ->all();
    }

    /**
     * CV-01 — each child's Voyage and study plan, for the teacher: where her boat is (island and
     * conquered levels), her plan, her pace status and planned daily minutes. Read via PlanOverview.
     *
     * @return Collection<int, array<string, mixed>>
     */
    #[Computed]
    public function planRows(): Collection
    {
        $overview = app(PlanOverview::class);
        $sprints = app(SprintPlanner::class);
        $pace = app(PaceCalculator::class);
        $sprintsOn = app(PacingConfig::class)->bool('sprints_enabled', false);

        return $this->noteStudents()->load('studentJourney')->map(fn (User $student): array => [
            'id' => $student->id,
            'name' => $student->name,
            'voyage' => $overview->voyage($student),
            'journey' => $student->studentJourney,
            'mode' => PlanOverview::modeLabel($student->studentJourney),
            'status' => PlanOverview::paceStatus($student->studentJourney),
            'minutes' => $student->studentJourney ? $pace->dailyMinutes($student->studentJourney) : null,
            'sprint_options' => $student->studentJourney && $sprintsOn
                ? collect([StudentJourney::PLAN_SPRINT_3M, StudentJourney::PLAN_SPRINT_1M])
                    ->mapWithKeys(fn (string $mode): array => [$mode => $sprints->eligibility($student, $mode)])->all()
                : [],
        ]);
    }

    /** CV-02: put a child in this class on (or off) a sprint — the same SprintPlanner the parent uses. */
    public function setPlan(int $studentId, string $mode): void
    {
        $student = $this->noteStudents()->firstWhere('id', $studentId);

        if ($student === null || $student->studentJourney === null || ! in_array($mode, StudentJourney::PLAN_MODES, true)) {
            return;
        }

        try {
            app(SprintPlanner::class)->choose($student, $mode, auth()->user());
        } catch (DomainException $e) {
            Notification::make()->title('Plan not changed')->body($e->getMessage())->danger()->send();

            return;
        }

        unset($this->planRows);
        Notification::make()->title("{$student->name}: ".PlanOverview::MODE_LABELS[$mode])->success()->send();
    }

    /** CV-03: nudge a child's planned daily minutes up or down (15 minutes … the guided-time cap). */
    public function adjustMinutes(int $studentId, int $delta): void
    {
        $student = $this->noteStudents()->firstWhere('id', $studentId);
        $journey = $student?->studentJourney;

        if ($journey === null || ! in_array($delta, [-15, 15], true)) {
            return;
        }

        $pace = app(PaceCalculator::class);
        $saved = $pace->setDailyMinutes($student, $pace->dailyMinutes($journey) + $delta, auth()->user());
        $pace->refresh($student);

        unset($this->planRows);
        Notification::make()->title("{$student->name}: about {$saved->daily_minutes} minutes a day")->success()->send();
    }

    /** @return array<string, string> */
    public function classOptions(): array
    {
        $timetable = app(ClassTimetable::class);

        return collect($timetable->groups())->mapWithKeys(fn (string $group): array => [$group => $timetable->name($group)])->all();
    }

    /** @return Collection<int, ExamDrill> */
    public function drills(): Collection
    {
        return ExamDrill::where('class_group', $this->group)->orderBy('held_on')->get();
    }

    /**
     * @return Collection<int, array{id: int, name: string, drills: array<int, ?string>, homework: list<string>}>
     */
    public function rows(): Collection
    {
        $drills = $this->drills();
        $students = $this->noteStudents();
        $attempts = ExamDrillAttempt::whereIn('exam_drill_id', $drills->pluck('id'))->whereNotNull('finished_at')->get()->groupBy('student_id');
        $marks = HomeworkSubmission::with('assignment')->whereIn('student_id', $students->pluck('id'))->whereNotNull('marked_at')->get()->groupBy('student_id');

        return $students->map(fn ($student) => [
            'id' => $student->id,
            'name' => $student->name,
            'drills' => $drills->mapWithKeys(function (ExamDrill $drill) use ($attempts, $student): array {
                $attempt = ($attempts[$student->id] ?? collect())->firstWhere('exam_drill_id', $drill->id);

                return [$drill->id => $attempt ? "{$attempt->score}/{$attempt->total}" : null];
            })->all(),
            'homework' => ($marks[$student->id] ?? collect())->map(fn (HomeworkSubmission $s) => "{$s->assignment->title}: {$s->mark}")->values()->all(),
        ]);
    }

    /** @return Collection<int, array{question: PracticeQuestion, wrong: int, sat: int}> */
    public function mostMissed(): Collection
    {
        $latest = $this->drills()->last();

        return $latest ? app(ExamDrills::class)->mostMissed($latest) : collect();
    }
}

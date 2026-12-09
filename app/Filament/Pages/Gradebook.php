<?php

namespace App\Filament\Pages;

use App\Models\ExamDrill;
use App\Models\ExamDrillAttempt;
use App\Models\HomeworkSubmission;
use App\Models\PracticeQuestion;
use App\Models\TeacherNote;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\ExamDrills;
use BackedEnum;
use Carbon\CarbonImmutable;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Collection;
use UnitEnum;

/**
 * ED-03/04 — the class gradebook: every child's exam-drill scores and homework marks in one
 * table, and for the latest drill the questions most children got wrong, to review next class.
 * CP-08 — the teacher's weekly note on each child, shown to the parent.
 */
class Gradebook extends Page
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedAcademicCap;

    protected static ?string $navigationLabel = 'Gradebook';

    protected static ?string $title = 'Gradebook';

    protected static string|UnitEnum|null $navigationGroup = 'Classes';

    protected static ?int $navigationSort = 4;

    protected string $view = 'filament.pages.gradebook';

    public string $group = 'foundation';

    /** @var array<int, string> CP-08: this week's note per child, keyed by student id */
    public array $notes = [];

    public function mount(): void
    {
        $this->loadNotes();
    }

    public function updatedGroup(): void
    {
        $this->loadNotes();
    }

    /** @return Collection<int, User> the class's children, for the weekly notes */
    public function noteStudents(): Collection
    {
        return app(ClassTimetable::class)->studentsIn($this->group)->orderBy('name')->get();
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
     * @return Collection<int, array{name: string, drills: array<int, ?string>, homework: list<string>}>
     */
    public function rows(): Collection
    {
        $drills = $this->drills();
        $students = app(ClassTimetable::class)->studentsIn($this->group)->orderBy('name')->get();
        $attempts = ExamDrillAttempt::whereIn('exam_drill_id', $drills->pluck('id'))->whereNotNull('finished_at')->get()->groupBy('student_id');
        $marks = HomeworkSubmission::with('assignment')->whereIn('student_id', $students->pluck('id'))->whereNotNull('marked_at')->get()->groupBy('student_id');

        return $students->map(fn ($student) => [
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

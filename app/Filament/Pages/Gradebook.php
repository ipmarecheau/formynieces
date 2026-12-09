<?php

namespace App\Filament\Pages;

use App\Models\ExamDrill;
use App\Models\ExamDrillAttempt;
use App\Models\HomeworkSubmission;
use App\Models\PracticeQuestion;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\ExamDrills;
use BackedEnum;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Collection;
use UnitEnum;

/**
 * ED-03/04 — the class gradebook: every child's exam-drill scores and homework marks in one
 * table, and for the latest drill the questions most children got wrong, to review next class.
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

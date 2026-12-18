<?php

namespace App\Livewire;

use App\Models\ClassAttendance;
use App\Models\ClassSession;
use App\Models\HomeworkSubmission;
use App\Models\LiveAnswer;
use App\Models\TeacherNote;
use App\Models\User;
use App\Services\Classes\ClassPlan;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\ExamDrills;
use App\Services\Classes\TopicProgress;
use App\Services\Guardian\ChildProgressReport;
use Carbon\CarbonImmutable;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * CL-01/03/04/10/11 + HW-03/06/08 — the child's live class in the parent app: which class,
 * the days and times, whether they are in tonight's class, the last class (attended or
 * what was missed), this week's class quiz results, homework with honest status and marks,
 * and the family's switch for class reminders.
 */
class GuardianClassCard extends Component
{
    #[Locked]
    public int $studentId;

    public function toggleReminders(): void
    {
        $guardian = auth()->user();
        $guardian->update(['class_push_opt_out' => ! $guardian->class_push_opt_out]);
    }

    /** XP-13: keep this child off (or put them back on) the weekly boards. */
    public function toggleLeaderboard(): void
    {
        $student = $this->child();
        $student->update(['leaderboard_opt_out' => ! $student->leaderboard_opt_out]);
    }

    /** CW-04: switch crew chat off (or on) for this child. */
    public function toggleCrewChat(): void
    {
        $student = $this->child();
        $student->update(['crew_chat_opt_out' => ! $student->crew_chat_opt_out]);
    }

    private function child(): User
    {
        return User::where('id', $this->studentId)->where('parent_id', auth()->id())->firstOrFail();
    }

    public function render(ClassTimetable $timetable)
    {
        $student = User::where('id', $this->studentId)->where('parent_id', auth()->id())->firstOrFail();
        $group = $timetable->groupFor($student);
        $data = [
            'student' => $student,
            'first' => app(ChildProgressReport::class)->firstName($student), // audit r2 N15: first names throughout
            'group' => $group,
            'remindersOn' => ! auth()->user()->class_push_opt_out,
        ];

        if ($group === null) {
            return view('livewire.guardian-class-card', $data);
        }

        $config = $timetable->group($group);
        $today = $timetable->sessionOn($group);
        // Audit r2 N6: never report a class that ended before the child's account existed.
        $last = ClassSession::where('class_group', $group)->where('ends_at', '<', now())
            ->where('ends_at', '>', $student->created_at)->latest('ends_at')->first();
        $weekStart = CarbonImmutable::now($timetable->timezone())->startOfWeek()->setTimezone(config('app.timezone'));
        $weekAnswers = LiveAnswer::where('student_id', $student->id)->where('created_at', '>=', $weekStart)->get();

        return view('livewire.guardian-class-card', $data + [
            'name' => $timetable->name($group),
            'days' => $timetable->days(),
            'times' => $this->time($config['start']).'–'.$this->time($config['end']),
            'next' => $timetable->localDayAndTime($timetable->nextOccurrence($group)['starts_at']),
            'tonight' => $today && $timetable->isJoinable($group) ? ClassAttendance::where('class_session_id', $today->id)->where('student_id', $student->id)->first() : false,
            'last' => $last,
            // CL-16: what the last class clarified, from the class plan.
            'lastTopics' => $last ? app(ClassPlan::class)->topicsOn($last->class_group, $last->starts_at)->map(fn ($t) => $t->module->topic)->all() : [],
            // CP-07: one line per plan topic — introduced, clarified, tested, mastered, homework.
            'topicLines' => app(TopicProgress::class)->for($student),
            // CP-08: the teacher's note for this week (or last week's, until a new one is written).
            'teacherNote' => TeacherNote::where('student_id', $student->id)
                ->where('week_start', '>=', CarbonImmutable::now($timetable->timezone())->startOfWeek()->subWeek()->toDateString())
                ->latest('week_start')->first(),
            // ED-04: this child's grades (drills + homework marks).
            'grades' => app(ExamDrills::class)->gradesFor($student)->take(6),
            'lastAttended' => $last ? ClassAttendance::where('class_session_id', $last->id)->where('student_id', $student->id)->exists() : null,
            'weekQuiz' => ['right' => $weekAnswers->where('is_correct', true)->count(), 'total' => $weekAnswers->count()],
            'homework' => HomeworkSubmission::where('student_id', $student->id)->with('assignment')->latest('id')->limit(5)->get(),
            'tz' => $timetable->timezone(),
        ]);
    }

    private function time(string $hhmm): string
    {
        return CarbonImmutable::createFromFormat('H:i', $hhmm)->format('g:i a');
    }
}

<?php

namespace App\Livewire;

use App\Models\ClassAttendance;
use App\Models\ClassMessage;
use App\Models\HomeworkSubmission;
use App\Models\LiveQuestion;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use App\Services\Classes\LiveQuiz;
use Livewire\Component;

/**
 * CL-02/06/07/08/09 — the live class, as the child feels it in the app. On her home it shows
 * when the next class is, and from 10 minutes before the start a big "Join class" button.
 * While class runs it listens (every few seconds): a live question appears to answer, a
 * private nudge from the teacher pops up, and practice the teacher sends opens straight away.
 * She only ever sees her own result and the class percentage — never anyone else's.
 */
class ClassBar extends Component
{
    /** "home" = the full card on her Voyage; "inline" = only live moments, above practice. */
    public string $placement = 'home';

    public function answer(int $questionId, int $chosenIndex, LiveQuiz $quiz): void
    {
        $student = auth()->user();
        $question = LiveQuestion::find($questionId);

        if ($question && $this->inSessionOf($question)) {
            $quiz->answer($question, $student, $chosenIndex);
        }
    }

    /**
     * CL-06: called by the poll while class is open — practice the teacher just sent opens
     * straight away (the push covers a child whose app is in the background).
     */
    public function listen(LiveClassroom $classroom): void
    {
        $message = $classroom->unseenMessageFor(auth()->user());

        if ($message?->kind === ClassMessage::KIND_PRACTICE && $message->syllabus_module_id) {
            $message->update(['seen_at' => now()]);
            $this->redirectRoute('practice.enter', ['module' => $message->syllabus_module_id]);
        }
    }

    /** Open the practice the teacher sent (the card's button, for the first page load). */
    public function openPractice(int $messageId): void
    {
        $message = ClassMessage::where('id', $messageId)->where('student_id', auth()->id())->first();

        if ($message?->syllabus_module_id) {
            $message->update(['seen_at' => now()]);
            $this->redirectRoute('practice.enter', ['module' => $message->syllabus_module_id]);
        }
    }

    public function dismiss(int $messageId): void
    {
        ClassMessage::where('id', $messageId)->where('student_id', auth()->id())->update(['seen_at' => now()]);
    }

    public function render(ClassTimetable $timetable, LiveClassroom $classroom, LiveQuiz $quiz)
    {
        $student = auth()->user();
        $group = $student?->role === 'student' ? $timetable->groupFor($student) : null;
        $state = ['group' => $group, 'joinable' => false, 'next' => null, 'question' => null, 'answered' => null, 'result' => null, 'nudge' => null, 'practice' => null, 'joined' => false];

        if ($group !== null) {
            $state['next'] = $timetable->localDayAndTime($timetable->nextOccurrence($group)['starts_at']);
            $session = $timetable->joinableSession($group);
            $state['joinable'] = $session !== null;

            if ($session !== null) {
                $state['joined'] = ClassAttendance::where('class_session_id', $session->id)->where('student_id', $student->id)->exists();
                $message = $classroom->unseenMessageFor($student);

                $state['nudge'] = $message?->kind === ClassMessage::KIND_NUDGE ? $message : null;
                $state['practice'] = $message?->kind === ClassMessage::KIND_PRACTICE ? $message : null;

                $question = $state['joined'] ? $quiz->currentFor($session) : null;
                if ($question) {
                    $state['question'] = $question;
                    $state['answered'] = $question->answers()->where('student_id', $student->id)->first();
                    $state['result'] = $question->status === LiveQuestion::STATUS_REVEALED ? $quiz->resultFor($question, $student) : null;
                }
            }
        }

        // HW-02: homework still to hand in, so her home always shows the way to it.
        $state['homeworkToDo'] = $student?->role === 'student'
            ? HomeworkSubmission::where('student_id', $student->id)->whereNull('submitted_at')->count()
            : 0;

        return view('livewire.class-bar', $state + ['name' => $group ? $timetable->name($group) : null]);
    }

    private function inSessionOf(LiveQuestion $question): bool
    {
        $student = auth()->user();
        $session = $question->classSession;

        return $session !== null
            && app(ClassTimetable::class)->groupFor($student) === $session->class_group
            && ClassAttendance::where('class_session_id', $session->id)->where('student_id', $student->id)->exists();
    }
}

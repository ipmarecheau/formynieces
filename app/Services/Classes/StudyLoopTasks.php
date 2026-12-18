<?php

namespace App\Services\Classes;

use App\Models\ClassAttendance;
use App\Models\ClassPlanTopic;
use App\Models\HomeworkSubmission;
use App\Models\ModuleStageCompletion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Homework\HomeworkService;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

/**
 * CP-03..06 — the class side of Captain's Orders, so the orders are the child's one to-do list:
 * introduce the next class's topics, the class itself on a class day, drill what class has
 * clarified, any exam drill running now, and homework due soon. Child-layer only: topic names
 * and done flags, never a pace number or a grade.
 */
class StudyLoopTasks
{
    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly ClassPlan $plan,
        private readonly ExamDrills $drills,
        private readonly HomeworkService $homework,
    ) {}

    /**
     * Class-plan rows name the lesson the way the orders do (CO-26): a short label, the child title
     * as the detail and a subject chip — never the syllabus topic.
     *
     * @return list<array{kind: string, label: string, done: bool, url: ?string, note: ?string, detail?: string, subject?: string, locked?: bool, hint?: string, starts?: string}>
     */
    public function for(User $student, ?CarbonInterface $now = null): array
    {
        $now = CarbonImmutable::instance($now ?? now());
        $group = $this->timetable->groupFor($student);

        if ($group === null) {
            return [];
        }

        $tasks = [];
        $local = $now->setTimezone($this->timetable->timezone());
        $today = $this->timetable->occurrenceOn($group, $local);
        $mastered = StudentProgress::where('student_id', $student->id)->where('status', 'mastered')->pluck('module_id');

        // CP-04: today is a class day and the class has not ended yet. The row always shows a Join
        // button (Isaac, 2026-12-17): greyed out until the window opens (15 minutes before) AND the
        // class link is set, then live. It ticks once she has joined, and it counts in the ring.
        if ($today !== null && $now->lessThan($today['ends_at'])) {
            $topics = $this->plan->topicsOn($group, $local)->map(fn (ClassPlanTopic $t) => $t->module->childTitle())->implode(', ');
            $session = $this->timetable->joinableSession($group, $now);
            $canJoin = $session !== null && $this->timetable->meetingUrl($group) !== null;
            $joined = $session !== null && ClassAttendance::where('class_session_id', $session->id)
                ->where('student_id', $student->id)->exists();
            $opensAt = $today['starts_at']->subMinutes($this->timetable->joinOpensMinutesBefore());
            $startsAt = $this->timetable->localTime($today['starts_at']);

            $tasks[] = [
                'kind' => 'class',
                'label' => 'Class today'.($topics !== '' ? " — {$topics}" : ''),
                'done' => $joined,
                'url' => $canJoin ? route('class.join') : null,
                'note' => 'Join class',
                'locked' => ! $canJoin,
                'starts' => $startsAt,
                'hint' => "Starts {$startsAt} · ".match (true) {
                    $canJoin => 'Join now',
                    $session !== null => 'Opening soon',
                    default => 'Join opens at '.$this->timetable->localTime($opensAt),
                },
            ];
        }

        // ED-02: an exam drill is open right now.
        if ($drill = $this->drills->openFor($student, $now)) {
            $tasks[] = [
                'kind' => 'drill_exam',
                'label' => 'Exam drill — in class now',
                'done' => $this->drills->hasFinished($drill, $student),
                'url' => route('student.exam-drill', $drill),
                'note' => 'Start',
            ];
        }

        // CP-03: introduce the next class's topics before class.
        $lessonsDone = ModuleStageCompletion::where('student_id', $student->id)
            ->where('stage', ModuleStageCompletion::STAGE_LESSON)->pluck('module_id');
        foreach ($this->plan->upcomingFor($student, $now) as $topic) {
            $tasks[] = [
                'kind' => 'introduce',
                'label' => 'Before class',
                'detail' => $topic->module->childTitle(),
                'subject' => SyllabusModule::childSubject((string) $topic->module->subject),
                'done' => $lessonsDone->contains($topic->syllabus_module_id) || $mastered->contains($topic->syllabus_module_id),
                'url' => route('practice.enter', $topic->syllabus_module_id),
                'note' => 'Start',
            ];
        }

        // CP-05: test and drill what class has clarified.
        foreach ($this->plan->toDrillFor($student, $now) as $topic) {
            $tasks[] = [
                'kind' => 'drill',
                'label' => 'Drill',
                'detail' => $topic->module->childTitle(),
                'subject' => SyllabusModule::childSubject((string) $topic->module->subject),
                'done' => false,
                'url' => route('practice.enter', $topic->syllabus_module_id),
                'note' => 'Start',
            ];
        }

        // CP-06: homework due in the next two days, not yet handed in. HW-11: app homework is a
        // drill on its topic and marks itself once enough questions are answered.
        $this->homework->settleAppHomework($student);
        HomeworkSubmission::with('assignment.module')
            ->where('student_id', $student->id)
            ->whereNull('submitted_at')
            ->whereHas('assignment', fn ($q) => $q->whereBetween('due_on', [$local->toDateString(), $local->addDays(2)->toDateString()]))
            ->get()
            ->each(function (HomeworkSubmission $submission) use (&$tasks): void {
                $assignment = $submission->assignment;
                $tasks[] = [
                    'kind' => 'homework',
                    'label' => "Homework: {$assignment->title} — due {$assignment->due_on->englishDayOfWeek}",
                    'done' => false,
                    'url' => $assignment->isApp() ? route('practice.enter', $assignment->syllabus_module_id) : route('student.homework'),
                    'note' => $assignment->isApp() ? 'Start' : 'Hand in',
                ];
            });

        return $tasks;
    }
}

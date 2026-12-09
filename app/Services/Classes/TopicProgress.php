<?php

namespace App\Services\Classes;

use App\Models\ClassAttendance;
use App\Models\ClassPlanTopic;
use App\Models\ClassSession;
use App\Models\HomeworkSubmission;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\StudentProgress;
use App\Models\User;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;

/**
 * CP-07 — one line per plan topic for the parent: introduced in the app, clarified in class (and
 * when), tested in the app after class, drilled to mastery, and the topic's homework mark.
 */
class TopicProgress
{
    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly ClassPlan $plan,
    ) {}

    /**
     * The class's recent topics up to its next class, newest first.
     *
     * @return Collection<int, array{topic: string, class_date: CarbonImmutable, introduced: bool, clarified: ?CarbonImmutable, tested: bool, mastered: bool, homework: ?string}>
     */
    public function for(User $student, ?CarbonInterface $now = null, int $limit = 8): Collection
    {
        $group = $this->timetable->groupFor($student);

        if (! $this->plan->hasPlan($group)) {
            return collect();
        }

        $now = CarbonImmutable::instance($now ?? now());
        $next = $this->timetable->nextOccurrence($group, $now)['starts_at'];
        $topics = $this->plan->topicsBetween($group, $next->subWeeks(4), $next)->sortByDesc(fn (ClassPlanTopic $t) => $t->class_date->toDateString())->take($limit)->values();
        $modules = $topics->pluck('syllabus_module_id');

        $introduced = ModuleStageCompletion::where('student_id', $student->id)->whereIn('module_id', $modules)
            ->where('stage', ModuleStageCompletion::STAGE_LESSON)->pluck('module_id');
        $mastered = StudentProgress::where('student_id', $student->id)->whereIn('module_id', $modules)
            ->where('status', 'mastered')->pluck('module_id');
        $attended = ClassAttendance::where('student_id', $student->id)->pluck('class_session_id');
        $sessions = ClassSession::where('class_group', $group)->whereIn('id', $attended)->get();
        $homework = HomeworkSubmission::with('assignment')->where('student_id', $student->id)->whereNotNull('marked_at')
            ->whereHas('assignment', fn ($q) => $q->whereIn('syllabus_module_id', $modules))->get()
            ->keyBy(fn (HomeworkSubmission $s) => $s->assignment->syllabus_module_id);

        return $topics->map(function (ClassPlanTopic $topic) use ($student, $introduced, $mastered, $sessions, $homework): array {
            $day = $topic->class_date->toDateString();
            $session = $sessions->first(fn (ClassSession $s) => $s->starts_at->setTimezone($this->timetable->timezone())->toDateString() === $day);
            $module = $topic->syllabus_module_id;

            return [
                'topic' => (string) $topic->module->topic,
                'class_date' => CarbonImmutable::parse($day, $this->timetable->timezone()),
                'introduced' => $introduced->contains($module) || $mastered->contains($module),
                'clarified' => $session ? CarbonImmutable::parse($day, $this->timetable->timezone()) : null,
                'tested' => PracticeAttempt::where('student_id', $student->id)->where('module_id', $module)
                    ->where('created_at', '>=', CarbonImmutable::parse($day, $this->timetable->timezone())->endOfDay())->exists(),
                'mastered' => $mastered->contains($module),
                'homework' => $homework->get($module)?->mark,
            ];
        });
    }
}

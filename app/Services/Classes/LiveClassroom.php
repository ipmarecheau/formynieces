<?php

namespace App\Services\Classes;

use App\Models\ClassAttendance;
use App\Models\ClassMessage;
use App\Models\ClassSession;
use App\Models\HomeworkAssignment;
use App\Models\LiveAnswer;
use App\Models\PracticeAttempt;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Push\Notifications\ClassNotifier;
use Carbon\CarbonImmutable;
use Illuminate\Support\Collection;

/**
 * What happens inside a running class (CL-04..07, CL-11): attendance, the teacher's
 * one-screen view of every child, suggested groups and the work sent to them, private
 * nudges, and the after-class summary each family receives.
 */
class LiveClassroom
{
    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly ClassNotifier $notifier,
    ) {}

    /** CL-04: the child tapped Join class — record it once, with the time. */
    public function join(User $student, ClassSession $session): ClassAttendance
    {
        return ClassAttendance::firstOrCreate(
            ['class_session_id' => $session->id, 'student_id' => $student->id],
            ['joined_at' => now()],
        );
    }

    /**
     * CL-05: one tile per child — joined?, what they are working on, how it is going, stuck?
     *
     * @return Collection<int, array{id: int, name: string, joined: bool, activity: ?string, correct: int, attempts: int, accuracy: ?int, stuck: bool, stuck_reason: ?string}>
     */
    public function tiles(ClassSession $session, bool $stuckFirst = false): Collection
    {
        $students = $this->timetable->activeStudentsIn($session->class_group)->orderBy('name')->get(['id', 'name']);
        $joined = $session->attendances()->pluck('joined_at', 'student_id');
        $sentWork = $session->messages()->where('kind', ClassMessage::KIND_PRACTICE)->pluck('student_id')->flip();
        $attempts = PracticeAttempt::query()
            ->whereIn('student_id', $students->pluck('id'))
            ->where('created_at', '>=', $session->starts_at->copy()->subMinutes(15))
            ->orderBy('id')
            ->get(['student_id', 'module_id', 'is_correct', 'created_at'])
            ->groupBy('student_id');
        $topics = SyllabusModule::whereIn('id', $attempts->flatten()->pluck('module_id')->unique())->pluck('topic', 'id');

        $missLimit = (int) config('classes.stuck_misses_in_a_row', 3);
        $idleLimit = (int) config('classes.stuck_idle_minutes', 3);

        $tiles = $students->map(function (User $student) use ($joined, $sentWork, $attempts, $topics, $missLimit, $idleLimit): array {
            $mine = $attempts->get($student->id, collect());
            $last = $mine->last();
            $correct = $mine->where('is_correct', true)->count();

            $missesInARow = 0;
            foreach ($mine->reverse() as $attempt) {
                if ($attempt->is_correct) {
                    break;
                }
                $missesInARow++;
            }

            // Idle only counts once the child has work in front of them (started, or sent some).
            $hasWork = $last !== null || $sentWork->has($student->id);
            $lastActive = $last?->created_at ?? $joined->get($student->id);
            $idle = $hasWork && $joined->has($student->id) && $lastActive !== null
                && now()->diffInMinutes($lastActive, true) >= $idleLimit;

            $stuckReason = match (true) {
                $missesInARow >= $missLimit => "{$missesInARow} misses in a row",
                $idle => "Idle {$idleLimit}+ min",
                default => null,
            };

            return [
                'id' => $student->id,
                'name' => $student->name,
                'joined' => $joined->has($student->id),
                'activity' => $last ? ($topics[$last->module_id] ?? null) : null,
                'correct' => $correct,
                'attempts' => $mine->count(),
                'accuracy' => $mine->isEmpty() ? null : (int) round($correct / $mine->count() * 100),
                'stuck' => $stuckReason !== null,
                'stuck_reason' => $stuckReason,
            ];
        });

        // TD-18: who is here comes before who is not; with "stuck first" on, stuck children lead.
        return $tiles->sortBy(fn (array $tile): string => ($stuckFirst && $tile['stuck'] ? '0' : '1').($tile['joined'] ? '0' : '1').$tile['name'])
            ->values();
    }

    /**
     * CL-06: split the class by each child's weakest topic (lowest-week module they are
     * working on, else the next one they haven't started), and their level on it.
     *
     * @return array<int, array{label: string, module_id: ?int, student_ids: array<int, int>}>
     */
    public function suggestGroups(ClassSession $session, int $maxGroups = 6): array
    {
        $studentIds = $this->timetable->activeStudentsIn($session->class_group)->pluck('id');
        $byModule = [];

        foreach ($studentIds as $studentId) {
            $moduleId = $this->weakestModuleId($studentId);
            $byModule[$moduleId ?? 0][] = $studentId;
        }

        uasort($byModule, fn (array $a, array $b): int => count($b) <=> count($a));
        $topics = SyllabusModule::whereIn('id', array_keys($byModule))->pluck('topic', 'id');

        $groups = [];
        $mixed = [];

        foreach ($byModule as $moduleId => $ids) {
            if ($moduleId === 0 || count($groups) >= $maxGroups - 1) {
                $mixed = array_merge($mixed, $ids);

                continue;
            }

            $groups[] = ['label' => (string) ($topics[$moduleId] ?? 'Practice'), 'module_id' => (int) $moduleId, 'student_ids' => array_values($ids)];
        }

        if ($mixed !== []) {
            $groups[] = ['label' => 'Mixed — each child\'s own weakest topic', 'module_id' => null, 'student_ids' => array_values($mixed)];
        }

        return $groups;
    }

    /** CL-06: move one child into another group before confirming. */
    public function moveStudent(array $groups, int $studentId, int $toGroup): array
    {
        foreach ($groups as $index => $group) {
            $groups[$index]['student_ids'] = array_values(array_diff($group['student_ids'], [$studentId]));
        }

        if (isset($groups[$toGroup])) {
            $groups[$toGroup]['student_ids'][] = $studentId;
        }

        return $groups;
    }

    /**
     * CL-06: send a group its practice set — a message each child's app opens straight away,
     * and a push for a child whose app is in the background. Returns how many were sent.
     */
    public function sendPractice(ClassSession $session, array $group): int
    {
        $sent = 0;

        foreach (User::whereIn('id', $group['student_ids'])->get() as $student) {
            $moduleId = $group['module_id'] ?? $this->weakestModuleId($student->id);

            if ($moduleId === null) {
                continue;
            }

            $module = SyllabusModule::find($moduleId);

            ClassMessage::create([
                'class_session_id' => $session->id,
                'student_id' => $student->id,
                'kind' => ClassMessage::KIND_PRACTICE,
                'syllabus_module_id' => $moduleId,
                'body' => $module?->topic,
            ]);

            $this->notifier->practiceSent($student, $moduleId, (string) $module?->topic);
            $sent++;
        }

        return $sent;
    }

    /** CL-07: a private nudge or hint to one child; only that child ever sees it. */
    public function nudge(ClassSession $session, User $student, string $body): ClassMessage
    {
        return ClassMessage::create([
            'class_session_id' => $session->id,
            'student_id' => $student->id,
            'kind' => ClassMessage::KIND_NUDGE,
            'body' => trim($body),
        ]);
    }

    /** The newest thing the teacher sent this child that they haven't seen yet. */
    public function unseenMessageFor(User $student): ?ClassMessage
    {
        return ClassMessage::where('student_id', $student->id)
            ->whereNull('seen_at')
            ->where('created_at', '>=', now()->subHours(3))
            ->latest('id')
            ->first();
    }

    /**
     * CL-11: the after-class push for each family — a summary for those who came, and
     * what was covered + what to catch up on for those who did not. Returns [attended, missed].
     *
     * @return array{0: int, 1: int}
     */
    public function sendSummaries(ClassSession $session): array
    {
        $attended = $session->attendances()->pluck('student_id')->flip();
        $homework = $this->homeworkSetFor($session);
        $questionIds = $session->liveQuestions()->pluck('id');
        $counts = [0, 0];

        foreach ($this->timetable->studentsIn($session->class_group)->get() as $student) {
            $first = explode(' ', trim($student->name))[0];

            if ($attended->has($student->id)) {
                $answers = LiveAnswer::whereIn('live_question_id', $questionIds)->where('student_id', $student->id)->get();
                $parts = ["{$first} attended tonight's class."];

                if ($answers->isNotEmpty()) {
                    $parts[] = "Class quiz: {$answers->where('is_correct', true)->count()} of {$answers->count()} right.";
                }

                $parts[] = $homework ? "Homework: {$homework}." : 'No homework tonight.';
                $this->notifier->summary($student, implode(' ', $parts));
                $counts[0]++;

                continue;
            }

            // CL-16: the class plan names what was clarified, and the child gets a link straight to it.
            $planTopics = app(ClassPlan::class)->topicsOn($session->class_group, CarbonImmutable::parse($session->class_date->toDateString(), $this->timetable->timezone()));
            $planNames = $planTopics->map(fn ($t) => $t->module->topic)->implode(', ');
            $covered = trim((string) $session->covered) !== '' ? trim((string) $session->covered) : ($planNames !== '' ? $planNames : 'the class topics');
            $catchUp = ClassMessage::where('class_session_id', $session->id)->where('kind', ClassMessage::KIND_PRACTICE)
                ->distinct()->pluck('body')->filter()->implode(', ');
            $parts = ["Tonight we covered {$covered}."];
            $parts[] = $catchUp !== '' ? "To catch up, practise {$catchUp} in the app." : 'To catch up, do today\'s practice in the app.';

            if ($homework) {
                $parts[] = "Homework: {$homework}.";
            }

            $this->notifier->missed($student, implode(' ', $parts));

            if ($first = $planTopics->first()) {
                $this->notifier->catchUp($student, $first->module->topic, route('practice.enter', $first->syllabus_module_id, false));
            }
            $counts[1]++;
        }

        return $counts;
    }

    /** "Fractions practice, due Wednesday" for homework set for this class on the session's day. */
    public function homeworkSetFor(ClassSession $session): ?string
    {
        $tz = $this->timetable->timezone();
        $dayStart = $session->starts_at->copy()->setTimezone($tz)->startOfDay()->setTimezone(config('app.timezone'));

        $assignment = HomeworkAssignment::where('class_group', $session->class_group)
            ->whereBetween('created_at', [$dayStart, $dayStart->copy()->addDay()])
            ->latest('id')
            ->first();

        return $assignment ? "{$assignment->title}, due {$assignment->due_on->englishDayOfWeek}" : null;
    }

    private function weakestModuleId(int $studentId): ?int
    {
        $working = StudentProgress::query()
            ->join('syllabus_modules', 'syllabus_modules.id', '=', 'student_progress.module_id')
            ->where('student_progress.student_id', $studentId)
            ->where('student_progress.status', 'needs_work')
            ->orderBy('syllabus_modules.pacing_week')
            ->orderBy('student_progress.current_rung')
            ->value('student_progress.module_id');

        if ($working !== null) {
            return (int) $working;
        }

        $done = StudentProgress::where('student_id', $studentId)
            ->whereIn('status', ['mastered', 'inferred_mastered'])
            ->pluck('module_id');

        $next = SyllabusModule::whereNotIn('id', $done)->orderBy('pacing_week')->orderBy('id')->value('id');

        return $next !== null ? (int) $next : null;
    }
}

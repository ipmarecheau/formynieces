<?php

namespace App\Services\Classes;

use App\Models\ClassPlanTopic;
use App\Models\ExamDrill;
use App\Models\ExamDrillAttempt;
use App\Models\HomeworkSubmission;
use App\Models\PracticeQuestion;
use App\Models\User;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;

/**
 * ED-01..04 — the fortnightly exam-style drill and the gradebook. A drill falls on every second
 * Friday class (counted from the class plan's first Friday; a Friday with no class has no drill),
 * is sat in the app during class time against the clock, and is marked by the app. Grades are
 * the drill scores and the teacher's homework marks.
 */
class ExamDrills
{
    public const QUESTIONS = 20;

    public function __construct(private readonly ClassTimetable $timetable) {}

    /** ED-01: is this local date a drill day for the class? */
    public function isDrillDay(string $group, CarbonInterface $date): bool
    {
        $local = CarbonImmutable::instance($date)->setTimezone($this->timetable->timezone())->startOfDay();
        $firstTopic = ClassPlanTopic::where('class_group', $group)->orderBy('class_date')->value('class_date');

        if ($firstTopic === null || ! $local->isFriday() || $this->timetable->occurrenceOn($group, $local) === null) {
            return false;
        }

        $firstFriday = CarbonImmutable::parse($firstTopic, $this->timetable->timezone())->startOfDay();
        $firstFriday = $firstFriday->isFriday() ? $firstFriday : $firstFriday->next(CarbonInterface::FRIDAY);
        $weeks = (int) round($firstFriday->diffInDays($local) / 7);

        return $local->greaterThanOrEqualTo($firstFriday) && $weeks % 2 === 0;
    }

    /** ED-01: the drill for a drill day, set on first use from the topics clarified up to that day. */
    public function drillOn(string $group, CarbonInterface $date): ?ExamDrill
    {
        if (! $this->isDrillDay($group, $date)) {
            return null;
        }

        $local = CarbonImmutable::instance($date)->setTimezone($this->timetable->timezone())->toDateString();

        return ExamDrill::firstOrCreate(
            ['class_group' => $group, 'held_on' => $local],
            ['question_ids' => $this->pickQuestions($group, $local), 'minutes' => (int) config('classes.exam_drill_minutes', 30)],
        );
    }

    /** ED-02: the drill this child can sit right now — their class's, on a drill day, while class runs. */
    public function openFor(User $student, ?CarbonInterface $now = null): ?ExamDrill
    {
        $now = CarbonImmutable::instance($now ?? now());
        $group = $this->timetable->groupFor($student);

        if ($group === null || $student->isPaused()) {
            return null;
        }

        $occurrence = $this->timetable->occurrenceOn($group, $now->setTimezone($this->timetable->timezone()));

        if ($occurrence === null || $now->lessThan($occurrence['starts_at']) || $now->greaterThanOrEqualTo($occurrence['ends_at'])) {
            return null;
        }

        return $this->drillOn($group, $now);
    }

    public function start(ExamDrill $drill, User $student): ExamDrillAttempt
    {
        return ExamDrillAttempt::firstOrCreate(
            ['exam_drill_id' => $drill->id, 'student_id' => $student->id],
            ['started_at' => now(), 'answers' => [], 'total' => count($drill->question_ids)],
        );
    }

    /** When this child's time runs out: their minutes, or the end of class, whichever is first. */
    public function deadline(ExamDrillAttempt $attempt): CarbonImmutable
    {
        $drill = $attempt->drill;
        $ends = $this->timetable->occurrenceOn($drill->class_group, CarbonImmutable::parse($drill->held_on->toDateString(), $this->timetable->timezone()));
        $byMinutes = CarbonImmutable::instance($attempt->started_at)->addMinutes($drill->minutes);

        return $ends && $ends['ends_at']->lessThan($byMinutes) ? $ends['ends_at'] : $byMinutes;
    }

    /** ED-02: one answer per question, and only while the clock runs. */
    public function answer(ExamDrillAttempt $attempt, int $questionId, int $chosenIndex): bool
    {
        $answers = $attempt->answers ?? [];

        if ($attempt->finished_at !== null || now()->greaterThanOrEqualTo($this->deadline($attempt))
            || ! in_array($questionId, $attempt->drill->question_ids, true) || array_key_exists((string) $questionId, $answers)) {
            return false;
        }

        $answers[(string) $questionId] = $chosenIndex;
        $attempt->update(['answers' => $answers]);

        return true;
    }

    /** ED-02: mark it (on finishing, or when time runs out). Idempotent. */
    public function finish(ExamDrillAttempt $attempt): ExamDrillAttempt
    {
        if ($attempt->finished_at !== null) {
            return $attempt;
        }

        $questions = PracticeQuestion::whereIn('id', $attempt->drill->question_ids)->get()->keyBy('id');
        $score = collect($attempt->answers ?? [])
            ->filter(fn ($chosen, $id) => isset($questions[(int) $id]) && (int) $questions[(int) $id]->correct_index === (int) $chosen)
            ->count();

        $attempt->update(['score' => $score, 'total' => count($attempt->drill->question_ids), 'finished_at' => now()]);

        return $attempt->fresh();
    }

    public function hasFinished(ExamDrill $drill, User $student): bool
    {
        return $drill->attempts()->where('student_id', $student->id)->whereNotNull('finished_at')->exists();
    }

    /**
     * ED-03: the questions most children got wrong (unanswered counts as wrong), worst first.
     *
     * @return Collection<int, array{question: PracticeQuestion, wrong: int, sat: int}>
     */
    public function mostMissed(ExamDrill $drill, int $limit = 5): Collection
    {
        $attempts = $drill->attempts()->whereNotNull('finished_at')->get();
        $questions = PracticeQuestion::whereIn('id', $drill->question_ids)->get();

        return $questions->map(function (PracticeQuestion $q) use ($attempts): array {
            $wrong = $attempts->filter(fn (ExamDrillAttempt $a) => (int) (($a->answers ?? [])[(string) $q->id] ?? -1) !== (int) $q->correct_index)->count();

            return ['question' => $q, 'wrong' => $wrong, 'sat' => $attempts->count()];
        })->filter(fn (array $row) => $row['wrong'] > 0)->sortByDesc('wrong')->take($limit)->values();
    }

    /**
     * ED-04: one child's grades — drill scores and homework marks, newest first.
     *
     * @return Collection<int, array{date: string, kind: string, title: string, grade: string, percent: ?int}>
     */
    public function gradesFor(User $student): Collection
    {
        $drills = ExamDrillAttempt::with('drill')->where('student_id', $student->id)->whereNotNull('finished_at')->get()
            ->map(fn (ExamDrillAttempt $a) => [
                'date' => $a->drill->held_on->toDateString(),
                'kind' => 'drill',
                'title' => 'Exam drill',
                'grade' => "{$a->score}/{$a->total}",
                'percent' => $a->percent(),
            ]);

        $homework = HomeworkSubmission::with('assignment')->where('student_id', $student->id)->whereNotNull('marked_at')->get()
            ->map(fn (HomeworkSubmission $s) => [
                'date' => $s->marked_at->toDateString(),
                'kind' => 'homework',
                'title' => $s->assignment->title,
                'grade' => (string) $s->mark,
                'percent' => null,
            ]);

        return $drills->concat($homework)->sortByDesc('date')->values();
    }

    /** ED-04: a kind line for the child about one grade — encouragement, never a comparison. */
    public static function kindWord(?int $percent): string
    {
        return match (true) {
            $percent === null => 'Marked — well done for handing it in.',
            $percent >= 80 => 'Brilliant sailing!',
            $percent >= 60 => 'Good work — keep going!',
            default => 'Every drill makes you stronger. Your teacher will go over it with you.',
        };
    }

    /** @return list<int> exam-style questions from topics clarified up to the drill day */
    private function pickQuestions(string $group, string $localDate): array
    {
        $moduleIds = ClassPlanTopic::where('class_group', $group)->whereDate('class_date', '<=', $localDate)->pluck('syllabus_module_id');

        return PracticeQuestion::whereIn('module_id', $moduleIds)
            ->where('is_active', true)
            ->orderByDesc('difficulty')
            ->inRandomOrder()
            ->limit(self::QUESTIONS)
            ->pluck('id')
            ->map(fn ($id) => (int) $id)
            ->all();
    }
}

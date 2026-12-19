<?php

namespace App\Services\Classes;

use App\Models\ClassPlanTopic;
use App\Models\ExamDrill;
use App\Models\HomeworkSubmission;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;

/**
 * CL-18 — the teacher's brief before a class: for the class's topics, who did the introduce
 * step, who has already mastered the topic, the commonest wrong answers in the app (with the
 * misconception behind each), and who the AI re-teach could not get unstuck; plus homework not
 * handed in and the last exam drill's weakest questions.
 */
class ClassBrief
{
    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly ClassPlan $plan,
        private readonly ExamDrills $drills,
    ) {}

    /**
     * @return array{date: CarbonImmutable, topics: list<array{topic: ClassPlanTopic, introduced: list<string>, not_introduced: list<string>, mastered: list<string>, wrong_answers: list<array{prompt: string, answer: string, misconception: ?string, count: int}>, stuck: list<string>}>, homework_missing: list<array{name: string, title: string}>, drill_missed: Collection<int, array{question: PracticeQuestion, wrong: int, sat: int}>}
     */
    public function for(string $group, ?CarbonInterface $now = null): array
    {
        $date = $this->timetable->nextOccurrence($group, $now)['starts_at'];
        $students = $this->timetable->studentsIn($group)->orderBy('name')->get();
        $names = $students->pluck('name', 'id');
        $ids = $students->pluck('id');

        $topics = $this->plan->topicsOn($group, $date)->map(function (ClassPlanTopic $topic) use ($ids, $names): array {
            $module = $topic->syllabus_module_id;
            $introduced = ModuleStageCompletion::whereIn('student_id', $ids)->where('module_id', $module)
                ->where('stage', ModuleStageCompletion::STAGE_LESSON)->pluck('student_id')->unique();
            $mastered = StudentProgress::whereIn('student_id', $ids)->where('module_id', $module)
                ->where('status', 'mastered')->pluck('student_id');
            $stuck = ReteachSession::whereIn('student_id', $ids)->where('module_id', $module)->whereNull('completed_at')
                ->whereNull('expired_at')
                ->where(fn ($q) => $q->where('remediation_cycles', '>=', 2)->orWhereNotNull('left_in_progress_at'))
                ->pluck('student_id')
                // LL-57: still stuck after a re-teach — the level rested and the ladder took over.
                ->merge(StudentProgress::whereIn('student_id', $ids)->where('module_id', $module)
                    ->where('status', '!=', 'mastered')->where('help_rounds', '>=', 2)->pluck('student_id'))
                ->unique()->values();

            return [
                'topic' => $topic,
                'introduced' => $this->namesOf($introduced->merge($mastered)->unique(), $names),
                'not_introduced' => $this->namesOf($ids->diff($introduced)->diff($mastered), $names),
                'mastered' => $this->namesOf($mastered, $names),
                'wrong_answers' => $this->commonWrongAnswers($module, $ids),
                'stuck' => $this->namesOf($stuck, $names),
            ];
        })->values()->all();

        $missing = HomeworkSubmission::with(['assignment', 'student'])
            ->whereIn('student_id', $ids)->whereNull('submitted_at')
            ->whereHas('assignment', fn ($q) => $q->where('due_on', '<=', $date->setTimezone($this->timetable->timezone())->toDateString()))
            ->get()
            ->map(fn (HomeworkSubmission $s): array => ['name' => $s->student->name, 'title' => $s->assignment->title])
            ->sortBy('name')->values()->all();

        $lastDrill = ExamDrill::where('class_group', $group)->where('held_on', '<', $date->toDateString())->latest('held_on')->first();

        return [
            'date' => $date,
            'topics' => $topics,
            'homework_missing' => $missing,
            'drill_missed' => $lastDrill ? $this->drills->mostMissed($lastDrill, 3) : collect(),
        ];
    }

    /**
     * The three commonest wrong answers the class gave in the app on one topic.
     *
     * @param  Collection<int, int>  $ids
     * @return list<array{prompt: string, answer: string, misconception: ?string, count: int}>
     */
    private function commonWrongAnswers(int $moduleId, Collection $ids): array
    {
        $rows = PracticeAttempt::query()
            ->selectRaw('practice_question_id, chosen_index, count(*) as times')
            ->whereIn('student_id', $ids)->where('module_id', $moduleId)->where('is_correct', false)->whereNotNull('chosen_index')
            ->groupBy('practice_question_id', 'chosen_index')->orderByDesc('times')->limit(3)->get();

        $questions = PracticeQuestion::whereIn('id', $rows->pluck('practice_question_id'))->get()->keyBy('id');

        return $rows->map(function ($row) use ($questions): ?array {
            $question = $questions->get($row->practice_question_id);

            if ($question === null) {
                return null;
            }

            $options = is_array($question->options) ? $question->options : (json_decode((string) $question->options, true) ?? []);

            return [
                'prompt' => (string) $question->prompt,
                'answer' => (string) ($options[$row->chosen_index] ?? '?'),
                'misconception' => $question->misconceptionFor((int) $row->chosen_index)?->label,
                'count' => (int) $row->times,
            ];
        })->filter()->values()->all();
    }

    /**
     * @param  Collection<int, int>  $ids
     * @param  Collection<int, string>  $names
     * @return list<string>
     */
    private function namesOf(Collection $ids, Collection $names): array
    {
        return $ids->map(fn (int $id) => $names->get($id))->filter()->sort()->values()->all();
    }
}

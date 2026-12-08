<?php

namespace App\Services\Classes;

use App\Models\ClassSession;
use App\Models\LiveAnswer;
use App\Models\LiveQuestion;
use App\Models\PracticeQuestion;
use App\Models\User;
use App\Services\Practice\RecordPracticeAttempt;
use App\Services\Push\Notifications\ClassNotifier;
use InvalidArgumentException;

/**
 * Live quiz mode (CL-08..10): the teacher launches one question to the whole class, every
 * child answers on their own device, the teacher sees the room instantly, and children only
 * ever see their own result and the class percentage — never a name, an answer or a rank.
 */
class LiveQuiz
{
    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly ClassNotifier $notifier,
        private readonly RecordPracticeAttempt $recorder,
    ) {}

    /** CL-08: from the question bank. */
    public function launchFromBank(ClassSession $session, PracticeQuestion $question, ?int $seconds = null): LiveQuestion
    {
        return $this->launch($session, [
            'practice_question_id' => $question->id,
            'prompt' => $question->prompt,
            'options' => array_values((array) $question->options),
            'correct_index' => (int) $question->correct_index,
        ], $seconds);
    }

    /**
     * CL-08: a quick one the teacher types.
     *
     * @param  array<int, string>  $options
     */
    public function launchQuick(ClassSession $session, string $prompt, array $options, int $correctIndex, ?int $seconds = null): LiveQuestion
    {
        $options = array_values(array_filter(array_map('trim', $options), fn (string $o): bool => $o !== ''));

        if (trim($prompt) === '' || count($options) < 2 || ! isset($options[$correctIndex])) {
            throw new InvalidArgumentException('A quick question needs a prompt, at least two options and a correct answer.');
        }

        return $this->launch($session, [
            'prompt' => trim($prompt),
            'options' => $options,
            'correct_index' => $correctIndex,
        ], $seconds);
    }

    /** One child answers once; a closed or timed-out question takes no more answers. */
    public function answer(LiveQuestion $question, User $student, int $chosenIndex): ?LiveAnswer
    {
        if (! $question->acceptsAnswers() || ! isset($question->options[$chosenIndex])) {
            return null;
        }

        return LiveAnswer::firstOrCreate(
            ['live_question_id' => $question->id, 'student_id' => $student->id],
            ['chosen_index' => $chosenIndex, 'is_correct' => $chosenIndex === $question->correct_index],
        );
    }

    /** Close answers by hand; bank answers then count as practice on that topic (CL-10). */
    public function close(LiveQuestion $question): void
    {
        if ($question->status === LiveQuestion::STATUS_OPEN) {
            $question->update(['status' => LiveQuestion::STATUS_CLOSED, 'closes_at' => $question->closes_at ?? now()]);
        }

        $this->recordAsPractice($question);
    }

    /** CL-09: reveal the answer — each child now sees if they were right, and the class %. */
    public function reveal(LiveQuestion $question): void
    {
        $this->close($question);
        $question->update(['status' => LiveQuestion::STATUS_REVEALED, 'revealed_at' => now()]);
    }

    /**
     * CL-09: the teacher's live tally — answered count, % correct, how answers split, and who
     * (by name) has not answered yet. Teacher-only: never sent to a child.
     *
     * @return array{answered: int, class_size: int, percent_correct: ?int, split: array<int, int>, not_answered: array<int, string>}
     */
    public function tally(LiveQuestion $question): array
    {
        $session = $question->classSession;
        $answers = $question->answers()->get(['student_id', 'chosen_index', 'is_correct']);
        $present = $session->attendances()->pluck('student_id');
        $students = $this->timetable->studentsIn($session->class_group)
            ->whereIn('id', $present)
            ->orderBy('name')
            ->get(['id', 'name']);

        $split = array_fill(0, count($question->options), 0);
        foreach ($answers as $answer) {
            $split[$answer->chosen_index] = ($split[$answer->chosen_index] ?? 0) + 1;
        }

        return [
            'answered' => $answers->count(),
            'class_size' => $students->count(),
            'percent_correct' => $this->percentCorrect($question),
            'split' => $split,
            'not_answered' => $students->whereNotIn('id', $answers->pluck('student_id'))->pluck('name')->values()->all(),
        ];
    }

    /**
     * What ONE child sees after the reveal: their own result and the class percentage.
     *
     * @return array{answered: bool, correct: ?bool, correct_option: string, class_percent: ?int}
     */
    public function resultFor(LiveQuestion $question, User $student): array
    {
        $mine = $question->answers()->where('student_id', $student->id)->first();

        return [
            'answered' => $mine !== null,
            'correct' => $mine?->is_correct,
            'correct_option' => (string) ($question->options[$question->correct_index] ?? ''),
            'class_percent' => $this->percentCorrect($question),
        ];
    }

    /** The question a child in this session should be looking at: the newest one, open or just revealed. */
    public function currentFor(ClassSession $session): ?LiveQuestion
    {
        return $session->liveQuestions()->latest('id')->first();
    }

    private function percentCorrect(LiveQuestion $question): ?int
    {
        $total = $question->answers()->count();

        return $total === 0 ? null : (int) round($question->answers()->where('is_correct', true)->count() / $total * 100);
    }

    /** @param array<string, mixed> $attributes */
    private function launch(ClassSession $session, array $attributes, ?int $seconds): LiveQuestion
    {
        // One question at a time: launching closes the one before it.
        $session->liveQuestions()->where('status', LiveQuestion::STATUS_OPEN)->get()->each(fn (LiveQuestion $q) => $this->close($q));

        $question = $session->liveQuestions()->create($attributes + [
            'status' => LiveQuestion::STATUS_OPEN,
            'closes_at' => $seconds ? now()->addSeconds($seconds) : null,
        ]);

        // A push reaches a child whose app is in the background; the open app picks it up live.
        $joined = $session->attendances()->pluck('student_id');
        foreach (User::whereIn('id', $joined)->get() as $student) {
            $this->notifier->questionOpened($student);
        }

        return $question;
    }

    /** CL-10: a bank question's answers count as practice on that topic, once. */
    private function recordAsPractice(LiveQuestion $question): void
    {
        $question->refresh();

        if ($question->recorded_at !== null || $question->practice_question_id === null) {
            return;
        }

        foreach ($question->answers()->get() as $answer) {
            $this->recorder->handle($answer->student_id, $question->practice_question_id, $answer->chosen_index);
        }

        $question->update(['recorded_at' => now()]);
    }
}

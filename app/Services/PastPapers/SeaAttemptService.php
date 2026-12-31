<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\PastPaperAttemptItem;
use App\Models\PastPaperQuestion;
use App\Models\PastPaperQuestionVersion;
use App\Models\SeaObjective;
use App\Models\SyllabusModule;
use App\Models\User;
use DomainException;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * PB-06..16, PB-20..22 — starting, saving and marking online attempts at real SEA questions.
 * The server owns every answer: nothing is marked in the browser.
 */
class SeaAttemptService
{
    /** PB-13/14: questions in a drill. */
    public const DRILL_SIZE = 5;

    /** PB-20: questions in a level's exam check. */
    public const CHECK_SIZE = 3;

    /** PB-21: right answers needed to pass the exam check. */
    public const CHECK_PASS = 2;

    /** PB-20: the exam check runs at twice real SEA pace (75 min / 100 marks = 45 s a mark). */
    public const CHECK_SECONDS_PER_MARK = 90;

    /** RQ-16: questions in the weekly mixed tide. */
    public const TIDE_SIZE = 10;

    /** RQ-16: the tide is timed like the exam check — 90 seconds a mark. */
    public const TIDE_SECONDS_PER_MARK = 90;

    /** A single save never credits more than this many seconds to one question (idle tabs). */
    private const MAX_SECONDS_PER_SAVE = 300;

    public function __construct(
        private SeaQuestionPool $pool,
        private SeaAnswerMarker $marker,
        private ExamReadiness $readiness,
        private ObjectiveSchedule $schedule,
    ) {}

    /** PB-06/07: start (or resume) a timed sitting of a whole paper. */
    public function startExam(User $student, PastPaper $paper, string $strategy): PastPaperAttempt
    {
        $open = PastPaperAttempt::query()
            ->where('student_id', $student->id)
            ->where('past_paper_id', $paper->id)
            ->where('mode', PastPaperAttempt::MODE_EXAM)
            ->whereNull('submitted_at')
            ->latest('id')
            ->first();

        if ($open && $open->isOutOfTime()) {
            $this->submit($open);
        } elseif ($open && $open->version_strategy === $strategy) {
            return $open;
        } elseif ($open) {
            $open->delete();
        }

        $seen = $this->pool->seenVersionIds($student->id);
        $questions = $paper->questions()->with('versions')->get();
        $versions = $questions->map(fn (PastPaperQuestion $q) => $strategy === PastPaperAttempt::STRATEGY_FRESH
            ? $this->pool->pickVersion($q, $seen, drillOnly: true)
            : $q->versions->firstWhere('version', 0));

        return $this->create($student, [
            'mode' => PastPaperAttempt::MODE_EXAM,
            'past_paper_id' => $paper->id,
            'version_strategy' => $strategy,
            'time_limit_seconds' => ($paper->duration_minutes ?: 75) * 60,
        ], $versions);
    }

    /** PB-13/14/15: a drill of unseen versions for one module or one objective. */
    public function startDrill(User $student, ?SyllabusModule $module, ?SeaObjective $objective): PastPaperAttempt
    {
        $query = $objective ? $this->pool->forObjective($objective->id) : $this->pool->forModule((int) $module?->id);
        $this->onlyReady($query, $student->id, 'topic');
        $seen = $this->pool->seenVersionIds($student->id);
        $questions = $this->pool->pickQuestions($query, self::DRILL_SIZE, $seen);

        return $this->create($student, [
            'mode' => PastPaperAttempt::MODE_DRILL,
            'syllabus_module_id' => $module?->id,
            'sea_objective_id' => $objective?->id,
            'version_strategy' => PastPaperAttempt::STRATEGY_FRESH,
        ], $questions->map(fn (PastPaperQuestion $q) => $this->pool->pickVersion($q, $seen)));
    }

    /** PB-20/23: a level's exam check — three unseen, auto-marked real SEA questions. */
    public function startCheck(User $student, SyllabusModule $module): PastPaperAttempt
    {
        $open = PastPaperAttempt::query()
            ->where('student_id', $student->id)
            ->where('syllabus_module_id', $module->id)
            ->where('mode', PastPaperAttempt::MODE_CHECK)
            ->whereNull('submitted_at')
            ->latest('id')
            ->first();
        if ($open && ! $open->isOutOfTime()) {
            return $open;
        }
        if ($open) {
            $this->submit($open);
        }

        $seen = $this->pool->seenVersionIds($student->id);
        $query = $this->pool->forModule($module->id)->where('answer_type', '!=', 'open_rubric');
        $this->onlyReady($query, $student->id, 'level');   // RQ-04
        $questions = $this->pool->pickQuestions($query, self::CHECK_SIZE, $seen);

        return $this->create($student, [
            'mode' => PastPaperAttempt::MODE_CHECK,
            'syllabus_module_id' => $module->id,
            'version_strategy' => PastPaperAttempt::STRATEGY_FRESH,
            'time_limit_seconds' => max(180, (int) $questions->sum('marks') * self::CHECK_SECONDS_PER_MARK),
        ], $questions->map(fn (PastPaperQuestion $q) => $this->pool->pickVersion($q, $seen)));
    }

    /**
     * RQ-14: today's mission real questions — picked for her by SeaReviewPicker, checked one at a time.
     *
     * @param  list<int>  $questionIds
     */
    public function startMission(User $student, array $questionIds): PastPaperAttempt
    {
        $seen = $this->pool->seenVersionIds($student->id);
        $questions = PastPaperQuestion::query()->whereIn('id', $questionIds)->with('versions')->get()
            ->sortBy(fn (PastPaperQuestion $q): int|false => array_search($q->id, $questionIds, true));

        if ($questions->isEmpty()) {
            throw new DomainException('There are no real questions in today\'s mission.');
        }

        return $this->create($student, [
            'mode' => PastPaperAttempt::MODE_MISSION,
            'version_strategy' => PastPaperAttempt::STRATEGY_FRESH,
        ], $questions->values()->map(fn (PastPaperQuestion $q) => $this->pool->pickVersion($q, $seen)));
    }

    /** RQ-16: this week's mixed tide — 10 ready real questions mixed across levels, timed. One a week. */
    public function startTide(User $student): PastPaperAttempt
    {
        $thisWeek = $this->tideThisWeek($student->id);
        if ($thisWeek && ! $thisWeek->isSubmitted() && $thisWeek->isOutOfTime()) {
            $this->submit($thisWeek);
        }
        if ($thisWeek && ! $thisWeek->fresh()->isSubmitted()) {
            return $thisWeek;
        }
        if ($thisWeek) {
            throw new DomainException('This week\'s tide is done. The next one opens on Monday.');
        }

        $ids = app(SeaReviewPicker::class)->pick($student->id, self::TIDE_SIZE);
        if ($ids === []) {
            throw new DomainException('Conquer a Math level first — then real SEA questions join your tide.');
        }

        $seen = $this->pool->seenVersionIds($student->id);
        $questions = PastPaperQuestion::query()->whereIn('id', $ids)->with('versions')->get()
            ->sortBy(fn (PastPaperQuestion $q): int|false => array_search($q->id, $ids, true))->values();

        return $this->create($student, [
            'mode' => PastPaperAttempt::MODE_TIDE,
            'version_strategy' => PastPaperAttempt::STRATEGY_FRESH,
            'time_limit_seconds' => max(300, (int) $questions->sum('marks') * self::TIDE_SECONDS_PER_MARK),
        ], $questions->map(fn (PastPaperQuestion $q) => $this->pool->pickVersion($q, $seen)));
    }

    /** RQ-16: the tide she started this week (Monday to Sunday), if any. */
    public function tideThisWeek(int $studentId): ?PastPaperAttempt
    {
        return PastPaperAttempt::query()
            ->where('student_id', $studentId)
            ->where('mode', PastPaperAttempt::MODE_TIDE)
            ->where('started_at', '>=', now()->startOfWeek())
            ->latest('id')
            ->first();
    }

    /**
     * RQ-03/04: keep only questions she is ready for; with none, say which level is needed first.
     *
     * @param  Builder<PastPaperQuestion>  $query
     */
    private function onlyReady(Builder $query, int $studentId, string $what): void
    {
        $readiness = app(SeaReadiness::class);
        $all = (clone $query)->pluck('id')->map(fn ($id): int => (int) $id)->all();
        if ($all === []) {
            throw new DomainException("There are no past-paper questions for this {$what} yet.");
        }

        $status = $readiness->statusOf($studentId, $all);
        if ($status['ready'] === 0) {
            throw new DomainException($status['needs']
                ? "These real questions need {$status['needs']->topic} first."
                : "There are no past-paper questions for this {$what} yet.");
        }

        $query->whereIn('id', $readiness->readyQuestionIds($studentId));
    }

    /**
     * PB-09: save one answer and the seconds spent on it since the last save.
     * PB-11: past the clock, the attempt is handed in instead and nothing new is saved.
     */
    public function saveAnswer(PastPaperAttempt $attempt, int $position, mixed $response, int $seconds): bool
    {
        if ($attempt->isSubmitted()) {
            return false;
        }
        if ($attempt->isOutOfTime()) {
            $this->submit($attempt);

            return false;
        }

        $item = $attempt->items()->where('position', $position)->firstOrFail();
        if ($item->checked_at !== null) {
            return false;
        }

        $item->update([
            'response' => $response,
            'seconds_spent' => $item->seconds_spent + max(0, min($seconds, self::MAX_SECONDS_PER_SAVE)),
            'answered_at' => now(),
        ]);

        return true;
    }

    /**
     * PB-16: in a drill, mark one question at once.
     *
     * @return array{correct: ?bool, answer: string, solution_html: string, diagram_html: string}
     */
    public function checkItem(PastPaperAttempt $attempt, int $position): array
    {
        if (! $attempt->marksOneAtATime()) {
            throw new DomainException('Only drill questions are marked one at a time.');
        }

        $item = $attempt->items()->where('position', $position)->with('version.question')->firstOrFail();
        if ($item->checked_at === null) {
            $this->markItem($item);
            $item->update(['checked_at' => now()]);
            $this->schedule->sync($attempt->student_id);
            $this->schedule->record($item, $attempt->student_id);   // RQ-11
        }

        if ($attempt->items()->whereNull('checked_at')->doesntExist()) {
            $this->submit($attempt);
        }

        return $this->reveal($item);
    }

    /**
     * What a marked item may now show: the mark, the answer, the worked solution and the full diagram.
     *
     * @return array{correct: ?bool, answer: string, solution_html: string, diagram_html: string}
     */
    public function reveal(PastPaperAttemptItem $item): array
    {
        $version = $item->version;
        $question = $version->question;

        return [
            'correct' => $item->is_correct,
            'answer' => $this->marker->display($question->answer_type, $version->answer, $version->sample_text, $question->answer_meta ?? []),
            'solution_html' => $version->solution_html,
            'diagram_html' => $version->diagram_html,
        ];
    }

    /** PB-10/11/12/21/22: hand in — mark every question, total by strand, record the check result. */
    public function submit(PastPaperAttempt $attempt): PastPaperAttempt
    {
        if ($attempt->isSubmitted()) {
            return $attempt;
        }

        $this->schedule->sync($attempt->student_id);

        return DB::transaction(function () use ($attempt): PastPaperAttempt {
            $items = $attempt->items()->with('version.question.objectives')->get();
            $score = $auto = $open = 0;
            $byStrand = [];

            foreach ($items as $item) {
                $question = $item->version->question;
                $strand = $question->objectives->first()->strand ?? 'Number';
                $result = $item->checked_at !== null ? $item->is_correct : $this->markItem($item);
                $this->schedule->record($item, $attempt->student_id);   // RQ-11: once per answer

                if ($result === null) {
                    $open += $item->max_marks;

                    continue;
                }
                $auto += $item->max_marks;
                $earned = $result ? $item->max_marks : 0;
                $score += $earned;
                $byStrand[$strand] ??= ['earned' => 0, 'possible' => 0];
                $byStrand[$strand]['earned'] += $earned;
                $byStrand[$strand]['possible'] += $item->max_marks;
            }

            $limit = $attempt->time_limit_seconds;
            $elapsed = (int) $attempt->started_at->diffInSeconds(now());
            $passed = $attempt->mode === PastPaperAttempt::MODE_CHECK
                ? $items->where('is_correct', true)->count() >= min(self::CHECK_PASS, $items->count())
                : null;

            $attempt->update([
                'submitted_at' => now(),
                'seconds_used' => $limit ? min($elapsed, $limit) : $elapsed,
                'score' => $score,
                'auto_marks' => $auto,
                'open_marks' => $open,
                'strand_breakdown' => collect(SeaObjective::STRANDS)->filter(fn ($s) => isset($byStrand[$s]))->mapWithKeys(fn ($s) => [$s => $byStrand[$s]])->all(),
                'passed' => $passed,
            ]);

            if ($attempt->mode === PastPaperAttempt::MODE_CHECK && $attempt->syllabus_module_id) {
                $this->readiness->record($attempt->student_id, $attempt->syllabus_module_id, (bool) $passed);
            }

            return $attempt->refresh();
        });
    }

    private function markItem(PastPaperAttemptItem $item): ?bool
    {
        $version = $item->version;
        $question = $version->question;
        $result = $this->marker->isCorrect($question->answer_type, $item->response, $version->answer, $question->answer_meta ?? []);

        $item->update([
            'is_correct' => $result,
            'marks_awarded' => $result === null ? null : ($result ? $item->max_marks : 0),
        ]);

        return $result;
    }

    /**
     * @param  array<string, mixed>  $attributes
     * @param  Collection<int, PastPaperQuestionVersion>  $versions
     */
    private function create(User $student, array $attributes, Collection $versions): PastPaperAttempt
    {
        return DB::transaction(function () use ($student, $attributes, $versions): PastPaperAttempt {
            $attempt = PastPaperAttempt::create($attributes + ['student_id' => $student->id, 'started_at' => now()]);
            $now = now();

            PastPaperAttemptItem::insert($versions->values()->map(fn ($version, int $i): array => [
                'past_paper_attempt_id' => $attempt->id,
                'past_paper_question_version_id' => $version->id,
                'position' => $i + 1,
                'max_marks' => (int) $version->question->marks,
                'seconds_spent' => 0,
                'created_at' => $now,
                'updated_at' => $now,
            ])->all());

            return $attempt;
        });
    }
}

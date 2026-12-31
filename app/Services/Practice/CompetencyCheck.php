<?php

declare(strict_types=1);

namespace App\Services\Practice;

use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Motivation\StreakService;
use App\Services\Pacing\SprintPlanner;
use App\Services\PastPapers\ObjectiveSchedule;
use App\Services\Push\Notifications\MilestoneNotifier;
use Illuminate\Support\Collection;

/**
 * CompetencyCheck — the fast test-out that greets a level.
 *
 * She is served TWO unseen questions at each real difficulty — D1, D3, D5 (six in all). Clear all
 * six on the first (only) try and she has tested out: the module is mastered without
 * ever opening the lesson or tutorial. Anything less and she is handed the choice of
 * lesson / tutorial / practice (LL-21) — the check itself never masters on a miss.
 *
 * Question selection goes through the same PracticeQuestions seam and QuestionExposure
 * no-repeat ledger as practice, so the check only ever serves her questions she has not
 * seen anywhere in the loop (LL-18/LL-20).
 */
class CompetencyCheck
{
    /** The real difficulties tested, easy → tricky. */
    public const DIFFICULTIES = [1, 3, 5];

    /** How many questions are served at each difficulty (6 total: two per level). */
    public const QUESTIONS_PER_DIFFICULTY = 2;

    /** The hardest rung — the maintenance re-check draws only these. */
    public const MASTERY_DIFFICULTY = 5;

    /** How many D5 questions the maintenance re-check asks (LL-28). */
    public const MAINTENANCE_QUESTIONS = 3;

    public function __construct(
        private PracticeQuestions $questions,
        private QuestionExposure $exposure,
        private StreakService $streaks,
    ) {}

    /**
     * Two unseen active questions at each of D1/D3/D5 (six total), in that order.
     * Each served question is recorded on the no-repeat ledger.
     *
     * @return Collection<int,PracticeQuestion>
     */
    public function serve(int $studentId, int $moduleId): Collection
    {
        $pool = $this->questions->forModule($moduleId);
        $served = collect();

        foreach (self::DIFFICULTIES as $difficulty) {
            for ($n = 0; $n < self::QUESTIONS_PER_DIFFICULTY; $n++) {
                $candidates = $pool->where('difficulty', $difficulty)
                    ->reject(fn (PracticeQuestion $q): bool => $served->contains('id', $q->id))
                    ->values();
                $question = $this->exposure->pickUnseen($studentId, $candidates, allowRecycle: false, excludeContexts: ['tutorial']);

                if ($question !== null) {
                    $this->exposure->record($studentId, $question->content_hash, 'check');
                    $served->push($question);
                }
            }
        }

        return $served;
    }

    /**
     * Grade the served check. $answers maps question id => chosen option index.
     * She tests out only by answering every served question (two per difficulty) correctly on
     * the first try. On a pass the module is marked mastered.
     *
     * @param  Collection<int,PracticeQuestion>  $served
     * @param  array<int,int>  $answers
     */
    public function grade(int $studentId, int $moduleId, Collection $served, array $answers): bool
    {
        $passed = $served->count() === count(self::DIFFICULTIES) * self::QUESTIONS_PER_DIFFICULTY
            && $served->every(fn (PracticeQuestion $q): bool => ($answers[$q->id] ?? null) === $q->correct_index);

        if ($passed) {
            $this->master($studentId, $moduleId);
        }

        return $passed;
    }

    /**
     * The maintenance re-check: three unseen D5 questions to keep a mastered level sharp
     * (LL-28). Recycles the least-recently-seen D5 when the pool is exhausted, so a
     * long-mastered level can always be re-checked.
     *
     * @return Collection<int,PracticeQuestion>
     */
    public function serveMaintenance(int $studentId, int $moduleId): Collection
    {
        $pool = $this->questions->forModule($moduleId)->where('difficulty', self::MASTERY_DIFFICULTY)->values();
        $served = collect();

        for ($i = 0; $i < self::MAINTENANCE_QUESTIONS; $i++) {
            $question = $this->exposure->pickUnseen($studentId, $pool, allowRecycle: true);
            if ($question === null) {
                break;
            }

            $this->exposure->record($studentId, $question->content_hash, 'maintenance');
            $served->push($question);
            $pool = $pool->reject(fn (PracticeQuestion $q): bool => $q->id === $question->id)->values();
        }

        return $served;
    }

    /**
     * Grade the maintenance re-check. Three D5 first-try-correct re-masters the module and
     * resets its two-week window (a Learned level becomes Mastered, LL-61); anything less sends the
     * level to a short Medium top-up (LL-62) — she keeps her star while she tops up (audit v2 #2).
     *
     * @param  Collection<int,PracticeQuestion>  $served
     * @param  array<int,int>  $answers
     */
    public function gradeMaintenance(int $studentId, int $moduleId, Collection $served, array $answers): bool
    {
        // Audit v2 #15: a level with fewer than three Tricky questions is re-checked on all it has —
        // a thin bank must never make the re-check impossible to pass.
        $available = $this->questions->forModule($moduleId)->where('difficulty', self::MASTERY_DIFFICULTY)->count();
        $passed = $served->isNotEmpty()
            && $served->count() >= min(self::MAINTENANCE_QUESTIONS, $available)
            && $served->every(fn (PracticeQuestion $q): bool => ($answers[$q->id] ?? null) === $q->correct_index);

        if ($passed) {
            $this->master($studentId, $moduleId, confirmed: true);   // LL-61: proven twice — Mastered
            app(ObjectiveSchedule::class)->restartLevel($studentId, $moduleId);   // RQ-09: a passed polish restarts its objectives
        } else {
            $this->topUp($studentId, $moduleId);                      // LL-62
        }

        app(DailyMission::class)->recheckTaken($studentId, $moduleId);   // DM-02: pass or miss

        return $passed;
    }

    /**
     * LL-62: a missed re-check (or two-week review) sends the level back to Medium practice with a
     * fresh in-a-row count — a short top-up, never the lesson or the quick check again.
     *
     * Audit v2 #2: nothing visible is taken away. topped_up_at keeps the level conquered for the map,
     * the island locks and the week's targets, and opens practice past the stage gate (#3). It also
     * restarts the wheel-spin count, so old Medium answers never trip the cap on her first new one (#7).
     */
    private function topUp(int $studentId, int $moduleId): void
    {
        $progress = StudentProgress::where('student_id', $studentId)->where('module_id', $moduleId)->first();
        if ($progress === null) {
            return;
        }

        $progress->previous_score = $progress->score;
        $progress->status = 'needs_work';
        $progress->mastered_at = null;
        $progress->confirmed_at = null;
        $progress->current_rung = 3;
        $progress->current_streak = 0;
        $progress->streak_question_ids = [];
        $progress->score = 33;   // Easy cleared, Medium to climb
        $progress->topped_up_at = now();
        $progress->last_help_at = now();
        $progress->save();
    }

    /**
     * Project a mastered state onto the read-model, mirroring the practice climb. A test-out makes the
     * level Learned (LL-60); a passed re-check confirms it as Mastered (LL-61).
     */
    private function master(int $studentId, int $moduleId, bool $confirmed = false): void
    {
        $progress = StudentProgress::firstOrNew([
            'student_id' => $studentId,
            'module_id' => $moduleId,
        ]);

        $wasMastered = $progress->status === 'mastered';
        $wasLearned = $progress->confirmed_at === null && in_array($progress->status, ['mastered', 'mastered_review'], true);

        $progress->previous_score = $progress->score;
        $progress->status = 'mastered';
        $progress->mastered_at = now();   // anchors the re-check / review window (LL-23/24/61)
        $progress->confirmed_at = $confirmed ? now() : null;
        $progress->current_rung = 5;
        $progress->current_streak = 3;
        $progress->score = 100;
        $progress->topped_up_at = null;
        $progress->save();

        if (! $wasMastered) {
            $this->streaks->recordActivity($studentId, 'mastery');
            app(SprintPlanner::class)->afterMastery($studentId);   // L-1
        }

        // Audit v2 #13: a test-out is a level learned too — her grown-up hears about it like a practice climb.
        if (! $confirmed && ! $wasMastered && ($student = User::find($studentId))) {
            $topic = SyllabusModule::find($moduleId)?->topic;
            app(MilestoneNotifier::class)->reached(
                $student,
                'Level learned! ⭐',
                ($topic ? "just tested out of {$topic}." : 'just tested out of a new level.').' A quick re-check in two days makes it mastered.',
            );
        }

        // LL-61: confirming a Learned level is the milestone her grown-up hears about.
        if ($confirmed && $wasLearned && ($student = User::find($studentId))) {
            $topic = SyllabusModule::find($moduleId)?->topic;
            app(MilestoneNotifier::class)->reached(
                $student,
                'Level mastered! 🏆',
                $topic ? "just mastered {$topic} — proven twice." : 'just mastered a new level — proven twice.',
            );
        }
    }
}

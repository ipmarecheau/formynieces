<?php

namespace App\Services\Practice;

use App\Models\Lesson;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\User;
use App\Notifications\StuckLevelNotification;
use App\Services\Push\PushMessage;
use App\Services\Push\PushSender;
use App\Support\LearningEvent;
use Illuminate\Support\Facades\Log;

/**
 * StuckLadder — what happens when a child is stuck on a level (learning loop v2, LL-54..59).
 *
 * Research (Beck & Gong 2013): about a third of children "wheel-spin", and more of the same practice
 * barely helps them. So the struggle is capped and every time she is stuck the approach changes:
 *  1. first time: Smooth's re-teach (Remediation);
 *  2. again: the level rests until tomorrow and reopens with a prerequisite warm-up, then the worked
 *     examples, then practice on the same rung;
 *  3. again (and after): it rests again and her grown-up gets one specific note a week for that level.
 * Help rounds count since she last climbed a rung (LL-59). Nothing is ever marked failed.
 */
class StuckLadder
{
    /** LL-54: resolved answers on one rung, since her last help, that count as wheel-spinning. */
    public const WHEELSPIN_ANSWERS = 10;

    /** LL-57: her grown-up hears about the same level at most this often. */
    public const NOTE_EVERY_DAYS = 7;

    public const REOPEN_WARMUP = 'warmup';

    public const REOPEN_EXAMPLES = 'examples';

    public function __construct(private Remediation $remediation) {}

    /**
     * She is stuck on this level (a re-teach trigger, wheel-spinning, or a re-teach that didn't land).
     * Returns what happens next: 'reteach' (round 1) or 'parked' (round 2 onwards).
     */
    public function onStuck(int $studentId, int $moduleId, string $trigger): string
    {
        $progress = $this->progress($studentId, $moduleId);
        $progress->help_rounds = (int) $progress->help_rounds + 1;
        $progress->last_help_at = now();
        $progress->save();

        LearningEvent::record('LL-54', 'loop.stuck', ['module_id' => $moduleId, 'trigger' => $trigger, 'round' => $progress->help_rounds], $studentId);

        if ($progress->help_rounds === 1) {
            $this->remediation->start($studentId, $moduleId, $trigger);

            return 'reteach';
        }

        $this->park($progress);

        if ($progress->help_rounds >= 3) {
            $this->noteGrownUp($progress);
        }

        return 'parked';
    }

    /** LL-58: a re-teach that didn't land ends (never reopens by any door) and counts as stuck again. */
    public function reteachDidNotLand(ReteachSession $session): string
    {
        if ($session->completed_at === null && $session->expired_at === null) {
            $session->update(['expired_at' => now(), 'left_in_progress_at' => $session->left_in_progress_at ?? now()]);
        }

        // Audit v2 #15: a re-teach opened before the stuck ladder existed has no help round on record —
        // it WAS round one, so the miss rests the level rather than starting a second re-teach.
        $progress = $this->progress($session->student_id, $session->module_id);
        if ((int) $progress->help_rounds === 0) {
            $progress->help_rounds = 1;
            $progress->save();
        }

        return $this->onStuck($session->student_id, $session->module_id, 'reteach_did_not_land');
    }

    /** LL-54: she has answered ten questions on this rung since her last help without clearing it. */
    public function wheelSpinning(int $studentId, int $moduleId, int $rung): bool
    {
        $progress = StudentProgress::where('student_id', $studentId)->where('module_id', $moduleId)->first();
        $since = $this->remediation->resetBoundary($studentId, $moduleId);
        if ($progress?->last_help_at !== null && ($since === null || $progress->last_help_at->gt($since))) {
            $since = $progress->last_help_at;
        }

        return PracticeAttempt::query()
            ->where('student_id', $studentId)
            ->where('module_id', $moduleId)
            ->where('difficulty', $rung)
            ->when($since !== null, fn ($q) => $q->where('created_at', '>', $since))
            ->where(fn ($q) => $q->where('attempt', '>=', 2)->orWhere(fn ($q2) => $q2->where('attempt', 1)->where('is_correct', true)))
            ->count() >= self::WHEELSPIN_ANSWERS;
    }

    /** LL-59: climbing a rung or learning the level means the help worked — start counting again. */
    public static function cleared(StudentProgress $progress): void
    {
        $progress->help_rounds = 0;
        $progress->parked_until = null;
        $progress->reopen_step = null;
    }

    /** LL-56: the next step of the different way back in, once the warm-up or examples are done. */
    public function finishReopenStep(int $studentId, int $moduleId, string $step): void
    {
        $progress = StudentProgress::where('student_id', $studentId)->where('module_id', $moduleId)->first();
        if ($progress === null || $progress->reopen_step !== $step) {
            return;
        }

        $progress->reopen_step = $step === self::REOPEN_WARMUP ? self::REOPEN_EXAMPLES : null;
        $progress->save();
    }

    /** The step a reopened level is waiting on (warm-up or examples), once its rest is over; else null. */
    public function pendingReopenStep(int $studentId, int $moduleId): ?string
    {
        $progress = StudentProgress::where('student_id', $studentId)->where('module_id', $moduleId)->first();

        return $progress !== null && ! $progress->isParked() ? $progress->reopen_step : null;
    }

    /** LL-55: rest the level until tomorrow, with the different way back in queued and a fresh count. */
    private function park(StudentProgress $progress): void
    {
        $progress->parked_until = now()->addDay()->startOfDay();
        $progress->reopen_step = self::REOPEN_WARMUP;
        $progress->current_streak = 0;
        $progress->streak_question_ids = [];
        $progress->save();

        // Any open re-teach ends here — the rested level must not pull her back into it (LL-55/58).
        ReteachSession::where('student_id', $progress->student_id)->where('module_id', $progress->module_id)
            ->whereNull('completed_at')->whereNull('expired_at')
            ->update(['expired_at' => now()]);
    }

    /** LL-57: one specific note to her grown-up — the level, what she keeps answering, and what to try. */
    private function noteGrownUp(StudentProgress $progress): void
    {
        if ($progress->stuck_noted_at !== null && $progress->stuck_noted_at->gt(now()->subDays(self::NOTE_EVERY_DAYS))) {
            return;
        }

        $student = User::find($progress->student_id);
        $guardian = $student?->guardian;
        if ($student === null || $guardian === null || $student->is_test) {
            return;
        }

        $progress->stuck_noted_at = now();
        $progress->save();

        $details = $this->stuckDetails($progress);
        $guardian->notify(new StuckLevelNotification($student, $details));

        try {
            app(PushSender::class)->send(PushMessage::standard(
                userId: $guardian->id,
                type: 'loop.stuck',
                title: "{$details['topic']} is tricky this week",
                body: explode(' ', (string) $student->name)[0].' could use two minutes with you on it tonight — we sent you what to try.',
                data: ['deep_link' => '/dashboard', 'student_id' => $student->id],
            ));
        } catch (\Throwable $e) {
            Log::warning('Stuck-level push failed', ['student_id' => $student->id, 'error' => $e->getMessage()]);
        }
    }

    /**
     * What the note says: the level, her commonest wrong answer (and the misconception it shows, if
     * tagged), and a two-minute thing to try built from the lesson's own rule.
     *
     * @return array{topic:string, prompt:?string, wrong:?string, right:?string, misconception:?string, tip:string}
     */
    public function stuckDetails(StudentProgress $progress): array
    {
        $module = $progress->module;
        $topic = $module?->childTitle() ?? 'This level';

        $row = PracticeAttempt::query()
            ->selectRaw('practice_question_id, chosen_index, count(*) as times')
            ->where('student_id', $progress->student_id)->where('module_id', $progress->module_id)
            ->where('is_correct', false)->whereNotNull('chosen_index')
            ->groupBy('practice_question_id', 'chosen_index')->orderByDesc('times')->first();
        $question = $row ? PracticeQuestion::find($row->practice_question_id) : null;
        $options = is_array($question?->options) ? $question->options : [];

        $rule = collect(Lesson::where('module_id', $progress->module_id)->where('is_published', true)->value('blocks') ?? [])
            ->pluck('rule')->filter(fn ($r) => is_string($r) && trim($r) !== '')->first();

        $tip = $rule !== null
            ? "Ask them to tell you this rule in their own words, then do one example together: \"{$rule}\""
            : ($question !== null
                ? "Do this one together and ask them to explain each step out loud: \"{$question->prompt}\""
                : 'Ask them to show you one question from this level and explain how they would start it.');

        return [
            'topic' => $topic,
            'prompt' => $question?->prompt,
            'wrong' => $question !== null ? (string) ($options[$row->chosen_index] ?? '') : null,
            'right' => $question !== null ? (string) ($options[$question->correct_index] ?? '') : null,
            'misconception' => $question?->misconceptionFor((int) $row->chosen_index)?->label,
            'tip' => $tip,
        ];
    }

    private function progress(int $studentId, int $moduleId): StudentProgress
    {
        $progress = StudentProgress::firstOrNew(['student_id' => $studentId, 'module_id' => $moduleId]);
        $progress->status ??= 'needs_work';
        $progress->current_rung ??= 1;
        $progress->current_streak ??= 0;

        return $progress;
    }
}

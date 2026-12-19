<?php

namespace App\Services\Practice;

use App\Models\PracticeAttempt;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Support\LearningEvent;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

/**
 * Remediation — the AI-assisted re-teach a student is pulled into after struggling in practice
 * (LL-14, LL-22, LL-16). Owns trigger detection, the session lifecycle, and the resume rung.
 *
 * A "hard miss" is a question she got wrong on BOTH attempts (an attempt-2 row still wrong). Only
 * RESOLVED outcomes count — one per question encounter: a first-try-correct (attempt 1, correct)
 * or a final second attempt (attempt 2, either result). Counters read only outcomes AFTER her last
 * completed (or expired) re-teach on this module, so entering a re-teach resets them.
 *
 * Learning loop audit: on Easy it takes three hard misses in a row (LL-32); an abandoned re-teach
 * expires after ReteachSession::EXPIRY_DAYS (LL-31); finishing one keeps the rung she was on (LL-30).
 */
class Remediation
{
    private const WINDOW_SIZE = 7;

    private const WINDOW_MISSES = 5;

    private const STREAK_MISSES = 2;

    /** On the Easy rung a slip is often rushing, so it takes one more hard miss in a row (LL-32). */
    private const EASY_STREAK_MISSES = 3;

    private const EASY_DIFFICULTY = 1;

    /** The trigger reason for a re-teach, or null if none. */
    public function triggerFor(int $studentId, int $moduleId): ?string
    {
        if ($this->activeSession($studentId, $moduleId) !== null) {
            return null;   // already in a re-teach — never re-trigger
        }

        $outcomes = $this->resolvedOutcomes($studentId, $moduleId);

        // LL-22: five of the last seven resolved questions were hard misses.
        $recent = $outcomes->take(-self::WINDOW_SIZE);
        if ($recent->count() >= self::WINDOW_SIZE
            && $recent->filter(fn ($o): bool => ! $o->is_correct)->count() >= self::WINDOW_MISSES) {
            return ReteachSession::TRIGGER_WINDOW;
        }

        // LL-14: hard misses in a row pull her into the re-teach — two on Medium and Tricky,
        // three on Easy, where a slip is more often rushing than a gap (LL-32).
        $needed = ($outcomes->last()?->difficulty ?? null) === self::EASY_DIFFICULTY
            ? self::EASY_STREAK_MISSES
            : self::STREAK_MISSES;
        $lastRun = $outcomes->values()->take(-$needed);
        if ($lastRun->count() === $needed
            && $lastRun->every(fn ($o): bool => ! $o->is_correct)) {
            return ReteachSession::TRIGGER_STREAK;
        }

        return null;
    }

    /**
     * Her open re-teach on this module, if any. One she walked away from (no visit) for more than
     * ReteachSession::EXPIRY_DAYS is closed here, so it never blocks help again (LL-31).
     */
    public function activeSession(int $studentId, int $moduleId): ?ReteachSession
    {
        $session = ReteachSession::query()
            ->where('student_id', $studentId)
            ->where('module_id', $moduleId)
            ->whereNull('completed_at')
            ->whereNull('expired_at')
            ->latest('id')
            ->first();

        // Loop re-audit 2 (N12): counted from her LAST visit (any work on it touches the session),
        // not from when it began — a child who keeps coming back never has it closed under her.
        $lastSeen = $session?->updated_at ?? $session?->started_at;
        if ($session !== null && $lastSeen !== null
            && $lastSeen->lt(now()->subDays(ReteachSession::EXPIRY_DAYS))) {
            $session->update(['expired_at' => now()]);

            return null;
        }

        return $session;
    }

    /** She has worked back through the lesson part of her re-teach — the typed proof opens (LL-31). */
    public function markLessonDone(ReteachSession $session): void
    {
        if ($session->lesson_completed_at === null) {
            $session->update(['lesson_completed_at' => now()]);
        }
    }

    /** Begin (or return the open) re-teach session. */
    public function start(int $studentId, int $moduleId, string $trigger): ReteachSession
    {
        if (($existing = $this->activeSession($studentId, $moduleId)) !== null) {
            return $existing;
        }

        $session = ReteachSession::create([
            'student_id' => $studentId,
            'module_id' => $moduleId,
            'trigger' => $trigger,
            'started_at' => now(),
        ]);

        // QC-01: a re-teach starting realises LL-14 (two hard misses) or LL-22 (5-of-7).
        LearningEvent::record(
            $trigger === ReteachSession::TRIGGER_WINDOW ? 'LL-22' : 'LL-14',
            'reteach.started',
            ['module_id' => $moduleId, 'trigger' => $trigger],
            $studentId,
        );

        return $session;
    }

    /**
     * Record a correct proof answer. On reaching the target (LL-16/33) the session completes and
     * she goes back to practice on the rung she was on (LL-30).
     */
    public function recordCorrectProof(ReteachSession $session): ReteachSession
    {
        if ($session->isComplete()) {
            return $session;
        }

        $session->increment('correct_count');

        if ($session->correct_count >= ReteachSession::PROOF_TARGET) {
            $this->complete($session);
        }

        return $session->refresh();
    }

    /** End a re-teach that has no typed proof to give (no authored practice words) — never a dead end. */
    public function finishWithoutProof(ReteachSession $session): void
    {
        if (! $session->isComplete()) {
            $this->complete($session);
        }
    }

    private function complete(ReteachSession $session): void
    {
        $session->completed_at = now();
        $session->save();

        // LL-30: she goes back to the rung she left — never moved up just for finishing a re-teach
        // (she has just shown that rung was hard) — with a fresh streak to climb from.
        $progress = StudentProgress::firstOrNew([
            'student_id' => $session->student_id,
            'module_id' => $session->module_id,
        ]);
        $progress->status ??= 'needs_work';
        $progress->current_rung ??= 1;
        $progress->current_streak = 0;
        $progress->streak_question_ids = [];
        $progress->save();
    }

    /**
     * Resolved question outcomes for this module since her last completed re-teach, in order.
     *
     * @return Collection<int, PracticeAttempt>
     */
    private function resolvedOutcomes(int $studentId, int $moduleId): Collection
    {
        $since = $this->resetBoundary($studentId, $moduleId);

        return PracticeAttempt::query()
            ->where('student_id', $studentId)
            ->where('module_id', $moduleId)
            ->when($since !== null, fn ($q) => $q->where('created_at', '>', $since))
            ->where(function ($q) {
                $q->where('attempt', '>=', 2)
                    ->orWhere(fn ($q2) => $q2->where('attempt', 1)->where('is_correct', true));
            })
            ->orderBy('id')
            ->get(['id', 'difficulty', 'is_correct']);
    }

    /** When her last re-teach on this module ended — completed, or expired after she left it (LL-31). */
    public function resetBoundary(int $studentId, int $moduleId): ?Carbon
    {
        $completed = ReteachSession::query()
            ->where('student_id', $studentId)
            ->where('module_id', $moduleId)
            ->whereNotNull('completed_at')
            ->max('completed_at');
        $expired = ReteachSession::query()
            ->where('student_id', $studentId)
            ->where('module_id', $moduleId)
            ->whereNotNull('expired_at')
            ->max('expired_at');

        // LL-55: a help round without a re-teach (resting the level) also restarts the counters.
        $lastHelp = StudentProgress::query()
            ->where('student_id', $studentId)
            ->where('module_id', $moduleId)
            ->value('last_help_at');

        $latest = max((string) $completed, (string) $expired, (string) $lastHelp);

        return $latest === '' ? null : Carbon::parse($latest);
    }
}

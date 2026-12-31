<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaperAttempt;
use App\Models\StudentProgress;
use Illuminate\Support\Carbon;

/**
 * PB-20..23 — exam-grade mastery. After a level is conquered in the learning loop, three real SEA
 * questions decide whether it is "exam-ready". Readiness lasts 14 days (the loop's maintenance
 * window), then the check is due again. Purely additive: it never takes a star away.
 */
class ExamReadiness
{
    /** PB-23: exam-readiness lasts as long as a mastered level's maintenance window. */
    public const VALID_DAYS = StudentProgress::MAINTENANCE_DAYS;

    public const LOCKED = 'locked';

    public const DUE = 'due';

    public const READY = 'ready';

    public const NONE = 'none';

    public function __construct(private SeaQuestionPool $pool) {}

    /**
     * The level's exam check as the child should see it.
     *
     * @return array{status: string, ready_until: ?Carbon, missed: bool, open_attempt_id: ?int, question_count: int}
     */
    public function forModule(int $studentId, int $moduleId): array
    {
        $ids = $this->pool->forModule($moduleId)->where('answer_type', '!=', 'open_rubric')->pluck('id')->map(fn ($id): int => (int) $id)->all();
        // RQ-04: only questions she is ready for — every objective they test taught by a level she has conquered.
        $count = app(SeaReadiness::class)->statusOf($studentId, $ids)['ready'];
        $progress = StudentProgress::query()->where('student_id', $studentId)->where('module_id', $moduleId)->first();
        $openAttempt = PastPaperAttempt::query()
            ->where('student_id', $studentId)
            ->where('syllabus_module_id', $moduleId)
            ->where('mode', PastPaperAttempt::MODE_CHECK)
            ->whereNull('submitted_at')
            ->value('id');

        $status = match (true) {
            $ids === [] => self::NONE,
            $progress === null || ! $progress->keepsStar() => self::LOCKED,
            $count === 0 => self::NONE,
            $this->isReady($progress) => self::READY,
            default => self::DUE,
        };

        return [
            'status' => $status,
            'ready_until' => $progress?->exam_ready_at?->copy()->addDays(self::VALID_DAYS),
            'missed' => $status === self::DUE && $progress?->exam_check_missed_at !== null
                && ($progress->exam_ready_at === null || $progress->exam_check_missed_at->gt($progress->exam_ready_at)),
            'open_attempt_id' => $openAttempt,
            'question_count' => $count,
        ];
    }

    /** PB-21/22: record a finished check. A miss never touches the star. */
    public function record(int $studentId, int $moduleId, bool $passed): void
    {
        $progress = StudentProgress::query()->where('student_id', $studentId)->where('module_id', $moduleId)->first();
        if ($progress === null) {
            return;
        }

        $progress->forceFill($passed ? ['exam_ready_at' => now()] : ['exam_check_missed_at' => now()])->save();
    }

    public function isReady(StudentProgress $progress): bool
    {
        return $progress->exam_ready_at !== null
            && $progress->exam_ready_at->copy()->addDays(self::VALID_DAYS)->isFuture();
    }
}

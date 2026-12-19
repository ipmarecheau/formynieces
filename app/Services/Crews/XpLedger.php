<?php

namespace App\Services\Crews;

use App\Models\ClassAttendance;
use App\Models\ExamDrillAttempt;
use App\Models\HomeworkSubmission;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\StudentProgress;
use App\Models\XpEvent;

/**
 * XP-10 — XP rewards effort across the whole study loop and only ever rises. Each action pays
 * once: introducing a topic, answering a question, mastering a topic, attending class, handing
 * in homework and finishing an exam drill. XP ranks effort, never accuracy (CL-09 keeps quiz
 * answers private), so a wrong answer earns the same as a right one.
 */
class XpLedger
{
    /** @var array<string, int> */
    public const POINTS = [
        'introduce' => 20,
        'answer' => 2,
        'mastery' => 50,
        'class' => 30,
        'homework' => 25,
        'drill' => 40,
        'welcome' => 50, // OV-09: the day-one treasure chest, once
    ];

    /**
     * TC-01 — the reward moments that pop a treasure chest, with what the child did. The +2 for
     * each answer is left out, or the chest would pop all the time.
     *
     * @var array<string, string>
     */
    public const CHEST_REASONS = [
        'introduce' => 'You finished a lesson',
        'mastery' => 'You learned a new level',   // audit v2 #13: clearing Tricky makes it Learned; the re-check makes it Mastered
        'class' => 'You came to class',
        'homework' => 'You handed in your homework',
        'drill' => 'You finished an exam drill',
    ];

    /** Award XP once for one action. Returns false when it was already awarded. */
    public function award(int $studentId, string $source, string $reference): bool
    {
        $event = XpEvent::firstOrCreate(
            ['student_id' => $studentId, 'source' => $source, 'reference' => $reference],
            ['points' => self::POINTS[$source], 'awarded_on' => now()->setTimezone(config('app.timezone'))->toDateString()],
        );

        return $event->wasRecentlyCreated;
    }

    /** Listens for the actions the app already records, so no feature has to remember XP. */
    public static function listen(): void
    {
        $ledger = fn (): self => app(self::class);

        PracticeAttempt::created(fn (PracticeAttempt $a) => $ledger()->award($a->student_id, 'answer', "attempt:{$a->id}"));

        ModuleStageCompletion::created(function (ModuleStageCompletion $c) use ($ledger): void {
            if ($c->stage === ModuleStageCompletion::STAGE_LESSON) {
                $ledger()->award($c->student_id, 'introduce', "module:{$c->module_id}");
            }
        });

        StudentProgress::saved(function (StudentProgress $p) use ($ledger): void {
            if ($p->status === 'mastered' && ($p->wasRecentlyCreated || $p->wasChanged('status'))) {
                $ledger()->award($p->student_id, 'mastery', "module:{$p->module_id}");
            }
        });

        ClassAttendance::created(fn (ClassAttendance $a) => $ledger()->award($a->student_id, 'class', "session:{$a->class_session_id}"));

        HomeworkSubmission::saved(function (HomeworkSubmission $s) use ($ledger): void {
            if ($s->submitted_at !== null && $s->wasChanged('submitted_at')) {
                $ledger()->award($s->student_id, 'homework', "submission:{$s->id}");
            }
        });

        ExamDrillAttempt::saved(function (ExamDrillAttempt $a) use ($ledger): void {
            if ($a->finished_at !== null && $a->wasChanged('finished_at')) {
                $ledger()->award($a->student_id, 'drill', "drill:{$a->exam_drill_id}");
            }
        });
    }
}

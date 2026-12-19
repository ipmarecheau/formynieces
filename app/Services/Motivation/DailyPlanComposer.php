<?php

namespace App\Services\Motivation;

use App\Models\DailyPlan;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\ReadingPassage;
use App\Models\StudentProgress;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingPrompt;
use App\Services\Practice\DailyMission;
use App\Services\Reading\DailyReadingService;
use Illuminate\Support\Carbon;

/**
 * DailyPlanComposer — builds the day's Captain's Brief: the minimum duties a
 * student must cover today, as done/not-done flags (CO-02..09).
 *
 * Weekdays: vocabulary + reading + map progress, plus writing on Mon/Wed/Fri.
 * Weekends: shore leave (nothing required) when she is on pace, or a bounded,
 * kind catch-up (no writing) when she has fallen behind this week's target.
 *
 * The map thread is satisfied live by a stage finished today (CO-22); the reading,
 * vocabulary, and writing threads carry a flag their engines flip as they land
 * (and can be flipped directly via markDuty in the meantime).
 */
class DailyPlanComposer
{
    /** The threads always required on a study day. The Morning Tide is one duty
     *  covering reading + vocabulary (DR/DV presented as a single ritual). */
    private const WEEKDAY_DUTIES = ['morning_tide', 'map'];

    /** ISO weekdays that carry a writing duty: every school day, Monday to Friday (WR-06). */
    public const WRITING_DAYS = [1, 2, 3, 4, 5];

    public function __construct(private readonly DailyReadingService $reading) {}

    /**
     * Compose (or refresh) the day's plan for a student, persisting it.
     */
    public function forDay(int $studentId, ?Carbon $on = null): DailyPlan
    {
        $on ??= Carbon::today();

        $isWritingDay = in_array($on->dayOfWeekIso, self::WRITING_DAYS, true);
        $required = $this->requiredDuties($studentId, $on, $isWritingDay);

        $plan = DailyPlan::firstOrNew([
            'student_id' => $studentId,
            'date' => $on->toDateString(),
        ]);

        $existing = $plan->duties ?? [];
        $duties = [];
        foreach ($required as $key) {
            $duties[$key] = $existing[$key] ?? false;
        }

        // CO-22: the map thread checks off live once she finishes a stage today.
        if (array_key_exists('map', $duties) && $this->hasMapActivity($studentId, $on)) {
            $duties['map'] = true;
        }

        $plan->is_writing_day = $isWritingDay;
        $plan->duties = $duties;
        $plan->save();

        return $plan->fresh();
    }

    /**
     * CO-02 (task list) — today's specific lessons to finish, drawn from this
     * week's exam-pacing targets. Each is a topic the child should complete to
     * stay on pace; it checks off when the module is mastered. Child-layer only:
     * a topic name and its done flag, never a pace number or deadline.
     *
     * @return list<array{module_id:int, subject:string, topic:string, done:bool, url:string}>
     */
    public function todaysLessonTasks(int $studentId, ?Carbon $on = null): array
    {
        $on ??= Carbon::today();
        $weekStart = $on->copy()->startOfWeek()->toDateString();

        return WeeklyTarget::with('module')
            ->where('student_id', $studentId)
            ->where('week_start_date', $weekStart)
            ->get()
            ->filter(fn (WeeklyTarget $t) => $t->module !== null)
            ->sortBy(fn (WeeklyTarget $t) => $t->state() === 'completed') // unfinished first
            ->map(fn (WeeklyTarget $t) => [
                'module_id' => $t->module_id,
                'subject' => $t->module->subject,
                'topic' => $t->module->topic,
                'done' => $t->state() === 'completed',
                'url' => route('practice.enter', $t->module_id),
            ])
            ->values()
            ->all();
    }

    /**
     * Refresh an existing plan's live duties without rebuilding it (week-sim audit W2/W3): the
     * map ticks when she has finished a stage today (CO-22), and an undone Morning Tide is stood
     * down when there is nothing left for her to read. Other duties are left exactly as they are.
     */
    public function refreshLiveDuties(DailyPlan $plan, Carbon $on): DailyPlan
    {
        $duties = $plan->duties ?? [];

        if (($duties['map'] ?? null) === false && $this->hasMapActivity((int) $plan->student_id, $on)) {
            $duties['map'] = true;
        }

        if (($duties['morning_tide'] ?? null) === false && $this->withoutUnreadableTide(['morning_tide'], (int) $plan->student_id, $on) === []) {
            unset($duties['morning_tide']);
        }

        if ($duties !== ($plan->duties ?? [])) {
            $plan->duties = $duties;
            $plan->save();
        }

        return $plan;
    }

    /**
     * Mark a single duty done for the day (used by a thread's engine, or the
     * sidebar for threads whose engines are not yet built).
     */
    public function markDuty(int $studentId, string $duty, ?Carbon $on = null): DailyPlan
    {
        $on ??= Carbon::today();
        $plan = $this->forDay($studentId, $on);

        $duties = $plan->duties;
        if (array_key_exists($duty, $duties)) {
            $duties[$duty] = true;
            $plan->duties = $duties;
            $plan->save();
        }

        return $plan->fresh();
    }

    /**
     * The duty keys required today.
     *
     * @return list<string>
     */
    private function requiredDuties(int $studentId, Carbon $on, bool $isWritingDay): array
    {
        if ($on->isWeekend()) {
            // Shore leave when on pace (CO-08); bounded catch-up when behind (CO-09).
            // Weekends never carry a writing duty (WR-06).
            return $this->isOnPace($studentId, $on) ? [] : $this->withoutUnreadableTide(self::WEEKDAY_DUTIES, $studentId, $on);
        }

        $duties = $this->withoutUnreadableTide(self::WEEKDAY_DUTIES, $studentId, $on);
        // WR-08: writing is a duty (and the map gate) only when a prompt actually
        // exists this week. With no prompt, writing is stood down so she is never
        // stranded behind an impossible task.
        if ($isWritingDay && WritingPrompt::forWeek($on) !== null) {
            $duties[] = 'writing';
        }

        return $duties;
    }

    /**
     * Week-sim audit W2: the Morning Tide is stood down for the day (like writing under WR-08)
     * when she has read every passage in the pool, so Orders never lists a job she cannot do and
     * the day can still be completed. (With no reading pool installed at all — a fresh install —
     * nothing is stood down: that is missing content to fix, not her situation.)
     *
     * @param  list<string>  $duties
     * @return list<string>
     */
    private function withoutUnreadableTide(array $duties, int $studentId, Carbon $on): array
    {
        $student = User::find($studentId);

        if ($student === null || ! ReadingPassage::where('is_active', true)->exists() || $this->reading->hasReadingFor($student, $on)) {
            return $duties;
        }

        return array_values(array_diff($duties, ['morning_tide']));
    }

    /**
     * On pace = every module in this week's target is mastered (SE-04). No target
     * this week means nothing is due, which is on pace. Guardian-layer truth; the
     * child only ever meets it as weekend rest, never as a deficit.
     */
    public function isOnPace(int $studentId, Carbon $on): bool
    {
        $weekStart = $on->copy()->startOfWeek()->toDateString();

        $targets = WeeklyTarget::query()
            ->where('student_id', $studentId)
            ->where('week_start_date', $weekStart)
            ->get();

        if ($targets->isEmpty()) {
            return true;
        }

        foreach ($targets as $target) {
            if ($target->state() !== 'completed') {
                return false;
            }
        }

        return true;
    }

    /** CO-22: how many answers in one day count as a finished practice set. */
    public const PRACTICE_SET = 5;

    /**
     * CO-22 — the map order ticks when she has finished a stage today (the quick check, a
     * lesson, the worked examples, a practice set of answers, or mastering a level), never
     * after a single answer.
     */
    public function hasMapActivity(int $studentId, Carbon $on): bool
    {
        $day = $on->toDateString();

        // Audit v2 #4: one finish line. Once today's mission exists (the map order opens it), "Sail the
        // map" means the mission is complete — not any stage or five answers before its re-check and mix.
        $mission = DailyPlan::where('student_id', $studentId)->where('date', $day)->value('mission');
        if (is_string($mission)) {
            $mission = json_decode($mission, true);
        }
        if (is_array($mission)) {
            return app(DailyMission::class)->isComplete($studentId, $mission, $on);
        }

        if (ModuleStageCompletion::where('student_id', $studentId)->whereDate('created_at', $day)->exists()) {
            return true;
        }

        // Mastered by her own work today (mastered_at) — never a level the placement quiz marked
        // known, which would tick the map before she has sailed anything (week-sim audit W11).
        if (StudentProgress::where('student_id', $studentId)->where('status', 'mastered')->whereDate('mastered_at', $day)->exists()) {
            return true;
        }

        return PracticeAttempt::query()
            ->where('student_id', $studentId)
            ->whereDate('created_at', $day)
            ->count() >= self::PRACTICE_SET;
    }
}

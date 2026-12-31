<?php

declare(strict_types=1);

namespace App\Services\Pacing;

use App\Models\PastPaperQuestion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Notifications\SprintCompletedNotification;
use App\Support\PacingConfig;
use DomainException;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * SS-01..12 — the SEA Sprint. A sprint is a subset of the syllabus she has not conquered yet: each
 * subject gets a quota by its share of the paper (50/30/20), filled with that subject's best topics
 * by exam yield × weakness, each brought in WITH its unmastered prerequisite topics. The mastery
 * standard never changes — a sprint only narrows WHICH levels she is set, and opens the islands that
 * hold them (AdventureMapBuilder). When every sprint topic is conquered she goes back to the full
 * syllabus and her grown-up is told (SS-08).
 *
 * Exam yield (SS-03) is a module's share of a typical paper's weight, split inside its subject by the
 * past-paper marks mapped to modules once there are enough of them, else by configured weights, else
 * evenly. Every setter (guardian, admin, teacher) goes through choose().
 */
final class SprintPlanner
{
    /** @var array<string, mixed> per-request readings (M-4) */
    private array $memo = [];

    public function __construct(
        private readonly PaceCalculator $pace,
        private readonly PacingClock $clock,
        private readonly PacingConfig $settings,
    ) {}

    /** @return array<int, int> the writing modules (config, from MasteryInference::WRITING_NODES) */
    public function writingModuleIds(): array
    {
        return array_map('intval', (array) config('pacing.writing_module_ids', []));
    }

    /** @return array<string, float> paper weight per subject group (Math / ELA / Writing) */
    public function paperWeights(): array
    {
        return collect(['Math', 'ELA', 'Writing'])
            ->mapWithKeys(fn (string $group): array => [$group => $this->settings->float("paper_weights.{$group}", 0)])
            ->all();
    }

    /**
     * Each module's exam yield: its share (0–100) of a typical paper's weight. Sums to ~100.
     *
     * @return array<int, float>
     */
    public function yieldByModule(): array
    {
        return $this->memo['yield:'.$this->marksFingerprint()] ??= $this->computeYieldByModule();
    }

    /**
     * @return array<int, float>
     */
    private function computeYieldByModule(): array
    {
        $modules = SyllabusModule::query()->get(['id', 'subject']);
        $weights = $this->paperWeights();
        $marks = $this->mappedMarks();
        $configured = collect((array) config('pacing.module_yield', []))->map(fn ($w): float => (float) $w);
        $minMarks = $this->settings->float('min_mapped_marks', 40);

        $yield = [];
        foreach ($modules->groupBy(fn (SyllabusModule $m): string => $this->groupOf($m)) as $group => $members) {
            $weight = (float) ($weights[$group] ?? 0);
            $ids = $members->pluck('id')->map(fn ($id): int => (int) $id);

            $groupMarks = $ids->mapWithKeys(fn (int $id): array => [$id => $marks->get($id, 0.0)]);
            $groupConfigured = $ids->mapWithKeys(fn (int $id): array => [$id => $configured->get($id, 0.0)]);

            $basis = match (true) {
                $groupMarks->sum() >= $minMarks => $groupMarks,
                $groupConfigured->sum() > 0 => $groupConfigured,
                default => $ids->mapWithKeys(fn (int $id): array => [$id => 1.0]),
            };

            $total = max(0.0001, $basis->sum());
            foreach ($basis as $id => $share) {
                $yield[$id] = round($weight * $share / $total, 4);
            }
        }

        return $yield;
    }

    /** SS-06: whether enough past-paper marks are mapped to modules to quote a paper share. */
    public function canQuotePaperShare(): bool
    {
        return $this->mappedMarks()->sum() >= $this->settings->float('share_display_min_marks', 150);
    }

    /**
     * The modules she has not conquered, best first within the whole syllabus: exam yield × weakness,
     * then curriculum order.
     *
     * @return Collection<int, array{module_id:int, group:string, yield:float, weakness:float, score:float, order:int}>
     */
    public function ranked(User $student): Collection
    {
        $yield = $this->yieldByModule();
        $statuses = StudentProgress::where('student_id', $student->id)->pluck('status', 'module_id');
        $weakness = (array) config('pacing.weakness', []);

        return SyllabusModule::query()->orderBy('sequence_order')->get(['id', 'subject', 'sequence_order'])
            ->reject(fn (SyllabusModule $m): bool => in_array($statuses->get($m->id), StudentProgress::CONQUERED_STATUSES, true))
            ->map(function (SyllabusModule $m) use ($yield, $statuses, $weakness): array {
                $status = $statuses->get($m->id) ?? 'not_started';
                $weak = (float) ($weakness[$status] ?? $weakness['not_started'] ?? 0.8);
                $y = (float) ($yield[$m->id] ?? 0.0);

                return ['module_id' => (int) $m->id, 'group' => $this->groupOf($m), 'yield' => $y, 'weakness' => $weak, 'score' => $y * $weak, 'order' => (int) $m->sequence_order];
            })
            ->sort(fn (array $a, array $b): int => [$b['score'], $a['order']] <=> [$a['score'], $b['order']])
            ->values();
    }

    /**
     * SS-02/SS-10: the sprint's topics, in curriculum order. Each subject group gets a quota by paper
     * weight (unfilled quota passes to the others), filled with its best-ranked topics, each joined
     * by its unmastered prerequisites (she meets them first: the result is in curriculum order).
     *
     * @return array<int, int>
     */
    public function select(User $student, string $mode): array
    {
        $size = $this->settings->int("sprints.{$mode}.topics", 0);
        $ranked = $this->ranked($student);
        $byGroup = $ranked->groupBy('group');
        $quotas = $this->quotas($size, $byGroup->map->count()->all());
        $unmastered = $ranked->pluck('module_id')->flip();
        $prereqs = $this->prerequisiteMap();
        $groupOf = $ranked->pluck('group', 'module_id')->all();

        $picked = [];
        foreach ($quotas as $group => $quota) {
            $count = 0;
            foreach ($byGroup->get($group, collect()) as $row) {
                if ($count >= $quota) {
                    break;
                }

                // The topic itself first, then the topics it builds on, nearest first, while the
                // quota lasts — a long prerequisite chain never crowds out the topic that earned the pick.
                // Prerequisites count within the same subject group, so each subject keeps its share.
                $sameGroup = array_filter(array_reverse($this->prerequisitesOf($row['module_id'], $prereqs, $unmastered)), fn (int $id): bool => ($groupOf[$id] ?? null) === $group);
                foreach ([$row['module_id'], ...$sameGroup] as $id) {
                    if ($count >= $quota) {
                        break;
                    }
                    if (! isset($picked[$id])) {
                        $picked[$id] = true;
                        $count++;
                    }
                }
            }
        }

        return SyllabusModule::query()->whereIn('id', array_keys($picked))->orderBy('sequence_order')->pluck('id')
            ->map(fn ($id): int => (int) $id)->all();
    }

    /**
     * SS-09: whether a plan may be chosen for her now.
     *
     * @return array{eligible: bool, reason: ?string}
     */
    public function eligibility(User $student, string $mode): array
    {
        if ($mode === StudentJourney::PLAN_STANDARD) {
            return ['eligible' => true, 'reason' => null];
        }

        if (! in_array($mode, StudentJourney::PLAN_MODES, true) || ! $this->settings->bool('sprints_enabled', false)) {
            return ['eligible' => false, 'reason' => 'Sprints are not available right now.'];
        }

        if (! StudentJourney::where('student_id', $student->id)->exists()) {
            return ['eligible' => false, 'reason' => 'Available once the placement check is done.'];
        }

        $weeksLeft = $this->clock->weeksLeft($student);
        $window = $this->settings->int("sprints.{$mode}.eligible_weeks", 0);

        if ($weeksLeft === null) {
            return ['eligible' => false, 'reason' => 'The exam date on file has passed.'];
        }

        if ($weeksLeft > $window) {
            return ['eligible' => false, 'reason' => "Available from {$window} weeks before the exam."];
        }

        // SS-14: once the 1-month sprint's window applies, a 3-month sprint no longer fits — only the
        // 1-month sprint can be chosen.
        $oneMonth = $this->settings->int('sprints.'.StudentJourney::PLAN_SPRINT_1M.'.eligible_weeks', 6);
        if ($mode === StudentJourney::PLAN_SPRINT_3M && $weeksLeft <= $oneMonth) {
            return ['eligible' => false, 'reason' => 'Too close to the exam for 3 months — the 1-month sprint fits.'];
        }

        return ['eligible' => true, 'reason' => null];
    }

    /**
     * SS-01/M1: set the child's plan mode, snapshot the sprint's topics, and re-plan her weeks. One
     * transaction; choosing the plan she is already on is a no-op (unless $regenerate). Levels she
     * has started this week always stay; untouched ones outside the new plan leave this and later
     * weeks, then the rollover refills them (a re-plan: no streak change, no pace email).
     *
     * @throws DomainException when the plan is not open to her (SS-09)
     */
    public function choose(User $student, string $mode, ?User $actor = null, bool $regenerate = false): StudentJourney
    {
        $eligibility = $this->eligibility($student, $mode);
        if (! $eligibility['eligible']) {
            throw new DomainException((string) $eligibility['reason']);
        }

        $changed = DB::transaction(function () use ($student, $mode, $actor, $regenerate): bool {
            $journey = StudentJourney::where('student_id', $student->id)->lockForUpdate()->firstOrFail();

            if ($journey->plan_mode === $mode && ! $regenerate) {
                return false;
            }

            $sprintIds = $mode === StudentJourney::PLAN_STANDARD ? null : $this->select($student, $mode);

            $journey->plan_mode = $mode;
            $journey->sprint_module_ids = $sprintIds;
            $journey->sprint_started_at = $sprintIds === null ? null : Carbon::today()->toDateString();
            $journey->sprint_completed_at = null;
            $journey->plan_changed_by = $actor?->id;
            $journey->plan_changed_at = now();
            if ($sprintIds !== null) {
                // A-1: choosing a sprint IS the "narrow the focus" answer — the note is cleared and
                // put away like any other answer.
                $journey->pace_gap_flagged = false;
                $journey->pace_gap_choice = StudentJourney::GAP_NARROW_FOCUS;
                $journey->pace_gap_choice_at = now();
            }
            $journey->save();

            if ($sprintIds !== null) {
                WeeklyTarget::where('student_id', $student->id)
                    ->where('week_start_date', '>=', Carbon::today()->startOfWeek()->toDateString())
                    ->whereNotIn('module_id', $sprintIds)
                    ->get()
                    ->filter(fn (WeeklyTarget $target): bool => $target->state() === 'not_started')
                    ->each(fn (WeeklyTarget $target) => $target->delete());
            }

            return true;
        });

        $this->pace->forget();

        if ($changed) {
            app(WeeklyRollover::class)->runFor($student->fresh(), null, replan: true);
        }

        return StudentJourney::where('student_id', $student->id)->firstOrFail();
    }

    /**
     * L-1: right after a level is mastered — a sprint finished mid-week falls back to the full
     * syllabus at once, and her week is refilled from it.
     */
    public function afterMastery(int $studentId): void
    {
        $student = User::find($studentId);

        if ($student !== null && $this->finishIfComplete($student)) {
            app(WeeklyRollover::class)->runFor($student->fresh(), null, replan: true);
        }
    }

    /** L-2: once the exam date has passed, a sprint plan goes back to the full syllabus (no email). */
    public function endIfExamPassed(User $student, ?Carbon $now = null): bool
    {
        $journey = StudentJourney::where('student_id', $student->id)->first();

        if ($journey === null || ! $journey->isSprint() || $journey->exam_date === null
            || ! $journey->exam_date->copy()->startOfDay()->lt(($now ?? Carbon::today())->copy()->startOfDay())) {
            return false;
        }

        $journey->plan_mode = StudentJourney::PLAN_STANDARD;
        $journey->sprint_module_ids = null;
        $journey->sprint_started_at = null;
        $journey->save();
        $this->pace->forget();

        return true;
    }

    /**
     * SS-08: when every sprint topic is conquered, she goes back to the full syllabus and her grown-up
     * is emailed. True when it happened now.
     */
    public function finishIfComplete(User $student): bool
    {
        $journey = StudentJourney::where('student_id', $student->id)->first();
        $sprintIds = $journey?->sprintModuleIds();

        if ($sprintIds === null) {
            return false;
        }

        $conquered = StudentProgress::where('student_id', $student->id)
            ->whereIn('module_id', $sprintIds)
            ->whereIn('status', StudentProgress::CONQUERED_STATUSES)
            ->count();

        if ($conquered < count($sprintIds)) {
            return false;
        }

        $finished = $journey->plan_mode;
        $journey->plan_mode = StudentJourney::PLAN_STANDARD;
        $journey->sprint_module_ids = null;
        $journey->sprint_started_at = null;
        $journey->sprint_completed_at = now();
        $journey->save();
        $this->pace->forget();

        if ($student->parent_id !== null) {
            User::find($student->parent_id)?->notify(new SprintCompletedNotification($student, (string) config("pacing.sprints.{$finished}.label", 'sprint')));
        }

        return true;
    }

    /**
     * SS-06/H2: the honest readiness forecast for a plan mode — a RANGE of topics from her real pace
     * (or, with under 3 weeks of history, what her study time fits); the full plan in syllabus order,
     * a sprint in its own order. The paper share only once enough marks are mapped. Never a score.
     *
     * @return array{mode:string, label:string, passed:bool, eligible:bool, reason:?string, weeks:int, minutes_per_day:int, low:int, high:int, pool:int, already:int, basis:string, paper_share:?int, needed:float}|null
     */
    /** P3: can any sprint be chosen for this child right now? (Only then is a sprint offered.) */
    public function canSprint(User $student): bool
    {
        foreach ([StudentJourney::PLAN_SPRINT_3M, StudentJourney::PLAN_SPRINT_1M] as $mode) {
            if ($this->eligibility($student, $mode)['eligible']) {
                return true;
            }
        }

        return false;
    }

    public function forecast(User $student, string $mode): ?array
    {
        $journey = StudentJourney::where('student_id', $student->id)->first();
        $reading = $this->pace->calculate($student);

        if ($journey === null || $reading === null) {
            return null;
        }

        $label = $mode === StudentJourney::PLAN_STANDARD ? 'Full syllabus' : (string) config("pacing.sprints.{$mode}.label");
        $eligibility = $this->eligibility($student, $mode);
        $base = ['mode' => $mode, 'label' => $label, 'passed' => (bool) $reading['exam_passed']] + $eligibility;

        // B5 / M-4: nothing to forecast after the exam, and no pool is worked out for a plan she
        // can't choose now (only its reason is shown) — unless it is already her plan.
        if ($reading['exam_passed'] || (! $eligibility['eligible'] && $journey->plan_mode !== $mode)) {
            return $base + ['weeks' => 0, 'minutes_per_day' => 0, 'low' => 0, 'high' => 0, 'pool' => 0, 'already' => 0, 'basis' => 'none', 'paper_share' => null, 'needed' => 0.0];
        }

        $weeksLeft = (int) $reading['weeks_left'];
        $planWeeks = $mode === StudentJourney::PLAN_STANDARD
            ? $weeksLeft
            : min($weeksLeft, $this->settings->int("sprints.{$mode}.weeks", $weeksLeft));
        $teaching = max(1, $planWeeks - $this->settings->int("buffer_weeks.{$mode}", 2));
        $minutes = $this->pace->dailyMinutes($journey);
        $timeRate = $this->pace->timeCeiling($minutes);
        $maxWeekly = $mode === StudentJourney::PLAN_STANDARD ? null : $this->settings->get("sprints.{$mode}.max_weekly");
        if ($maxWeekly !== null && (int) $maxWeekly > 0) {
            $timeRate = min($timeRate, (int) $maxWeekly);
        }

        // The pool she would work through, in the order she would meet it.
        $pool = $mode === StudentJourney::PLAN_STANDARD
            ? $this->ranked($student)->sortBy('order')->values()
            : $this->ranked($student)->whereIn('module_id', $this->select($student, $mode))->sortBy('order')->values();

        $usesPace = $reading['enough_history'] && $reading['actual_pace'] > 0;
        $rate = $usesPace ? min((float) $reading['actual_pace'], (float) $timeRate) : (float) $timeRate;
        $low = (int) min($pool->count(), floor($rate * $teaching * ($usesPace ? 0.8 : 0.6)));
        $high = (int) min($pool->count(), ceil($rate * $teaching * ($usesPace ? 1.2 : 1.0)));

        $yield = $this->yieldByModule();
        $conquered = StudentProgress::where('student_id', $student->id)->whereIn('status', StudentProgress::CONQUERED_STATUSES)
            ->pluck('module_id')->map(fn ($id): int => (int) $id);
        $share = null;
        if ($this->canQuotePaperShare()) {
            $already = $conquered->sum(fn (int $id): float => (float) ($yield[$id] ?? 0.0));
            $share = (int) (round(min(100, $already + $pool->take($low)->sum('yield')) / 5) * 5);
        }

        return $base + [
            'weeks' => $planWeeks,
            'minutes_per_day' => $minutes,
            'low' => $low,
            'high' => max($low, $high),
            'pool' => $pool->count(),
            'already' => $conquered->count(),
            'basis' => $usesPace ? 'pace' : 'time',
            'paper_share' => $share,
            // Polish pass: the weekly pace that would cover the whole pool in the teaching weeks.
            'needed' => round($pool->count() / $teaching, 1),
        ];
    }

    /**
     * Split $size across groups by paper weight (largest remainder), never more than a group has;
     * what a group can't use passes to the others.
     *
     * @param  array<string, int>  $available
     * @return array<string, int>
     */
    private function quotas(int $size, array $available): array
    {
        $weights = array_intersect_key($this->paperWeights(), $available);
        $quotas = array_fill_keys(array_keys($weights), 0);
        $left = min($size, array_sum($available));

        while ($left > 0) {
            $open = array_filter($weights, fn ($w, string $g): bool => $w > 0 && $quotas[$g] < $available[$g], ARRAY_FILTER_USE_BOTH);
            if ($open === []) {
                $open = array_filter($available, fn (int $n, string $g): bool => $quotas[$g] < $n, ARRAY_FILTER_USE_BOTH);
                if ($open === []) {
                    break;
                }
                $open = array_map(fn (): float => 1.0, $open);
            }

            $total = array_sum($open);
            $shares = [];
            foreach ($open as $group => $weight) {
                $shares[$group] = $left * $weight / $total;
            }

            $given = 0;
            foreach ($shares as $group => $share) {
                $add = min((int) floor($share), $available[$group] - $quotas[$group]);
                $quotas[$group] += $add;
                $given += $add;
            }

            if ($given === 0) {
                arsort($shares);
                $group = array_key_first(array_filter($shares, fn ($s, string $g): bool => $quotas[$g] < $available[$g], ARRAY_FILTER_USE_BOTH));
                $quotas[$group]++;
                $given = 1;
            }

            $left -= $given;
        }

        return $quotas;
    }

    /**
     * Unmastered prerequisites of a module, deepest first. Uses module_prerequisites; with no
     * prerequisite data at all, the previous topic in the same subject and strand stands in.
     *
     * @param  array<int, array<int, int>>  $map
     * @param  Collection<int, int>  $unmastered  module id => position (flipped)
     * @return array<int, int>
     */
    private function prerequisitesOf(int $moduleId, array $map, Collection $unmastered, int $depth = 0): array
    {
        if ($depth > 6) {
            return [];
        }

        $found = [];
        foreach ($map[$moduleId] ?? [] as $prereq) {
            if (! $unmastered->has($prereq)) {
                continue;
            }
            foreach ([...$this->prerequisitesOf($prereq, $map, $unmastered, $depth + 1), $prereq] as $id) {
                $found[$id] = $id;
            }
        }

        return array_values($found);
    }

    /** @return array<int, array<int, int>> module id => its direct prerequisite ids */
    private function prerequisiteMap(): array
    {
        $edges = DB::table('module_prerequisites')->get(['module_id', 'prerequisite_module_id']);

        if ($edges->isNotEmpty()) {
            return $edges->groupBy('module_id')
                ->map(fn ($rows): array => $rows->pluck('prerequisite_module_id')->map(fn ($id): int => (int) $id)->all())
                ->all();
        }

        // Proxy: the previous topic in the same subject and strand ("Number: …" before "Number: …").
        $map = [];
        SyllabusModule::query()->orderBy('sequence_order')->get(['id', 'subject', 'topic'])
            ->groupBy(fn (SyllabusModule $m): string => $m->subject.'|'.strtok((string) $m->topic, ':'))
            ->each(function (Collection $strand) use (&$map): void {
                $previous = null;
                foreach ($strand as $module) {
                    if ($previous !== null) {
                        $map[(int) $module->id] = [(int) $previous];
                    }
                    $previous = $module->id;
                }
            });

        return $map;
    }

    /** M-4: the mapped marks change rarely — this cheap fingerprint keys the per-request memo. */
    private function marksFingerprint(): string
    {
        return PastPaperQuestion::query()->count().'|'.PastPaperQuestion::query()->max('updated_at').'|'.SyllabusModule::query()->count()
            .'|'.md5((string) json_encode([$this->paperWeights(), config('pacing.module_yield'), config('pacing.writing_module_ids'), $this->settings->get('min_mapped_marks')]));
    }

    /** @return Collection<int, float> approved, live past-paper marks per module */
    private function mappedMarks(): Collection
    {
        return $this->memo['marks:'.$this->marksFingerprint()] ??= $this->queryMappedMarks();
    }

    /** @return Collection<int, float> */
    private function queryMappedMarks(): Collection
    {
        return PastPaperQuestion::query()
            ->whereNotNull('syllabus_module_id')
            ->where('is_withdrawn', false)
            ->where('qc_status', 'approved')
            ->selectRaw('syllabus_module_id, sum(marks) as total')
            ->groupBy('syllabus_module_id')
            ->pluck('total', 'syllabus_module_id')
            ->map(fn ($total): float => (float) $total);
    }

    private function groupOf(SyllabusModule $module): string
    {
        return in_array((int) $module->id, $this->writingModuleIds(), true) ? 'Writing' : (string) $module->subject;
    }
}

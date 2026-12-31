<?php

declare(strict_types=1);

namespace App\Services\Pacing;

use App\Models\Lesson;
use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Support\VoyageIslands;

/**
 * AdventureMapBuilder — the syllabus adventure map, the Voyage (AM).
 *
 * A trail of 13 painted islands. The full syllabus (curriculum order) is
 * balance-chunked across the island stops, and islands are conquered in order:
 * island N unlocks once island N-1 is fully mastered. Island state is earned,
 * never scheduled, and the map carries no pace, percentage, or deficit
 * information — that lives only in the guardian's exam-agent views.
 */
final class AdventureMapBuilder
{
    /**
     * The Voyage overworld — the 13 painted islands of the sea map.
     *
     * The full syllabus (ordered by sequence_order) is balance-chunked across
     * the 13 island stops, so every island holds a contiguous run of ~7 modules
     * and the trail follows the true curriculum order. Islands are gated kindly
     * and sequentially: island N unlocks once island N-1 is fully conquered.
     * A "conquered" module is one directly mastered, or mastered and now due a polish (mastered_review).
     * SS-05: on a SEA Sprint, an island holding one of her sprint topics is open too (the sprint
     * route); each level says whether it is a sprint topic.
     *
     * @return array<int, array{
     *     slug:string, name:string, icon:string, x:float, y:float,
     *     conquered:int, total:int, state:string, current:bool,
     *     levels: array<int, array{id:int, topic:string, title:string, subject:string, mastered:bool, review:bool, resting:bool, playable:bool, sprint:bool}>
     * }>
     */
    public function buildVoyage(User $student): array
    {
        $modules = SyllabusModule::orderBy('sequence_order')->get(['id', 'code', 'subject', 'topic']);
        $progressByModule = StudentProgress::where('student_id', $student->id)->get()->keyBy('module_id');

        // CO-18: an island holding one of this week's lessons is open, never padlocked — Captain's
        // Orders sends her there, so the map must not say she can't go.
        $thisWeekModuleIds = WeeklyTarget::where('student_id', $student->id)
            ->where('week_start_date', now()->startOfWeek()->toDateString())
            ->pluck('module_id')
            ->all();

        $playableIds = array_flip($this->playableModuleIds());

        // SS-05: the sprint route — an island holding one of her sprint topics is open even when an
        // earlier island is unfinished. A standard child (null) keeps the strict island order.
        $sprintIds = StudentJourney::where('student_id', $student->id)->first()?->sprintModuleIds();
        $sprintSet = $sprintIds === null ? null : array_flip($sprintIds);

        $chunks = $this->balanceChunk($modules->all(), VoyageIslands::COUNT);
        $definitions = VoyageIslands::all();

        $islands = [];
        $previousFullyConquered = true; // island 0 is always reachable

        foreach ($definitions as $index => $definition) {
            $chunk = $chunks[$index] ?? [];

            $levels = [];
            $conquered = 0;
            $playableTotal = 0;
            foreach ($chunk as $module) {
                $progress = $progressByModule[$module->id] ?? null;
                // Level climb audit: a lapsed review keeps its star — the island still counts it
                // conquered, and flags it for a polish instead of taking it away.
                $lapsed = ($progress?->status) === 'mastered_review';
                // Audit v2 #2: a missed re-check tops the level up on Medium — it keeps its star and
                // glows for a polish, and the islands after it stay open.
                $toppingUp = $progress?->isToppingUp() ?? false;
                $mastered = ($progress?->status) === 'mastered' || $lapsed || $toppingUp;
                $conquered += $mastered ? 1 : 0;
                // Loop re-audit 2 (N2): a level with no questions and no lesson can't be played, so it
                // is never "the next level" and never blocks conquering the island.
                $playable = $mastered || isset($playableIds[$module->id]);
                $playableTotal += $playable ? 1 : 0;
                $levels[] = [
                    'id' => $module->id,
                    'topic' => $module->topic,
                    'title' => $module->childTitle(),
                    'subject' => $module->subject,
                    'mastered' => $mastered,
                    // Audit v2 #13: a Learned level's planned day-2 re-check is not "needs review" — only a
                    // Mastered level's lapsed or due review glows.
                    'review' => $lapsed || $toppingUp || (($progress?->isDueForReview() ?? false) && ! $progress->isLearned()),
                    // Audit v2 #6: a level resting until tomorrow is never "the level she is on" today.
                    'resting' => $progress?->isParked() ?? false,
                    'playable' => $playable,
                    'sprint' => $sprintSet !== null && isset($sprintSet[$module->id]),
                ];
            }

            $total = count($levels);
            $fullyConquered = $playableTotal > 0 && $conquered === $playableTotal;

            $holdsThisWeek = collect($levels)->pluck('id')->intersect($thisWeekModuleIds)->isNotEmpty();
            $holdsSprint = collect($levels)->contains('sprint', true);

            if (! $previousFullyConquered && ! $holdsThisWeek && ! $holdsSprint) {
                $state = 'locked';
            } elseif ($fullyConquered) {
                $state = 'mastered';
            } else {
                $state = 'playable';
            }

            $islands[] = [
                ...$definition,
                'conquered' => $conquered,
                'total' => $total,
                'playable_total' => $playableTotal,
                'state' => $state,
                'current' => false,
                'levels' => $levels,
            ];

            $previousFullyConquered = $fullyConquered;
        }

        return $this->placeBoat($islands, $sprintSet !== null);
    }

    /**
     * The "current" island is the first reachable, not-yet-finished stop: where the boat sits and the
     * bright trail ends. On a sprint (SS-05) it is the first open island with a sprint topic still to
     * conquer. Every island conquered: the boat anchors on the final island.
     *
     * @param  array<int, array<string, mixed>>  $islands
     * @return array<int, array<string, mixed>>
     */
    private function placeBoat(array $islands, bool $onSprint): array
    {
        $index = null;

        if ($onSprint) {
            foreach ($islands as $i => $island) {
                if ($island['state'] !== 'locked' && collect($island['levels'])->contains(
                    fn (array $level): bool => $level['sprint'] && ! $level['mastered'] && $level['playable']
                )) {
                    $index = $i;
                    break;
                }
            }
        }

        if ($index === null) {
            foreach ($islands as $i => $island) {
                if ($island['state'] === 'playable') {
                    $index = $i;
                    break;
                }
            }
        }

        $index ??= $islands === [] ? null : array_key_last($islands);

        if ($index !== null) {
            $islands[$index]['current'] = true;
        }

        return $islands;
    }

    /**
     * IR-01..04 — the overworld marker's progress ring for one built island: how much of its ring
     * is filled (conquered ÷ total, earned progress only), whether it flies the gold pennant (fully
     * conquered), and whether a small wave shows a level due a polish. Null for a locked island,
     * which wears nothing. The fraction only draws the ring — it is never printed as a number.
     *
     * @param  array{state:string, conquered:int, total:int, playable_total?:int, levels:array<int, array<string, mixed>>}  $island
     * @return array{done:int, total:int, fraction:float, full:bool, wave:bool}|null
     */
    public static function ringFor(array $island): ?array
    {
        // L1: the ring counts the levels she can actually conquer, so a full ring and the pennant
        // always agree (a bare placeholder level never holds the ring open).
        $total = (int) ($island['playable_total'] ?? $island['total']);

        if ($island['state'] === 'locked' || $total < 1) {
            return null;
        }

        $done = min($island['conquered'], $total);

        return [
            'done' => $done,
            'total' => $total,
            'fraction' => $done / $total,
            'full' => $done >= $total,
            'wave' => collect($island['levels'])->contains(fn (array $level): bool => (bool) ($level['review'] ?? false)),
        ];
    }

    /**
     * The level she is on: the first not-yet-mastered level of the current island, for a
     * one-tap "Continue" (journey audit). Null when every level is conquered.
     *
     * @param  array<int, array<string, mixed>>|null  $islands  an already-built voyage, to save a rebuild
     * @return array{id:int, topic:string, island:string}|null
     */
    public function currentLevel(User $student, ?array $islands = null): ?array
    {
        $islands ??= $this->buildVoyage($student);

        // The boat's island first; audit v2 #6: when everything left there is resting until tomorrow,
        // any other open island's next level — she carries on with other levels.
        foreach ([true, false] as $onlyCurrent) {
            foreach ($islands as $island) {
                if (($onlyCurrent && ! $island['current']) || $island['state'] === 'locked') {
                    continue;
                }

                foreach ($island['levels'] as $level) {
                    if (! $level['mastered'] && ($level['playable'] ?? true) && ! ($level['resting'] ?? false)) {
                        return ['id' => $level['id'], 'topic' => $level['topic'], 'island' => $island['name']];
                    }
                }
            }
        }

        return null;
    }

    /**
     * Loop re-audit 2 (N2 + N15): where "Next level →" goes after mastering a level — the next
     * unmastered, playable level she may open on the SAME island (the island's current stop or one
     * of this week's levels), preferring those after the one she just finished. Only when that
     * island has nothing left does it fall back to the level her boat is on.
     *
     * @param  array<int, int>  $thisWeekModuleIds
     * @return array{id:int, topic:string, island:string}|null
     */
    public function nextLevelAfter(User $student, int $moduleId, array $thisWeekModuleIds = []): ?array
    {
        $islands = $this->buildVoyage($student);

        foreach ($islands as $island) {
            $levels = $island['levels'];
            $position = collect($levels)->search(fn (array $level): bool => $level['id'] === $moduleId);
            if ($position === false) {
                continue;
            }

            if ($island['state'] !== 'locked') {
                $currentStop = self::currentStopIndex($levels);
                $open = [];
                foreach ($levels as $index => $level) {
                    if ($level['id'] === $moduleId || $level['mastered'] || ! $level['playable'] || ($level['resting'] ?? false)) {
                        continue;
                    }
                    if ($index === $currentStop || in_array($level['id'], $thisWeekModuleIds, true)) {
                        $open[$index] = $level;
                    }
                }
                $after = array_filter($open, fn (int $index): bool => $index > $position, ARRAY_FILTER_USE_KEY);
                $pick = $after !== [] ? reset($after) : ($open !== [] ? reset($open) : null);
                if ($pick !== null) {
                    return ['id' => $pick['id'], 'topic' => $pick['topic'], 'island' => $island['name']];
                }
            }

            break;
        }

        $current = $this->currentLevel($student, $islands);

        return $current !== null && $current['id'] !== $moduleId ? $current : null;
    }

    /**
     * Where the boat sits on an island: the first unmastered level she can actually play, else the last stop.
     *
     * @param  array<int, array<string, mixed>>  $levels
     */
    public static function currentStopIndex(array $levels): int
    {
        foreach ($levels as $index => $level) {
            if (! $level['mastered'] && ($level['playable'] ?? true)) {
                return $index;
            }
        }

        return max(0, count($levels) - 1);
    }

    /**
     * Modules with something in them: an active practice question, a published lesson or at least a
     * description. Only a bare placeholder row (like the stray "Number" level, PW-MATH) has none.
     *
     * @return array<int, int>
     */
    private function playableModuleIds(): array
    {
        return once(fn (): array => PracticeQuestion::query()->where('is_active', true)->distinct()->pluck('module_id')
            ->merge(Lesson::query()->where('is_published', true)->pluck('module_id'))
            ->merge(SyllabusModule::query()->whereNotNull('description')->where('description', '!=', '')->pluck('id'))
            ->map(fn ($id): int => (int) $id)
            ->unique()
            ->values()
            ->all());
    }

    /**
     * The slug of the island a given module lives on, so a level can send her back
     * to the island map she came from rather than the overworld. Null if the module
     * isn't placed (defensive).
     */
    public function islandSlugForModule(User $student, int $moduleId): ?string
    {
        foreach ($this->buildVoyage($student) as $island) {
            foreach ($island['levels'] as $level) {
                if ($level['id'] === $moduleId) {
                    return $island['slug'];
                }
            }
        }

        return null;
    }

    /**
     * Split a list into $groups contiguous chunks as evenly as possible, the
     * larger chunks first (90 across 13 -> twelve 7s then one 6).
     *
     * @template T
     *
     * @param  array<int, T>  $items
     * @return array<int, array<int, T>>
     */
    private function balanceChunk(array $items, int $groups): array
    {
        $total = count($items);
        $base = intdiv($total, $groups);
        $remainder = $total % $groups;

        $chunks = [];
        $offset = 0;
        for ($i = 0; $i < $groups; $i++) {
            $size = $base + ($i < $remainder ? 1 : 0);
            $chunks[] = array_slice($items, $offset, $size);
            $offset += $size;
        }

        return $chunks;
    }
}

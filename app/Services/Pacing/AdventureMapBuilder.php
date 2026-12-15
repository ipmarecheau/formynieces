<?php

declare(strict_types=1);

namespace App\Services\Pacing;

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
     *
     * @return array<int, array{
     *     slug:string, name:string, icon:string, x:float, y:float,
     *     conquered:int, total:int, state:string, current:bool,
     *     levels: array<int, array{id:int, topic:string, title:string, subject:string, mastered:bool, review:bool}>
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

        $chunks = $this->balanceChunk($modules->all(), VoyageIslands::COUNT);
        $definitions = VoyageIslands::all();

        $islands = [];
        $previousFullyConquered = true; // island 0 is always reachable
        $currentAssigned = false;

        foreach ($definitions as $index => $definition) {
            $chunk = $chunks[$index] ?? [];

            $levels = [];
            $conquered = 0;
            foreach ($chunk as $module) {
                $progress = $progressByModule[$module->id] ?? null;
                // Level climb audit: a lapsed review keeps its star — the island still counts it
                // conquered, and flags it for a polish instead of taking it away.
                $lapsed = ($progress?->status) === 'mastered_review';
                $mastered = ($progress?->status) === 'mastered' || $lapsed;
                $conquered += $mastered ? 1 : 0;
                $levels[] = [
                    'id' => $module->id,
                    'topic' => $module->topic,
                    'title' => $module->childTitle(),
                    'subject' => $module->subject,
                    'mastered' => $mastered,
                    'review' => $lapsed || ($progress?->isDueForReview() ?? false),
                ];
            }

            $total = count($levels);
            $fullyConquered = $total > 0 && $conquered === $total;

            $holdsThisWeek = collect($levels)->pluck('id')->intersect($thisWeekModuleIds)->isNotEmpty();

            if (! $previousFullyConquered && ! $holdsThisWeek) {
                $state = 'locked';
            } elseif ($fullyConquered) {
                $state = 'mastered';
            } else {
                $state = 'playable';
            }

            // The "current" island is the first reachable, not-yet-finished stop:
            // where the boat sits and the bright trail ends.
            $current = false;
            if (! $currentAssigned && $state === 'playable') {
                $current = true;
                $currentAssigned = true;
            }

            $islands[] = [
                ...$definition,
                'conquered' => $conquered,
                'total' => $total,
                'state' => $state,
                'current' => $current,
                'levels' => $levels,
            ];

            $previousFullyConquered = $fullyConquered;
        }

        // Every island conquered: anchor the boat on the final island.
        if (! $currentAssigned && $islands !== []) {
            $islands[array_key_last($islands)]['current'] = true;
        }

        return $islands;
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
        foreach ($islands ?? $this->buildVoyage($student) as $island) {
            if (! $island['current'] || $island['state'] === 'locked') {
                continue;
            }

            foreach ($island['levels'] as $level) {
                if (! $level['mastered']) {
                    return ['id' => $level['id'], 'topic' => $level['topic'], 'island' => $island['name']];
                }
            }
        }

        return null;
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

<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaper;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use Illuminate\Support\Facades\DB;

/**
 * RQ-01..04 — which real SEA questions a child is ready for.
 *
 * An objective is covered once ANY level that teaches it keeps its star (mastered, due a polish, or
 * topping up). A question is ready only when EVERY objective it tests is covered (Isaac, 2026-12-30).
 * The maps are read once per instance: a few thousand small rows.
 */
class SeaReadiness
{
    /** @var array<int, list<int>>|null question id => objective ids, primary first */
    private ?array $questionObjectives = null;

    /** @var array<int, list<int>>|null objective id => module ids, primary first */
    private ?array $objectiveModules = null;

    /** @var array<int, list<int>> student id => covered objective ids */
    private array $covered = [];

    /** @var array<int, SyllabusModule|null> */
    private array $modules = [];

    /** @var array<int, list<int>> student id => conquered module ids */
    private array $conquered = [];

    /** @return array<int, list<int>> question id => objective ids (imported, not withdrawn), primary first */
    public function questionObjectives(): array
    {
        if ($this->questionObjectives !== null) {
            return $this->questionObjectives;
        }

        $map = [];
        DB::table('past_paper_question_objective')
            ->join('past_paper_questions', 'past_paper_questions.id', '=', 'past_paper_question_objective.past_paper_question_id')
            ->where('past_paper_questions.provenance', PastPaper::SEA_REPLICA)
            ->where('past_paper_questions.is_withdrawn', false)
            ->orderBy('past_paper_question_objective.position')
            ->get(['past_paper_question_objective.past_paper_question_id as q', 'past_paper_question_objective.sea_objective_id as o'])
            ->each(function ($row) use (&$map): void {
                $map[(int) $row->q][] = (int) $row->o;
            });

        return $this->questionObjectives = $map;
    }

    /** @return array<int, list<int>> objective id => module ids, primary first */
    public function objectiveModules(): array
    {
        if ($this->objectiveModules !== null) {
            return $this->objectiveModules;
        }

        $map = [];
        DB::table('sea_objective_module')->orderByDesc('is_primary')->get()
            ->each(function ($row) use (&$map): void {
                $map[(int) $row->sea_objective_id][] = (int) $row->syllabus_module_id;
            });

        return $this->objectiveModules = $map;
    }

    /** @return list<int> the levels that keep her star */
    public function conqueredModuleIds(int $studentId): array
    {
        return $this->conquered[$studentId] ??= StudentProgress::query()
            ->where('student_id', $studentId)
            ->where(fn ($query) => $query->whereIn('status', StudentProgress::CONQUERED_STATUSES)->orWhereNotNull('topped_up_at'))
            ->pluck('module_id')->map(fn ($id): int => (int) $id)->values()->all();
    }

    /** @return list<int> objectives taught by at least one level she has conquered */
    public function coveredObjectiveIds(int $studentId): array
    {
        if (isset($this->covered[$studentId])) {
            return $this->covered[$studentId];
        }

        $conquered = array_flip($this->conqueredModuleIds($studentId));
        $covered = [];
        foreach ($this->objectiveModules() as $objectiveId => $modules) {
            foreach ($modules as $moduleId) {
                if (isset($conquered[$moduleId])) {
                    $covered[] = $objectiveId;

                    break;
                }
            }
        }

        return $this->covered[$studentId] = $covered;
    }

    /** @return list<int> objectives the question tests that she has not covered yet */
    public function missingObjectives(int $studentId, int $questionId): array
    {
        $covered = array_flip($this->coveredObjectiveIds($studentId));

        return array_values(array_filter(
            $this->questionObjectives()[$questionId] ?? [],
            fn (int $objectiveId): bool => ! isset($covered[$objectiveId]),
        ));
    }

    public function isReady(int $studentId, int $questionId): bool
    {
        return isset($this->questionObjectives()[$questionId]) && $this->missingObjectives($studentId, $questionId) === [];
    }

    /** @return list<int> every real question she is ready for */
    public function readyQuestionIds(int $studentId): array
    {
        return array_values(array_filter(
            array_keys($this->questionObjectives()),
            fn (int $questionId): bool => $this->isReady($studentId, $questionId),
        ));
    }

    /**
     * RQ-03: the level a not-ready question waits on — the first teaching level of its first missing
     * objective that she has not conquered.
     */
    public function neededModuleId(int $studentId, int $questionId): ?int
    {
        $conquered = array_flip($this->conqueredModuleIds($studentId));
        foreach ($this->missingObjectives($studentId, $questionId) as $objectiveId) {
            foreach ($this->objectiveModules()[$objectiveId] ?? [] as $moduleId) {
                if (! isset($conquered[$moduleId])) {
                    return $moduleId;
                }
            }
        }

        return null;
    }

    /**
     * RQ-02: the one level that unlocks the most questions that are one objective short.
     *
     * @return array{module: SyllabusModule, count: int}|null
     */
    public function nextUnlock(int $studentId): ?array
    {
        $counts = [];
        foreach (array_keys($this->questionObjectives()) as $questionId) {
            if (count($this->missingObjectives($studentId, $questionId)) !== 1) {
                continue;
            }
            $moduleId = $this->neededModuleId($studentId, $questionId);
            if ($moduleId !== null) {
                $counts[$moduleId] = ($counts[$moduleId] ?? 0) + 1;
            }
        }
        if ($counts === []) {
            return null;
        }

        $modules = SyllabusModule::query()->whereIn('id', array_keys($counts))->get()->keyBy('id');
        uksort($counts, fn (int $a, int $b): int => [$counts[$b], $modules[$a]->sequence_order ?? 0] <=> [$counts[$a], $modules[$b]->sequence_order ?? 0]);
        $moduleId = array_key_first($counts);

        return isset($modules[$moduleId]) ? ['module' => $modules[$moduleId], 'count' => $counts[$moduleId]] : null;
    }

    private function module(int $moduleId): ?SyllabusModule
    {
        if (! array_key_exists($moduleId, $this->modules)) {
            $this->modules[$moduleId] = SyllabusModule::find($moduleId);
        }

        return $this->modules[$moduleId];
    }

    /**
     * RQ-03: how many of the given questions are ready, and the level most of the rest wait on.
     *
     * @param  list<int>  $questionIds
     * @return array{ready: int, total: int, needs: ?SyllabusModule}
     */
    public function statusOf(int $studentId, array $questionIds): array
    {
        $ready = 0;
        $waiting = [];
        foreach ($questionIds as $questionId) {
            if ($this->isReady($studentId, $questionId)) {
                $ready++;
            } elseif (($moduleId = $this->neededModuleId($studentId, $questionId)) !== null) {
                $waiting[$moduleId] = ($waiting[$moduleId] ?? 0) + 1;
            }
        }
        arsort($waiting);

        return [
            'ready' => $ready,
            'total' => count($questionIds),
            'needs' => $waiting === [] ? null : $this->module(array_key_first($waiting)),
        ];
    }
}

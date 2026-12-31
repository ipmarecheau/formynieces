<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaper;
use App\Models\PastPaperQuestion;
use App\Models\PastPaperQuestionVersion;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * PB-07/13/14/15/20 — which real SEA questions belong to a module or an objective, and which of
 * their versions (the original plus every drill) a child has not seen yet.
 */
class SeaQuestionPool
{
    /** Imported SEA questions only. */
    public function questions(): Builder
    {
        return PastPaperQuestion::query()
            ->where('provenance', PastPaper::SEA_REPLICA)
            ->where('is_withdrawn', false);
    }

    /**
     * A module's questions: those filed under it, plus those testing an objective mapped to it.
     */
    public function forModule(int $moduleId): Builder
    {
        $objectiveIds = DB::table('sea_objective_module')->where('syllabus_module_id', $moduleId)->pluck('sea_objective_id');

        return $this->questions()->where(function (Builder $query) use ($moduleId, $objectiveIds): void {
            $query->where('syllabus_module_id', $moduleId)
                ->orWhereHas('objectives', fn (Builder $objectives) => $objectives->whereIn('sea_objectives.id', $objectiveIds));
        });
    }

    public function forObjective(int $objectiveId): Builder
    {
        return $this->questions()->whereHas('objectives', fn (Builder $q) => $q->where('sea_objectives.id', $objectiveId));
    }

    /** How many drill versions each imported question carries (versions 1..N); 0 before an import. */
    public function drillCount(): int
    {
        return (int) PastPaperQuestionVersion::query()
            ->whereIn('past_paper_question_id', $this->questions()->select('id'))
            ->max('version');
    }

    /** @return Collection<int, int> ids of every version this child has been shown, in any mode */
    public function seenVersionIds(int $studentId): Collection
    {
        return DB::table('past_paper_attempt_items')
            ->join('past_paper_attempts', 'past_paper_attempts.id', '=', 'past_paper_attempt_items.past_paper_attempt_id')
            ->where('past_paper_attempts.student_id', $studentId)
            ->pluck('past_paper_attempt_items.past_paper_question_version_id')
            ->unique()
            ->values();
    }

    /**
     * An unseen version of the question (originals excluded when $drillOnly), falling back to any
     * allowed version once all have been seen. Random among the candidates.
     *
     * @param  Collection<int, int>  $seen
     */
    public function pickVersion(PastPaperQuestion $question, Collection $seen, bool $drillOnly = false): PastPaperQuestionVersion
    {
        $versions = $question->relationLoaded('versions') ? $question->versions : $question->versions()->get();
        $allowed = $drillOnly ? $versions->where('version', '>', 0) : $versions;
        $unseen = $allowed->reject(fn (PastPaperQuestionVersion $v): bool => $seen->contains($v->id));

        return ($unseen->isNotEmpty() ? $unseen : $allowed)->random();
    }

    /**
     * Up to $count questions from the query, questions with unseen versions first, in a random mix.
     *
     * @param  Collection<int, int>  $seen
     * @return Collection<int, PastPaperQuestion>
     */
    public function pickQuestions(Builder $query, int $count, Collection $seen): Collection
    {
        $questions = $query->with('versions')->get();

        return $questions
            ->shuffle()
            ->sortBy(fn (PastPaperQuestion $q): int => $q->versions->every(fn ($v): bool => $seen->contains($v->id)) ? 1 : 0)
            ->take($count)
            ->values();
    }
}

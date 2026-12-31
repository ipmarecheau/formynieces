<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaperAttempt;
use App\Models\SeaObjective;
use App\Models\StudentProgress;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

/**
 * PB-24 — a child measured against real SEA questions: accuracy by strand across every marked
 * past-paper answer (papers, drills, exam checks), each full sitting's score and time against the
 * clock, and which levels are exam-ready.
 */
class SeaProgressReport
{
    /**
     * @return array{answered: int, percent: ?int, strands: list<array{strand: string, correct: int, total: int, percent: int}>,
     *     sittings: list<array{year: ?int, fresh: bool, percent: ?int, score: int, marks: int, minutes: int, limit: ?int, date: Carbon}>,
     *     ready: list<string>}|null  null when the child has not answered a real SEA question yet
     */
    public function forStudent(int $studentId): ?array
    {
        $rows = DB::table('past_paper_attempt_items as i')
            ->join('past_paper_attempts as a', 'a.id', '=', 'i.past_paper_attempt_id')
            ->join('past_paper_question_versions as v', 'v.id', '=', 'i.past_paper_question_version_id')
            ->join('past_paper_question_objective as qo', function ($join): void {
                $join->on('qo.past_paper_question_id', '=', 'v.past_paper_question_id')->where('qo.position', 0);
            })
            ->join('sea_objectives as o', 'o.id', '=', 'qo.sea_objective_id')
            ->where('a.student_id', $studentId)
            ->whereNotNull('i.is_correct')
            ->groupBy('o.strand')
            ->selectRaw('o.strand as strand, count(*) as total, sum(case when i.is_correct then 1 else 0 end) as correct')
            ->get()
            ->keyBy('strand');

        $answered = (int) $rows->sum('total');
        $sittings = PastPaperAttempt::query()
            ->where('student_id', $studentId)
            ->where('mode', PastPaperAttempt::MODE_EXAM)
            ->submitted()
            ->with('paper')
            ->latest('submitted_at')
            ->take(5)
            ->get();

        if ($answered === 0 && $sittings->isEmpty()) {
            return null;
        }

        $ready = StudentProgress::query()
            ->where('student_id', $studentId)
            ->where('exam_ready_at', '>', now()->subDays(ExamReadiness::VALID_DAYS))
            ->with('module')
            ->get()
            ->map(fn (StudentProgress $p): string => (string) $p->module?->topic)
            ->filter()
            ->values()
            ->all();

        return [
            'answered' => $answered,
            'percent' => $answered ? (int) round($rows->sum('correct') / $answered * 100) : null,
            'strands' => collect(SeaObjective::STRANDS)
                ->filter(fn (string $s): bool => $rows->has($s))
                ->map(fn (string $s): array => [
                    'strand' => $s,
                    'correct' => (int) $rows[$s]->correct,
                    'total' => (int) $rows[$s]->total,
                    'percent' => (int) round($rows[$s]->correct / $rows[$s]->total * 100),
                ])->values()->all(),
            'sittings' => $sittings->map(fn (PastPaperAttempt $a): array => [
                'year' => $a->paper?->year,
                'fresh' => $a->version_strategy === PastPaperAttempt::STRATEGY_FRESH,
                'percent' => $a->percent(),
                'score' => (int) $a->score,
                'marks' => (int) $a->auto_marks,
                'minutes' => intdiv((int) $a->seconds_used, 60),
                'limit' => $a->time_limit_seconds ? intdiv($a->time_limit_seconds, 60) : null,
                'date' => $a->submitted_at,
            ])->all(),
            'ready' => $ready,
        ];
    }
}

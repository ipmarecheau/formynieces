<?php

namespace App\Livewire;

use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Estimator\PerformanceEstimator;
use App\Services\Guardian\ChildContext;
use App\Services\Guardian\ChildProgressReport;
use Illuminate\Support\Carbon;
use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * PH-03 — Progress: what the child has learned, what they are working on, the catch-up plan, writing,
 * and the exam projection. Every count comes from ChildProgressReport, the same source as Home.
 * The full year calendar folds away at the bottom.
 */
class GuardianProgress extends Component
{
    #[Layout('layouts.guardian')]
    public function render(ChildContext $context, ChildProgressReport $reports, PerformanceEstimator $estimator)
    {
        $child = $context->current(auth()->user());
        $report = $child ? $reports->for($child) : null;

        return view('livewire.guardian-progress', [
            'child' => $child,
            'hasChild' => $child !== null,
            'report' => $report,
            'buckets' => $report ? array_map(fn (array $s): array => $s['buckets'], $report['mastery']['subjects']) : [],
            'estimate' => $child && $report ? $estimator->estimate($child, $report['analysis']['subject_analysis'] ?? []) : null,
            'calendar' => $child ? $this->calendar($child, $report) : [],
        ]);
    }

    /**
     * The whole syllabus as month → week → topics, dated from the child's journey, each topic in its
     * parent bucket. Folded away by default; "this week" is marked.
     *
     * @return array<int, array{key: string, label: string, is_current: bool, mastered: int, total: int, weeks: array<int, array{week_no: int, date: string, is_current: bool, topics: array<int, array{topic: string, bucket: string}>}>}>
     */
    private function calendar(User $child, array $report): array
    {
        $journey = $child->studentJourney;

        if ($journey?->journey_start === null) {
            return [];
        }

        $currentWeek = (int) ($report['analysis']['current_week'] ?? 0);
        $statuses = StudentProgress::where('student_id', $child->id)->pluck('status', 'module_id');
        $anchor = Carbon::parse($journey->journey_start)->startOfWeek();
        $months = [];

        foreach (SyllabusModule::orderBy('pacing_week')->orderBy('sequence_order')->get(['id', 'topic', 'pacing_week']) as $module) {
            $weekNo = (int) $module->pacing_week;
            $date = $anchor->copy()->addWeeks($weekNo - 1);
            $key = $date->format('Y-m');
            $bucket = ChildProgressReport::BUCKETS[$statuses->get($module->id) ?? 'not_started'] ?? 'not_started';

            $months[$key] ??= ['key' => $key, 'label' => $date->format('F Y'), 'is_current' => false, 'mastered' => 0, 'total' => 0, 'weeks' => []];
            $months[$key]['weeks'][$weekNo] ??= ['week_no' => $weekNo, 'date' => $date->format('j M'), 'is_current' => $weekNo === $currentWeek, 'topics' => []];
            $months[$key]['weeks'][$weekNo]['topics'][] = ['topic' => ChildProgressReport::topicName((string) $module->topic), 'bucket' => $bucket];
            $months[$key]['total']++;
            $months[$key]['mastered'] += $bucket === 'mastered' ? 1 : 0;
            $months[$key]['is_current'] = $months[$key]['is_current'] || $weekNo === $currentWeek;
        }

        return array_values(array_map(function (array $m): array {
            $m['weeks'] = array_values($m['weeks']);

            return $m;
        }, $months));
    }
}

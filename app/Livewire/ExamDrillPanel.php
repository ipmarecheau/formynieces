<?php

namespace App\Livewire;

use App\Models\ExamDrill;
use App\Models\ExamDrillAttempt;
use App\Models\PracticeQuestion;
use App\Services\Classes\ExamDrills;
use Illuminate\Contracts\View\View;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * ED-02 — the child sits the fortnightly exam drill in the app, during class, against the clock.
 * One answer per question; when they finish or time runs out the app marks it and shows the
 * score kindly. Outside class time it does not open.
 */
#[Layout('components.layouts.diagnostic')]
class ExamDrillPanel extends Component
{
    #[Locked]
    public int $drillId;

    public int $index = 0;

    public function mount(ExamDrill $drill): void
    {
        $student = auth()->user();
        $drills = app(ExamDrills::class);
        $attempt = $drill->attempts()->where('student_id', $student->id)->first();

        // A drill not yet started only opens during class; a started one can always be
        // reopened, to finish it or see its score (time runs out on its own).
        if ($attempt === null && $drills->openFor($student)?->id !== $drill->id) {
            session()->flash('voyageNote', 'The exam drill opens during class time.');
            $this->redirect(route('student.voyage'));

            return;
        }

        $this->drillId = $drill->id;
        $drills->start($drill, $student);
    }

    public function choose(int $questionId, int $chosenIndex): void
    {
        $attempt = $this->attempt();
        $drills = app(ExamDrills::class);

        $drills->answer($attempt, $questionId, $chosenIndex);
        $this->index++;

        if ($this->index >= count($attempt->drill->question_ids)) {
            $drills->finish($attempt->fresh());
        }
    }

    public function finishNow(): void
    {
        app(ExamDrills::class)->finish($this->attempt());
    }

    private function attempt(): ExamDrillAttempt
    {
        return ExamDrillAttempt::with('drill')->where('exam_drill_id', $this->drillId)->where('student_id', auth()->id())->firstOrFail();
    }

    public function render(): View
    {
        $drills = app(ExamDrills::class);
        $attempt = $this->attempt();

        if ($attempt->finished_at === null && now()->greaterThanOrEqualTo($drills->deadline($attempt))) {
            $attempt = $drills->finish($attempt);
        }

        $ids = $attempt->drill->question_ids;
        $answered = array_keys($attempt->answers ?? []);
        $remaining = array_values(array_filter($ids, fn (int $id) => ! in_array((string) $id, array_map('strval', $answered), true)));
        $question = $attempt->finished_at === null && $remaining !== [] ? PracticeQuestion::find($remaining[0]) : null;

        return view('livewire.exam-drill-panel', [
            'attempt' => $attempt,
            'question' => $question,
            'number' => count($answered) + 1,
            'count' => count($ids),
            'secondsLeft' => max(0, (int) now()->diffInSeconds($drills->deadline($attempt), false)),
            'kindWord' => ExamDrills::kindWord($attempt->percent()),
        ]);
    }
}

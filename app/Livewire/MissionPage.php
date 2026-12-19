<?php

namespace App\Livewire;

use App\Models\PracticeQuestion;
use App\Services\Practice\DailyMission;
use App\Support\OptionShuffler;
use App\Support\QuestionStem;
use Illuminate\Contracts\View\View;
use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * MissionPage — today's mission behind "Sail the map" (DM-01..05).
 *
 * Up to three short parts: the due re-check, today's level, and an exam mix of two questions from levels
 * she has learned (answered here, one try each, explained, never counted for her climb). When every
 * part is ticked, today is done and a bonus round is offered with no pressure.
 */
#[Layout('components.layouts.diagnostic')]
class MissionPage extends Component
{
    /** The exam-mix question on screen: {id, prompt, options, order}. */
    public ?array $question = null;

    /** @var array{correct:bool, answer:string, explanation:string}|null */
    public ?array $feedback = null;

    public function mount(): void
    {
        $this->loadNextMixQuestion();
    }

    public function choose(int $chosenIndex): void
    {
        if ($this->question === null || $this->feedback !== null) {
            return;
        }

        $right = app(DailyMission::class)->answerMix(auth()->user(), $this->question['id'], $chosenIndex);
        $stored = PracticeQuestion::find($this->question['id']);
        if ($right === null || $stored === null) {
            $this->loadNextMixQuestion();

            return;
        }

        $this->feedback = [
            'correct' => $right,
            'answer' => (string) ($stored->options[$stored->correct_index] ?? ''),
            'explanation' => (string) ($stored->explanation ?? ''),
        ];
    }

    public function next(): void
    {
        $this->feedback = null;
        $this->loadNextMixQuestion();
    }

    private function loadNextMixQuestion(): void
    {
        $this->question = null;
        $plan = app(DailyMission::class)->for(auth()->user());
        $answered = $plan['mixAnswers'];

        foreach ($plan['mix'] as $id) {
            if (array_key_exists((string) $id, $answered)) {
                continue;
            }
            $question = PracticeQuestion::find($id);
            if ($question === null) {
                continue;
            }
            $this->question = [
                'id' => $question->id,
                'prompt' => QuestionStem::readable((string) $question->prompt),
                'options' => $question->options,
                'order' => OptionShuffler::displayOrder(count($question->options ?? []), auth()->id().':mission:'.$question->id),
            ];

            return;
        }
    }

    public function render(): View
    {
        $mission = app(DailyMission::class)->for(auth()->user());

        return view('livewire.mission-page', [
            'parts' => $mission['parts'],
            'complete' => $mission['complete'],
            // Audit v2 #4: finishing the mission is what ticks "Sail the map" — say so, and hand her on.
            'nextOrder' => $mission['complete'] ? CaptainsOrders::nextOrderFor(auth()->user(), 'map') : null,
            'bonusUrl' => $mission['levelId'] !== null ? route('practice.walk', $mission['levelId']) : route('student.voyage'),
        ]);
    }
}

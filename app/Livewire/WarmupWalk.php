<?php

namespace App\Livewire;

use App\Models\PracticeQuestion;
use App\Models\SyllabusModule;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Practice\QuestionExposure;
use App\Services\Practice\StuckLadder;
use App\Support\OptionShuffler;
use App\Support\QuestionStem;
use Illuminate\Support\Collection;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

/**
 * WarmupWalk — the first step back into a level that rested after she got stuck (LL-56).
 *
 * A different way in: three questions on the skill(s) this level builds on (its prerequisites, easiest
 * first), each answer explained. Never scored for the climb. Then the worked examples, then practice.
 * With no prerequisite questions, it warms up on this level's own easiest questions instead.
 */
#[Layout('components.layouts.diagnostic')]
class WarmupWalk extends Component
{
    public const QUESTIONS = 3;

    #[Locked]
    public int $moduleId;

    public string $topic = '';

    public ?string $islandSlug = null;

    /** @var list<int> The warm-up's questions, in order. The answers stay on the server (LL-39). */
    #[Locked]
    public array $questionIds = [];

    public int $index = 0;

    /** The question as shown: {id, prompt, options, order, from}. */
    public ?array $question = null;

    /** @var array{correct:bool, answer:string, explanation:string}|null */
    public ?array $feedback = null;

    public bool $done = false;

    public function mount(SyllabusModule $module): void
    {
        $this->moduleId = $module->id;
        $this->topic = $module->childTitle();
        $this->islandSlug = app(AdventureMapBuilder::class)->islandSlugForModule(auth()->user(), $module->id);

        // Only a rested level that is waiting on its warm-up has one; otherwise go to the level page.
        if (app(StuckLadder::class)->pendingReopenStep(auth()->id(), $module->id) !== StuckLadder::REOPEN_WARMUP) {
            $this->redirectRoute('practice.enter', ['module' => $module->id]);

            return;
        }

        $this->questionIds = $this->pick($module)->pluck('id')->all();
        if ($this->questionIds === []) {
            $this->finish();   // nothing to warm up on — straight on to the examples

            return;
        }

        $this->load();
    }

    public function choose(int $chosenIndex): void
    {
        if ($this->question === null || $this->feedback !== null) {
            return;
        }

        $stored = PracticeQuestion::find($this->question['id']);
        if ($stored === null) {
            return;
        }

        if (! empty($stored->content_hash)) {
            app(QuestionExposure::class)->record(auth()->id(), $stored->content_hash, 'warmup');
        }

        $this->feedback = [
            'correct' => $chosenIndex === $stored->correct_index,
            'answer' => (string) ($stored->options[$stored->correct_index] ?? ''),
            'explanation' => (string) ($stored->explanation ?? ''),
        ];
    }

    public function next(): void
    {
        if ($this->feedback === null) {
            return;
        }

        $this->feedback = null;
        $this->index++;
        if ($this->index >= count($this->questionIds)) {
            $this->finish();

            return;
        }

        $this->load();
    }

    private function finish(): void
    {
        app(StuckLadder::class)->finishReopenStep(auth()->id(), $this->moduleId, StuckLadder::REOPEN_WARMUP);
        $this->question = null;
        $this->done = true;
    }

    private function load(): void
    {
        $question = PracticeQuestion::find($this->questionIds[$this->index] ?? 0);
        if ($question === null) {
            $this->finish();

            return;
        }

        $this->question = [
            'id' => $question->id,
            'prompt' => QuestionStem::readable((string) $question->prompt),
            'options' => $question->options,
            'order' => OptionShuffler::displayOrder(count($question->options ?? []), auth()->id().':warmup:'.$question->id),
            'from' => $question->module_id === $this->moduleId ? null : SyllabusModule::find($question->module_id)?->childTitle(),
        ];
    }

    /**
     * Easy then Medium questions from the levels this one builds on; else this level's own Easy ones.
     *
     * @return Collection<int, PracticeQuestion>
     */
    private function pick(SyllabusModule $module): Collection
    {
        $prerequisiteIds = $module->prerequisites()->pluck('syllabus_modules.id');

        $fromPrerequisites = PracticeQuestion::query()
            ->whereIn('module_id', $prerequisiteIds)
            ->where('is_active', true)
            ->whereIn('difficulty', [1, 3])
            ->orderBy('difficulty')->orderBy('module_id')->orderBy('id')
            ->get();

        $pool = $fromPrerequisites->isNotEmpty()
            ? $fromPrerequisites
            : PracticeQuestion::query()->where('module_id', $module->id)->where('is_active', true)
                ->where('difficulty', 1)->orderBy('id')->get();

        // Spread across prerequisites (round-robin), easiest first, so one skill doesn't fill it.
        return $pool->groupBy('module_id')
            ->map(fn (Collection $questions) => $questions->values())
            ->pipe(function (Collection $groups): Collection {
                $picked = collect();
                for ($round = 0; $picked->count() < self::QUESTIONS && $groups->contains(fn ($g) => $g->has($round)); $round++) {
                    foreach ($groups as $questions) {
                        if ($picked->count() < self::QUESTIONS && $questions->has($round)) {
                            $picked->push($questions[$round]);
                        }
                    }
                }

                return $picked;
            });
    }

    public function render()
    {
        return view('livewire.warmup-walk');
    }
}

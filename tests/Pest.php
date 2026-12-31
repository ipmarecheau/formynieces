<?php

use App\Models\Lesson;
use App\Models\PastPaperAttemptItem;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\PastPapers\SeaAnswerMarker;
use App\Services\PastPapers\SeaBankImporter;
use Carbon\CarbonInterface;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Livewire\Features\SupportTesting\Testable;
use Tests\TestCase;

/*
|--------------------------------------------------------------------------
| Test Case
|--------------------------------------------------------------------------
|
| The closure you provide to your test functions is always bound to a specific PHPUnit test
| case class. By default, that class is "PHPUnit\Framework\TestCase". Of course, you may
| need to change it using the "pest()" function to bind a different classes or traits.
|
*/

pest()->extend(TestCase::class)
    ->use(RefreshDatabase::class)
    ->afterEach(fn () => Carbon::setTestNow())
    ->in('Feature', 'Browser');

/*
|--------------------------------------------------------------------------
| Expectations
|--------------------------------------------------------------------------
|
| When you're writing tests, you often need to check that values meet certain conditions. The
| "expect()" function gives you access to a set of "expectations" methods that you can use
| to assert different things. Of course, you may extend the Expectation API at any time.
|
*/

expect()->extend('toBeOne', function () {
    return $this->toBe(1);
});

/*
|--------------------------------------------------------------------------
| Functions
|--------------------------------------------------------------------------
|
| While Pest is very powerful out-of-the-box, you may have some testing code specific to your
| project that you don't want to repeat in every file. Here you can also expose helpers as
| global functions to help you to reduce the number of lines of code in your test files.
|
*/

function something()
{
    // ..
}

/**
 * F13: lesson-check answers are no longer in the page. The shown index of a check block's right option,
 * worked out from the authored lesson and the block's shuffle (optionOrder: shown => authored).
 */
function lessonCheckAnswer(Testable $component, int $index): int
{
    $block = $component->get('lessonBlocks')[$index];
    $authored = Lesson::where('module_id', $component->get('moduleId'))->where('is_published', true)->value('blocks')[$index];
    $order = $block['optionOrder'] ?? null;

    return is_array($order) ? (int) array_search((int) $authored['answer'], $order, true) : (int) $authored['answer'];
}

/**
 * PB: the 51 Math syllabus modules the SEA objective map points at (MATH-001..051), with the
 * topics the past-paper specs name. Returns them keyed by code.
 *
 * @return Collection<string, SyllabusModule>
 */
function seaMathModules(): Collection
{
    $topics = [
        13 => 'Fractions: Addition and Subtraction',
        15 => 'Fractions: Fractions of a Collection',
        27 => 'Number: Multi-step Real-life Problem (Whole Numbers and Money)',
    ];

    return collect(range(1, 51))->mapWithKeys(fn (int $n): array => [
        sprintf('MATH-%03d', $n) => SyllabusModule::factory()->create([
            'code' => sprintf('MATH-%03d', $n),
            'topic' => $topics[$n] ?? "Math module {$n}",
            'sequence_order' => $n,
        ]),
    ]);
}

/**
 * PB: imports the SEA bank for the given years (2019 by default — one paper keeps tests quick).
 *
 * @param  list<int>  $years
 * @return array{papers: int, questions: int, versions: int, objectives: int, mapped: int}
 */
function importSeaBank(array $years = [2019]): array
{
    return app(SeaBankImporter::class)->import($years);
}

/**
 * RQ: give the child a conquered (confirmed Mastered) star on the given modules — every module by default —
 * so the real questions that test their objectives are ready for her.
 *
 * @param  iterable<SyllabusModule>  $modules
 */
function conquerSeaLevels(User $student, iterable $modules, ?CarbonInterface $at = null): void
{
    foreach ($modules as $module) {
        StudentProgress::updateOrCreate(
            ['student_id' => $student->id, 'module_id' => $module->id],
            ['status' => 'mastered', 'mastered_at' => $at ?? now(), 'confirmed_at' => $at ?? now(), 'score' => 100],
        );
    }
}

/** PB/RQ: a correct response for an SEA attempt item, typed the way a child would. */
function seaCorrect(PastPaperAttemptItem $item): mixed
{
    $v = $item->version;

    return app(SeaAnswerMarker::class)->correctResponse($v->question->answer_type, $v->answer, $v->sample_text);
}

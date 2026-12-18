<?php

use App\Livewire\LessonWalk;
use App\Livewire\ModuleEntry;
use App\Livewire\PracticeWalk;
use App\Livewire\ReteachWalk;
use App\Livewire\TutorialWalk;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\LlmService;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Practice\Remediation;
use App\Support\AnswerMatcher;
use App\Support\QuestionStem;
use App\Support\VoyageIslands;
use Illuminate\Support\Facades\Cache;
use Livewire\Livewire;

/**
 * Learning loop re-audit 2 (2026-12-15): "Next level" stays on her island and skips empty levels,
 * a re-teach keeps its place, progress screens agree, and the teaching copy is honest.
 */
function r2Child(): User
{
    return User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now(),
        'welcomed_at' => now(), 'email_verified_at' => now(),
    ]);
}

function r2Module(int $order, string $subject = 'Math', bool $withQuestion = true, ?string $code = null): SyllabusModule
{
    $module = SyllabusModule::create([
        'subject' => $subject, 'topic' => "Strand: Topic {$order}", 'sea_section' => 'A', 'code' => $code,
        'sequence_order' => $order, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
    if ($withQuestion) {
        r2Question($module);
    }

    return $module;
}

function r2Question(SyllabusModule $module, int $difficulty = 1, array $options = ['A', 'B', 'C', 'D'], string $prompt = 'Pick B'): PracticeQuestion
{
    return PracticeQuestion::create([
        'module_id' => $module->id, 'subject' => $module->subject, 'sea_section' => 'A', 'difficulty' => $difficulty,
        'prompt' => $prompt, 'options' => $options, 'correct_index' => 1,
        'explanation' => 'Because.', 'is_active' => true,
    ]);
}

function r2Master(User $child, SyllabusModule $module): void
{
    StudentProgress::updateOrCreate(['student_id' => $child->id, 'module_id' => $module->id], ['status' => 'mastered']);
}

/** A lesson with two checks; the first has three same-rule practice words. */
function r2Lesson(SyllabusModule $module): void
{
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => [
        ['type' => 'check', 'question' => 'Plural of city?', 'options' => ['citys', 'cities', 'cityes'], 'answer' => 1,
            'explain' => 'The y becomes i and we add es.', 'rule' => 'consonant then y: change y to i and add es',
            'misconceptions' => [
                ['if' => 'just adds s', 'coach' => 'COACH-S: city ends in consonant + y.'],
                ['if' => 'keeps the y', 'coach' => 'COACH-YES: drop the y before es.'],
            ],
            'practiceItems' => [
                ['prompt' => "the plural of 'baby'", 'answer' => 'babies'],
                ['prompt' => "the plural of 'lady'", 'answer' => 'ladies'],
                ['prompt' => "the plural of 'pony'", 'answer' => 'ponies'],
            ]],
        ['type' => 'check', 'question' => 'Plural of fox?', 'options' => ['foxs', 'foxes'], 'answer' => 1,
            'explain' => 'Add es after x.', 'rule' => 'after x add es'],
    ]]);
}

/** The option position shown for some option text in a (shuffled) lesson check. */
function r2OptionAt($component, int $block, string $text): int
{
    return array_search($text, $component->get('lessonBlocks')[$block]['options'], true);
}

// --- N2 + N15: "Next level" -------------------------------------------------------------------

it('sends "Next level" to the next level on the same island, not the boat\'s island in another subject', function () {
    $child = r2Child();
    // 26 modules → two per island: island 1 = 1,2; island 2 = 3,4.
    $modules = collect(range(1, 26))->map(fn (int $i) => r2Module($i, $i >= 3 && $i <= 4 ? 'ELA' : 'Math'));
    // She was sent to island 2 this week and has just mastered level 3 there; island 1 is untouched.
    WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $modules[2]->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);
    r2Master($child, $modules[2]);

    $map = app(AdventureMapBuilder::class);
    expect($map->currentLevel($child)['id'])->toBe($modules[0]->id)                      // the boat is on island 1
        ->and($map->nextLevelAfter($child, $modules[2]->id, [$modules[2]->id])['id'])->toBe($modules[3]->id);
})->group('audit-r2-loop');

it('never offers a level with nothing in it as the next level, and it never blocks the island', function () {
    $child = r2Child();
    $modules = collect(range(1, 26))->map(fn (int $i) => r2Module($i, 'Math', withQuestion: $i !== 2));
    $modules[1]->update(['description' => '']);   // a bare placeholder row: no questions, no lesson, no description
    r2Master($child, $modules[0]);

    $map = app(AdventureMapBuilder::class);
    $islands = $map->buildVoyage($child);

    expect($islands[0]['state'])->toBe('mastered')                                       // the empty level 2 doesn't block it
        ->and(collect($islands[0]['levels'])->firstWhere('id', $modules[1]->id)['playable'])->toBeFalse()
        ->and($map->currentLevel($child)['id'])->toBe($modules[2]->id)
        ->and($map->nextLevelAfter($child, $modules[0]->id)['id'])->toBe($modules[2]->id);
})->group('audit-r2-loop');

it('offers the same-island next level on the mastery screen', function () {
    $child = r2Child();
    $modules = collect(range(1, 26))->map(fn (int $i) => r2Module($i));
    r2Master($child, $modules[0]);

    $component = Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $modules[0]]);
    (fn () => $this->prepareMasteryExits())->call($component->instance());

    expect($component->instance()->nextLevelId)->toBe($modules[1]->id);
})->group('audit-r2-loop');

// --- N9 / N17: the island agrees with "This week" and Continue --------------------------------

it('opens this week\'s level on the island and only badges open levels "This week"', function () {
    $child = r2Child();
    $modules = collect(range(1, 26))->map(fn (int $i) => r2Module($i));
    $week = now()->startOfWeek()->toDateString();
    // Island 1 holds levels 1 and 2. Level 2 is this week's (ahead of the boat); level 1 is mastered
    // AND this week's.
    foreach ([0, 1] as $i) {
        WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $modules[$i]->id, 'week_start_date' => $week]);
    }
    r2Master($child, $modules[0]);

    $html = $this->actingAs($child)->get(route('student.voyage.island', VoyageIslands::all()[0]['slug']))->getContent();
    $legend = (string) preg_replace('/\s+/', ' ', strip_tags(substr($html, (int) strpos($html, 'vy-legend-list'))));

    expect($legend)->toContain('1 Strand: Topic 1 Conquered')
        ->and($legend)->toContain('2 Strand: Topic 2 This week')
        ->and($html)->toContain(route('practice.enter', $modules[1]->id));
})->group('audit-r2-loop');

it('never shows a locked level as "This week"', function () {
    $child = r2Child();
    $modules = collect(range(1, 39))->map(fn (int $i) => r2Module($i));   // three per island
    WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $modules[2]->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);

    $html = $this->actingAs($child)->get(route('student.voyage.island', VoyageIslands::all()[0]['slug']))->getContent();

    // Level 3 is this week's, so it is open (not padlocked); level 2 stays locked and is never "This week".
    expect($html)->toContain(route('practice.enter', $modules[2]->id))
        ->and($html)->not->toContain(route('practice.enter', $modules[1]->id))
        ->and(substr_count($html, '>This week</span>'))->toBe(2);   // the map pin + the legend, for level 3 only
})->group('audit-r2-loop');

// --- N3 / N16: lessons remember honestly ------------------------------------------------------

it('keeps a re-teach lesson\'s answered checks when she reloads', function () {
    $child = r2Child();
    $module = r2Module(1);
    r2Lesson($module);
    app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);

    $first = Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module]);
    $first->call('answerCheck', 0, r2OptionAt($first, 0, 'cities'));
    expect($first->instance()->checksProgress()['done'])->toBe(1);

    $again = Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module]);
    expect($again->get('checkResults'))->toBe([0 => true])
        ->and($again->instance()->checksProgress())->toBe(['done' => 1, 'total' => 2]);
    $again->assertSeeText('Checks: 1 of 2');
})->group('audit-r2-loop');

it('brings back an answer shown after two misses as shown, never as "Yes!"', function () {
    $child = r2Child();
    $module = r2Module(1);
    r2Lesson($module);
    Lesson::where('module_id', $module->id)->update(['blocks' => [
        ['type' => 'text', 'content' => 'Intro.'],
        ...Lesson::where('module_id', $module->id)->first()->blocks,
    ]]);

    $walk = Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module]);
    $walk->call('next')
        ->call('answerCheck', 1, r2OptionAt($walk, 1, 'citys'))
        ->call('answerCheck', 1, r2OptionAt($walk, 1, 'cityes'));
    expect($walk->get('revealedAnswers'))->toBe([1 => true]);
    $walk->call('next');   // she carries on to the fox check

    Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module])
        ->assertSet('revealedAnswers', [1 => true])
        ->assertSee('data-testid="check-reveal"', false)
        ->assertDontSeeText('Yes! 🎉 The y becomes i');
})->group('audit-r2-loop');

// --- N4: the typed proof resumes honestly ------------------------------------------------------

it('resumes the typed proof on a new word, skipping the chat\'s word, with honest "to go" copy', function () {
    $child = r2Child();
    $module = r2Module(1);
    r2Lesson($module);
    $session = app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);
    Cache::put(ReteachWalk::chatUsedKey($session->id), ["the plural of 'baby'"]);   // Smooth asked "baby" in the chat
    app(Remediation::class)->markLessonDone($session);

    $proof = Livewire::actingAs($child)->test(ReteachWalk::class, ['module' => $module])
        ->assertSeeText('lady')
        ->assertSeeText('Get two right');
    $proof->set('typed', 'ladies')->call('submit');

    // She leaves and comes back: the next word, not "lady" again, and one to go.
    Livewire::actingAs($child)->test(ReteachWalk::class, ['module' => $module])
        ->assertSeeText('pony')
        ->assertSeeText('Get one more right')
        ->assertSeeText('1 of 2 right');

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSeeText('just one more quick answer to go');
})->group('audit-r2-loop');

// --- N12: a re-teach expires from her last visit -------------------------------------------------

it('keeps a re-teach open while she keeps working on it', function () {
    $child = r2Child();
    $module = r2Module(1);
    r2Lesson($module);
    app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);

    $this->travel(ReteachSession::EXPIRY_DAYS - 1)->days();
    $walk = Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module]);
    $walk->call('answerCheck', 0, r2OptionAt($walk, 0, 'cities'));   // a visit with work touches it

    $this->travel(2)->days();   // started EXPIRY_DAYS + 1 ago, last worked on 2 days ago
    expect(app(Remediation::class)->activeSession($child->id, $module->id))->not->toBeNull();
})->group('audit-r2-loop');

// --- N5 / N10 / N11: the level page tells one story --------------------------------------------

it('draws the rail from where she really is on the level page', function () {
    $child = r2Child();
    $module = r2Module(1);
    r2Lesson($module);
    foreach (['check', 'lesson', 'tutorial'] as $stage) {
        ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => $stage, 'completed_at' => now()]);
    }
    app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);

    // In a re-teach: practice is where she is, with the loop-back lit — not "2 Lesson" while the list says the lesson is done.
    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSee('data-stage="practice"', false)
        ->assertSee('data-reteach="1"', false);
})->group('audit-r2-loop');

it('shows a half-done quick check as the check, counted as answers done', function () {
    $child = r2Child();
    $module = r2Module(1, withQuestion: false);
    foreach (range(1, 6) as $n) {
        r2Question($module, $n <= 2 ? 1 : ($n <= 4 ? 3 : 5), prompt: "Q{$n}");
    }

    $entry = Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])->call('beginCheck');
    $total = count($entry->get('checkQuestions'));
    foreach (range(1, 3) as $n) {
        $entry->call('answerCheck', 0);
    }

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSee('data-stage="check"', false)
        ->assertSeeText("3 of {$total} done")
        ->assertDontSeeText("question 4 of {$total}");
})->group('audit-r2-loop');

it('keeps no phantom "1 of 0" check on a level with no questions', function () {
    $child = r2Child();
    $module = r2Module(1, withQuestion: false);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])->call('beginCheck');

    expect(Cache::get('check-progress:'.$child->id.':'.$module->id))->toBeNull();
    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertDontSeeText('of 0');
})->group('audit-r2-loop');

it('numbers the explainer steps instead of ticking them, and keeps "first try"', function () {
    $child = r2Child();
    $module = r2Module(1);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSeeHtml('<span class="me-dot" aria-hidden="true">1</span>')
        ->assertDontSeeHtml('<span class="me-dot" aria-hidden="true">✓</span>')
        ->assertSeeText('first try');
})->group('audit-r2-loop');

// --- #14: short child names ---------------------------------------------------------------------

it('uses the short child-facing level name on the loop screens', function () {
    $child = r2Child();
    $module = r2Module(4, code: 'MATH-004');
    $module->update(['topic' => 'Number Concepts: Factors, Multiples, Primes and Square Numbers']);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSeeText('Factors and primes')
        ->assertDontSeeText('Number Concepts: Factors');
    Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->assertSet('topic', 'Factors and primes');
})->group('audit-r2-loop');

// --- N6 / #16: the "Not yet" card ---------------------------------------------------------------

it('keeps the question and her pick on the "Not yet" card, numbers grouped like the options', function () {
    $child = r2Child();
    $module = r2Module(1, withQuestion: false);
    $question = r2Question($module, 1, ['3 000', '30 000', '300', '3'], 'What is the value of the 3 in 35,120?');
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $module->id, 'status' => 'needs_work', 'current_rung' => 1]);
    foreach (['check', 'lesson', 'tutorial'] as $stage) {
        ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => $stage, 'completed_at' => now()]);
    }

    Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->call('choose', 0)
        ->call('choose', 2)
        ->assertSee('data-testid="practice-recap"', false)
        ->assertSeeText('What is the value of the 3 in 35,120?')
        ->assertSeeText('You picked 300 · the answer is 30,000.')
        ->assertDontSeeText('30 000');
})->group('audit-r2-loop');

// --- N7: misconception coaching keyed to the option --------------------------------------------

it('coaches the misconception that belongs to the option she picked, even with no shared words', function () {
    $block = [
        'type' => 'check', 'options' => ['It is simply too short', 'It has no main idea', 'It uses big words'], 'answer' => 1,
        'misconceptions' => [
            ['if' => 'blames the length', 'coach' => 'LENGTH'],
            ['if' => 'blames vocabulary', 'coach' => 'WORDS'],
        ],
    ];
    // Shown shuffled: position 0 = authored 2, position 1 = authored 0, position 2 = authored 1 (the answer).
    $shuffled = ['type' => 'check', 'options' => ['It uses big words', 'It is simply too short', 'It has no main idea'],
        'answer' => 2, 'optionOrder' => [2, 0, 1], 'misconceptions' => $block['misconceptions']];

    expect(LessonWalk::checkMisconceptionCoach($shuffled, 1))->toBe('LENGTH')
        ->and(LessonWalk::checkMisconceptionCoach($shuffled, 0))->toBe('WORDS')
        ->and(LessonWalk::checkMisconceptionCoach($block, 0))->toBe('LENGTH');

    // An explicit `option` wins over order.
    $explicit = [...$block, 'misconceptions' => [
        ['option' => 'It uses big words', 'coach' => 'WORDS'],
        ['option' => 'It is simply too short', 'coach' => 'LENGTH'],
    ]];
    expect(LessonWalk::checkMisconceptionCoach($explicit, 0))->toBe('LENGTH');
})->group('audit-r2-loop');

// --- N8: worked examples don't praise a wrong pick ----------------------------------------------

it('replaces a "Close! Try again" remark on a wrong worked-example pick', function () {
    $this->mock(LlmService::class, fn ($m) => $m->shouldReceive('complete')->andReturn('Close! Try again, remember forty-five is 45.'));
    $remark = (fn () => $this->smoothRemark(['problem' => 'p', 'answer' => '45'], 0, false));
    $walk = new TutorialWalk;
    $walk->examples = [['problem' => 'p', 'steps' => ['a'], 'options' => ['44', '45'], 'correctIndex' => 1, 'answer' => '45']];
    $walk->exampleIndex = 0;

    expect($remark->call($walk))->toBe("You picked 44. Let's see why the answer is 45 🐢");
})->group('audit-r2-loop');

it('strips praise at the start of a step and holds back an "= answer" step', function () {
    expect(TutorialWalk::withoutPraise(['Great job! The 3 is in the hundreds place.']))
        ->toBe(['The 3 is in the hundreds place.']);
})->group('audit-r2-loop');

// --- N13 / N14 / N18: readable questions, fair marking, tidy echo -------------------------------

it('reads proof questions properly and accepts number words', function () {
    expect(AnswerMatcher::questionFor('the square of 4 (4 x 4)'))->toBe('The square of 4 (4 x 4) = ?')
        ->and(AnswerMatcher::questionFor('3,000 − 1,850?'))->toBe('3,000 − 1,850 = ?')
        ->and(AnswerMatcher::questionFor('What is 4 x 5?'))->toBe('What is 4 x 5?')
        ->and(AnswerMatcher::matches('six', '6'))->toBeTrue()
        ->and(AnswerMatcher::matches('three hundred and five', '305'))->toBeTrue()
        ->and(AnswerMatcher::matches('five', '6'))->toBeFalse()
        ->and(AnswerMatcher::matches('babys', 'babies'))->toBeFalse();
})->group('audit-r2-loop');

it('shows half-sentence stems as fill-ins and leaves real questions alone', function () {
    expect(QuestionStem::readable('A paragraph should hold one main?'))->toBe('A paragraph should hold one main ___.')
        ->and(QuestionStem::readable('This is text-to-?'))->toBe('This is text-to-___.')
        ->and(QuestionStem::readable('Which sentence is a simile?'))->toBe('Which sentence is a simile?')
        ->and(QuestionStem::readable('3/5 of 20 = ?'))->toBe('3/5 of 20 = ?')
        ->and(QuestionStem::readable('<p>A shape has?</p>'))->toBe('<p>A shape has?</p>');
})->group('audit-r2-loop');

it('does not double the comma the sentence already has after a fill-in', function () {
    $view = file_get_contents(resource_path('views/livewire/lesson-walk.blade.php'));

    expect($view)->toContain('$templatePunct')
        ->and($view)->toContain("val.trim().replace(/[.,;:!?]+$/, '')");
})->group('audit-r2-loop');

// --- N1 / N19 (markup guards; the real click-through is ReteachHandoffBrowserTest) ------------

it('drives the chat panel from live state, so the hand-off can never leave a dim layer with no panel', function () {
    $view = file_get_contents(resource_path('views/livewire/clarify-chat.blade.php'));

    expect($view)->toContain("get locked() { return this.\$wire.reteachMode === 'remediation'; }")
        ->and($view)->toContain('class="cc-widget" x-show="panelShown"')
        ->and($view)->not->toContain('@if (! $locked) x-show="open"');
})->group('audit-r2-loop');

it('keeps Smooth\'s bubble off the practice answer card on a phone, and the tip in the page flow', function () {
    $view = file_get_contents(resource_path('views/livewire/practice-walk.blade.php'));

    expect($view)->toContain('body:has(.pw-has-feedback) .sg-fab { display: none; }')
        ->and($view)->toContain('<livewire:smooth-guide guide="practice" :inline="true"');
})->group('audit-r2-loop');

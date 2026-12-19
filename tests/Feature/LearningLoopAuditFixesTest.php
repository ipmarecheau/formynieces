<?php

use App\Livewire\LessonWalk;
use App\Livewire\ModuleEntry;
use App\Livewire\PracticeWalk;
use App\Livewire\ReteachWalk;
use App\Livewire\TutorialWalk;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Practice\Remediation;
use Illuminate\Support\Facades\Cache;
use Livewire\Livewire;

/**
 * Learning loop audit fixes (2026-12-14): the re-teach keeps her place and can be resumed, every
 * miss teaches, the answer never reaches the browser, and the screens read clearly on a phone.
 */
function llaChild(): User
{
    return User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now(),
        'welcomed_at' => now(), 'email_verified_at' => now(),
    ]);
}

function llaModule(int $order = 1): SyllabusModule
{
    return SyllabusModule::create([
        'subject' => 'Math', 'topic' => "Topic {$order}", 'sea_section' => 'A',
        'sequence_order' => $order, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
}

function llaQuestion(SyllabusModule $module, int $difficulty = 1, string $prompt = 'Pick B'): PracticeQuestion
{
    return PracticeQuestion::create([
        'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
        'prompt' => $prompt, 'options' => ['A', 'B', 'C', 'D'], 'correct_index' => 1,
        'explanation' => 'B is the second letter.', 'is_active' => true,
    ]);
}

/** A lesson whose one check teaches "y to i", with two same-rule practice words. */
function llaLesson(SyllabusModule $module): void
{
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => [
        ['type' => 'check', 'question' => 'Plural of city?', 'options' => ['citys', 'cities', 'cityes'], 'answer' => 1,
            'explain' => 'City ends in a consonant then y, so the y becomes i and we add es.',
            'rule' => 'consonant then y: change y to i and add es',
            'practiceItems' => [
                ['prompt' => "the plural of 'baby'", 'answer' => 'babies'],
                ['prompt' => "the plural of 'lady'", 'answer' => 'ladies'],
            ]],
        ['type' => 'text', 'content' => 'Well done.'],
    ]]);
}

// --- LL-30 / LL-31: the re-teach keeps her place and can be picked back up -------------------

it('tells her which rung she is back on after a re-teach', function () {
    $child = llaChild();
    $module = llaModule();
    llaQuestion($module, 5);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $module->id, 'status' => 'needs_work', 'current_rung' => 5]);

    session()->flash('reteachResumed', true);

    Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->assertSet('reteachSplash', false)
        ->assertSeeText("You're back on Tricky — get 3 in a row to climb.");
})->group('scenario:LL-30');

it('sends an open re-teach back to where she left it, from the level page and from practice', function () {
    $child = llaChild();
    $module = llaModule();
    llaLesson($module);
    llaQuestion($module);
    foreach (['check', 'lesson', 'tutorial'] as $stage) {   // she was in practice when the re-teach began
        ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => $stage, 'completed_at' => now()]);
    }
    $session = app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);

    // Lesson part not done yet → the level page and practice both lead to the lesson.
    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'progress')
        ->assertSet('nextStage', 'reteach')
        ->assertSee(route('practice.lesson', $module->id))
        ->assertSeeText('Finish relearning with Smooth →');

    Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->assertSet('reteachSplash', true)
        ->assertSet('reteachResuming', true)
        ->assertSee("Let's finish relearning this together!", false)
        ->call('enterReteach')
        ->assertRedirect(route('practice.lesson', $module->id));

    // The proof isn't reachable until the lesson part is done.
    Livewire::actingAs($child)->test(ReteachWalk::class, ['module' => $module])
        ->assertRedirect(route('practice.lesson', $module->id));

    app(Remediation::class)->markLessonDone($session);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSee(route('practice.reteach', $module->id))
        ->assertSeeText('just two quick answers to go');

    Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->call('enterReteach')
        ->assertRedirect(route('practice.reteach', $module->id));
})->group('scenario:LL-31');

it('lets an abandoned re-teach lapse after three days', function () {
    $child = llaChild();
    $module = llaModule();
    app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);

    $this->travel(ReteachSession::EXPIRY_DAYS + 1)->days();

    expect(app(Remediation::class)->activeSession($child->id, $module->id))->toBeNull()
        ->and(ReteachSession::where('student_id', $child->id)->first()->expired_at)->not->toBeNull();
})->group('scenario:LL-31');

it('finishes a re-teach that has nothing to prove instead of trapping her', function () {
    $child = llaChild();
    $module = llaModule();
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => [['type' => 'text', 'content' => 'Hi.']]]);
    $session = app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);
    app(Remediation::class)->markLessonDone($session);

    Livewire::actingAs($child)->test(ReteachWalk::class, ['module' => $module])
        ->assertRedirect(route('practice.walk', $module->id));

    expect(app(Remediation::class)->activeSession($child->id, $module->id))->toBeNull();
})->group('scenario:LL-31', 'scenario:LL-47');

// --- LL-35: every lesson miss teaches -------------------------------------------------------

it('coaches a lesson miss, turns the wrong pick off, and shows the answer and why after two', function () {
    $child = llaChild();
    $module = llaModule();
    llaLesson($module);

    $c = Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module]);
    $answer = (int) $c->get('lessonBlocks')[0]['answer'];
    [$wrong, $wrong2] = array_values(array_diff([0, 1, 2], [$answer]));

    $c->call('answerCheck', 0, $wrong)
        ->assertSee('Not yet — one more go.')
        ->assertSee('change y to i')                  // the rule, as a coach line
        ->assertSet('wrongPicks.0', [$wrong])
        ->call('answerCheck', 0, $wrong)              // the same pick again is ignored
        ->assertSet('wrongPicks.0', [$wrong])
        ->call('answerCheck', 0, $wrong2)             // second different miss → answer + why
        ->assertSet('revealedAnswers.0', true)
        ->assertSee('The answer is')
        ->assertSee('so the y becomes i');

    expect($c->instance()->canAdvance())->toBeTrue();   // never stuck on a check
})->group('scenario:LL-35');

// --- LL-36 / 37 / 39 / 40: practice --------------------------------------------------------

it('never puts the right answer or the working in the page', function () {
    $child = llaChild();
    $module = llaModule();
    llaQuestion($module);

    $c = Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module]);

    expect($c->get('question'))->not->toHaveKey('correct_index')
        ->not->toHaveKey('explanation');
    $c->assertDontSee('B is the second letter.');
})->group('scenario:LL-39');

it('strikes through her first pick and promises honestly what try 2 brings', function () {
    $child = llaChild();
    $module = llaModule();
    llaQuestion($module);

    Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->call('choose', 0)
        ->assertSet('firstPick', 0)
        ->assertSee("Try 2 of 2 — then I'll show you how it works.", false)
        ->assertDontSee('Smooth will pop in')
        ->assertSee('(already tried)')
        ->call('choose', 0)                           // the struck-through option does nothing
        ->assertSet('attemptsUsed', 1)
        ->call('choose', 2)
        ->assertSee('the answer is')   // loop re-audit 2 (N6): "You picked … · the answer is …"
        ->assertSee('B');
})->group('scenario:LL-36');

it('says when a slip restarts her in-a-row count', function () {
    $child = llaChild();
    $module = llaModule();
    llaQuestion($module, 1, 'One');
    llaQuestion($module, 1, 'Two');

    $c = Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->call('choose', 1)
        ->assertSet('currentStreak', 1)
        ->assertSee('1 of 3 in a row')
        ->call('next')
        ->call('choose', 0)
        ->call('choose', 2);   // a miss on both tries

    $c->assertSet('currentStreak', 0)
        ->assertSee('Your Easy streak starts again');
})->group('scenario:LL-37');

it('moves on by itself after a first-try right answer, but only from that question', function () {
    $child = llaChild();
    $module = llaModule();
    llaQuestion($module, 1, 'One');
    llaQuestion($module, 1, 'Two');

    $c = Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->call('choose', 1)
        ->assertSet('feedback.quick', true)
        ->assertSee('How?');
    $shownId = $c->get('question')['id'];

    $c->call('autoNext', $shownId + 999)             // a stale timer does nothing
        ->assertSet('feedback.quick', true)
        ->call('autoNext', $shownId)
        ->assertSet('feedback', null);

    expect($c->get('question')['id'])->not->toBe($shownId);
})->group('scenario:LL-40');

// --- LL-38: honest mastery ------------------------------------------------------------------

it('names only the rungs she climbed and offers the next level and the island', function () {
    $child = llaChild();
    [$module, $next] = [llaModule(1), llaModule(2)];
    $q = llaQuestion($module, 5);
    llaQuestion($next);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $module->id, 'status' => 'mastered', 'current_rung' => 5]);
    PracticeAttempt::create(['student_id' => $child->id, 'practice_question_id' => $q->id, 'module_id' => $module->id, 'difficulty' => 5, 'attempt' => 1, 'is_correct' => true]);

    $c = Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->assertSet('climbedText', 'Tricky')
        ->assertSee('You climbed Tricky on')
        ->assertDontSee('Easy, Medium and Tricky')
        ->assertSee('Back to the island');

    $c->assertSet('nextLevelId', $next->id)
        ->assertSee(route('practice.enter', $next->id))
        ->assertSee('Next level →');
})->group('scenario:LL-38');

// --- LL-41: a half-finished quick check resumes ---------------------------------------------

it('resumes a quick check she left part-way instead of counting it as done', function () {
    $child = llaChild();
    $module = llaModule();
    llaLesson($module);
    foreach ([1, 1, 3, 3, 5, 5] as $d) {
        llaQuestion($module, $d, "Q{$d}".uniqid());
    }

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->call('beginCheck')
        ->call('answerCheck', 1)
        ->call('answerCheck', 1);   // 2 of 6 answered, then she leaves

    $back = Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('nextStage', 'check')
        ->assertSet('stagesDone.check', false)
        ->assertSeeText('Finish your quick check (2 of 6 done) →')   // loop re-audit 2 (N10): answers done, not the next question number
        ->call('resumeCheck')
        ->assertSet('phase', 'check')
        ->assertSet('checkIndex', 2);

    foreach (range(1, 4) as $_) {
        $back->call('answerCheck', 1);
    }

    expect(Cache::get('check-progress:'.$child->id.':'.$module->id))->toBeNull();
})->group('scenario:LL-41');

// --- LL-42: the re-teach counts checks and returns her to the missed block ------------------

it('counts checks in a re-teach and returns her to the block she missed', function () {
    $child = llaChild();
    $module = llaModule();
    llaLesson($module);
    app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);

    $c = Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module])
        ->assertSee('Checks: 0 of 1');
    $answer = (int) $c->get('lessonBlocks')[0]['answer'];
    [$wrong, $wrong2] = array_values(array_diff([0, 1, 2], [$answer]));

    $c->call('answerCheck', 0, $wrong)->call('answerCheck', 0, $wrong2)
        ->call('enterRemediation')
        ->call('onRemediationReturn')
        ->assertDispatched('lesson-resumed', block: 0)
        ->assertSet('wrongPicks', []);
})->group('scenario:LL-42');

// --- LL-45: worked examples ----------------------------------------------------------------

it('holds back the concluding step of a "which one" example and strips canned praise', function () {
    $steps = TutorialWalk::holdBackAnswer([
        'A prime number has exactly two factors.',
        '9 = 3 x 3, so 9 is not prime.',
        'So, 13 is prime!',
        'Check: 13 only divides by 1 and 13.',
    ], '13', 'Which one is prime: 9, 13 or 15?');

    expect($steps)->toHaveCount(3)
        ->and($steps[1])->not->toContain('13')
        ->and($steps[2])->toContain('So, 13 is prime!');

    expect(TutorialWalk::withoutPraise(['Add the ones. Great job!', 'Well done! 🎉']))
        ->toBe(['Add the ones.']);
})->group('scenario:LL-45');

// --- LL-43 / 44 / 46 / 47 / 48 / 49: the screens --------------------------------------------

it('keeps the chat calm, lets her peek at the lesson, and nudges with the rule opening', function () {
    $view = file_get_contents(resource_path('views/livewire/clarify-chat.blade.php'));
    $chat = file_get_contents(app_path('Livewire/ClarifyChat.php'));

    expect($view)->toContain('chat-peek')->not->toMatch('/@keyframes\s+\w*[sS]hake/')
        ->and($chat)->toContain("Let's try once more")
        ->and($chat)->toContain('restated a {$subject} rule')
        ->and($chat)->not->toContain('function startFinal');
})->group('scenario:LL-43');

it('puts the lesson tip in the page with a title, not floating over the lesson', function () {
    expect(file_get_contents(resource_path('views/livewire/lesson-walk.blade.php')))
        ->toContain(':inline="true"')
        ->and(file_get_contents(resource_path('views/livewire/smooth-guide.blade.php')))
        ->toContain('Want a quick tip from Smooth?');
})->group('scenario:LL-44');

it('drops purple, white-on-gold and sub-13px labels from the loop screens', function () {
    foreach (['lesson-walk', 'practice-walk', 'module-entry', 'tutorial-walk', 'reteach-walk'] as $name) {
        $view = file_get_contents(resource_path("views/livewire/{$name}.blade.php"));
        expect($view)->not->toContain('#a855f7')->not->toContain('#f0abfc')->not->toContain('#c084fc')
            ->not->toMatch('/font-size:\s*1[0-2]px/')
            ->not->toMatch('/#f6b71e\);[^}]*color:\s*(#fff|white)/');
    }
    expect(file_get_contents(resource_path('views/livewire/module-entry.blade.php')))->not->toContain('📖');
})->group('scenario:LL-46');

it('gives every empty loop screen a way forward', function () {
    $child = llaChild();
    $module = llaModule();

    Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module])
        ->assertSee('More practice for this one is coming soon!')
        ->assertSee('Back to the island')
        ->assertSee(route('practice.lesson', $module->id));
})->group('scenario:LL-47');

it('keeps the island page inside a phone screen', function () {
    expect(file_get_contents(resource_path('views/voyage/island.blade.php')))
        ->toContain('overflow-x: clip')
        ->toContain('vy-back-long');
})->group('scenario:LL-48');

it('calls practice steps rungs and tells the parent a level was mastered', function () {
    // LL-60/61: clearing Tricky tells the parent the level was learned; the re-check, that it was mastered.
    expect(file_get_contents(app_path('Services/Practice/RecordPracticeAttempt.php')))
        ->toContain('Level learned! ⭐')->not->toContain('Island mastered');
    expect(file_get_contents(app_path('Services/Practice/CompetencyCheck.php')))
        ->toContain('Level mastered! 🏆')->not->toContain('Island mastered')
        ->and(config('guides.practice.lines') ?? config('guides.practice'))->not->toBeNull();
    expect(file_get_contents(resource_path('views/livewire/practice-walk.blade.php')))->not->toContain('step {{');
})->group('scenario:LL-49');

<?php

use App\Livewire\LessonWalk;
use App\Livewire\PracticeWalk;
use App\Livewire\ReteachWalk;
use App\Models\Lesson;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Practice\QuestionExposure;
use App\Services\Practice\Remediation;
use Livewire\Livewire;

function rwStudent(string $suffix): User
{
    return User::create([
        'name' => 'Maya', 'email' => "maya-rw-{$suffix}@test.com",
        'password' => bcrypt('secret'), 'role' => 'student', 'onboarding_completed_at' => now(),
    ]);
}

/** LL-14 (entry wiring) — a second hard miss at D5 shows the re-teach hand-off splash, then routes in on tap. */
it('pulls her into the re-teach from practice on a triggering hard miss', function () {
    $student = rwStudent('entry');
    $module = SyllabusModule::factory()->create();   // no lesson -> ungated, practice is open
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'needs_work', 'current_rung' => 5]);

    $q1 = PracticeQuestion::factory()->create(['module_id' => $module->id, 'difficulty' => 5, 'prompt' => 'q1', 'options' => ['a', 'b', 'c', 'd'], 'correct_index' => 1]);
    PracticeQuestion::factory()->create(['module_id' => $module->id, 'difficulty' => 5, 'prompt' => 'q2', 'options' => ['a', 'b', 'c', 'd'], 'correct_index' => 1]);

    // One prior resolved hard miss at D5 (on q1), and mark it seen so practice serves q2 next.
    PracticeAttempt::create(['student_id' => $student->id, 'practice_question_id' => $q1->id, 'module_id' => $module->id, 'difficulty' => 5, 'attempt' => 1, 'is_correct' => false]);
    PracticeAttempt::create(['student_id' => $student->id, 'practice_question_id' => $q1->id, 'module_id' => $module->id, 'difficulty' => 5, 'attempt' => 2, 'is_correct' => false]);
    app(QuestionExposure::class)->record($student->id, $q1->content_hash, 'practice');

    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module])
        ->call('choose', 0)   // first-try miss -> retry (option 0 is now struck through, LL-36)
        ->call('choose', 2)   // second miss -> hard miss -> two in a row at D5 -> re-teach hand-off
        ->assertSet('reteachSplash', true)                         // warm splash first, never an abrupt jump
        ->assertNoRedirect()
        ->call('enterReteach')                                     // she taps "Let's revisit it →"
        ->assertRedirect(route('practice.lesson', $module->id));   // re-teach begins by re-walking the lesson

    // The session is opened the moment she is pulled in, so the lesson page sees it on arrival.
    expect(app(Remediation::class)->activeSession($student->id, $module->id))->not->toBeNull();
})->group('scenario:LL-14');

/** LL-15/31/33 (relearn) — finishing the lesson goes straight to the proof (no chat review) and is remembered. */
it('re-walks the lesson and goes straight to the proof, remembering the lesson part is done', function () {
    $student = rwStudent('relearn');
    $module = SyllabusModule::factory()->create();
    Lesson::create(['module_id' => $module->id, 'is_published' => true, 'title' => 'Lesson', 'blocks' => [
        ['type' => 'text', 'content' => 'First idea.'],
        ['type' => 'text', 'content' => 'Second idea.'],
    ]]);
    app(Remediation::class)->start($student->id, $module->id, ReteachSession::TRIGGER_STREAK);

    Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module])
        ->assertSet('reteach', true)
        ->call('next')                              // reveal block 2 -> lesson complete
        ->assertSet('lessonComplete', true)
        ->assertNotDispatched('smooth-reinforce')   // no per-block prompting
        ->assertNotDispatched('reteach-final')      // LL-33: no second review in the chat
        ->assertSet('finalDone', true)
        ->assertSet('paused', false)
        ->assertSee(route('practice.reteach', $module->id))       // the proof is the next step
        ->assertDontSee('Smooth has 3 examples');

    // LL-31: the level page and the proof know the lesson part is done.
    expect(app(Remediation::class)->activeSession($student->id, $module->id)->lessonDone())->toBeTrue();
})->group('scenario:LL-15', 'scenario:LL-31', 'scenario:LL-33');

/** LL-15/24/26/27 — a missed block hands its OWN rule to the chat; wrong re-asks advance the cycle; three → "in progress". */
it('remediates the missed block with its own rule and lands in progress after three cycles', function () {
    $student = rwStudent('miss');
    $module = SyllabusModule::factory()->create();
    Lesson::create(['module_id' => $module->id, 'is_published' => true, 'title' => 'Lesson', 'blocks' => [
        ['type' => 'check', 'question' => 'Plural of city?', 'options' => ['citys', 'cities', 'cityes'], 'answer' => 1, 'explain' => 'y to i',
            'rule' => 'consonant then y: change y to i and add es',
            'practiceItems' => [
                ['prompt' => "the plural of 'baby'", 'answer' => 'babies'],
                ['prompt' => "the plural of 'lady'", 'answer' => 'ladies'],
                ['prompt' => "the plural of 'penny'", 'answer' => 'pennies'],
            ],
        ],
    ]]);
    app(Remediation::class)->start($student->id, $module->id, ReteachSession::TRIGGER_STREAK);

    $c = Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module]);
    // Options are shuffled on mount — derive the wrong indices rather than assuming index 0.
    [$wrong, $wrong2] = array_values(array_diff([0, 1, 2], [(int) $c->get('lessonBlocks')[0]['answer']]));
    $c->assertSet('reteach', true)
        ->call('answerCheck', 0, $wrong)            // 1st wrong -> retry (two tries)
        ->assertSet('handoffSplash', false)
        ->call('answerCheck', 0, $wrong)            // LL-35: the same wrong pick is turned off — ignored
        ->assertSet('handoffSplash', false)
        ->call('answerCheck', 0, $wrong2)           // 2nd different wrong -> hand-off splash
        ->assertSet('handoffSplash', true)
        ->call('enterRemediation')                  // cycle 1 -> chat gets THIS block's rule + first same-rule word
        ->assertSet('remediationCycle', 1)
        ->assertSet('paused', true)
        ->assertDispatched('reteach-miss', function (string $event, array $params): bool {
            return str_contains($params['rule'] ?? '', 'change y to i')      // LL-24: the block's own rule
                && ($params['item']['answer'] ?? '') === 'babies';
        });

    // Cycle 1 → re-ask wrong → cycle 2 → re-ask wrong → cycle 3 → re-ask wrong → in progress (LL-26/27).
    $c->call('onRemediationReturn')->assertSet('paused', false);
    expect($c->get('checkResults'))->not->toHaveKey(0);      // the block is re-asked
    $c->call('answerCheck', 0, $wrong)->assertSet('remediationCycle', 2);
    $c->call('onRemediationReturn')->call('answerCheck', 0, $wrong)->assertSet('remediationCycle', 3);
    $c->call('onRemediationReturn')->call('answerCheck', 0, $wrong2)
        ->assertSet('lessonInProgress', true)
        ->assertSet('paused', false);

    $session = ReteachSession::where('student_id', $student->id)->where('module_id', $module->id)->first();
    expect($session->left_in_progress_at)->not->toBeNull();
})->group('scenario:LL-15', 'scenario:LL-26', 'scenario:LL-27');

/** LL-15 — a correct re-ask after remediation resolves it and continues the lesson. */
it('resolves the remediation when she gets the re-asked block right', function () {
    $student = rwStudent('resolve');
    $module = SyllabusModule::factory()->create();
    Lesson::create(['module_id' => $module->id, 'is_published' => true, 'title' => 'Lesson', 'blocks' => [
        ['type' => 'check', 'question' => 'Plural of city?', 'options' => ['citys', 'cities', 'cityes'], 'answer' => 1,
            'rule' => 'change y to i and add es', 'practiceItems' => [['prompt' => "the plural of 'baby'", 'answer' => 'babies']]],
    ]]);
    app(Remediation::class)->start($student->id, $module->id, ReteachSession::TRIGGER_STREAK);

    $c = Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module]);
    // Options are shuffled on mount — read the remapped correct index so the miss/hit are real.
    $correct = (int) $c->get('lessonBlocks')[0]['answer'];
    [$wrong, $wrong2] = array_values(array_diff([0, 1, 2], [$correct]));
    $c->call('answerCheck', 0, $wrong)->call('answerCheck', 0, $wrong2)   // two misses -> splash
        ->call('enterRemediation')->assertSet('remediationCycle', 1)
        ->call('onRemediationReturn')
        ->call('answerCheck', 0, $correct)                      // correct re-ask -> resolved
        ->assertSet('remediationCycle', 0)
        ->assertSet('lessonComplete', true)
        ->assertSet('finalDone', true);
})->group('scenario:LL-15');

/** LL-16/24/30/33 — two correct TYPED proofs (the lesson's own same-rule words) complete it; she keeps her rung. */
it('completes the re-teach after two typed proofs and returns to practice on her rung', function () {
    $student = rwStudent('exit');
    $module = SyllabusModule::factory()->create();
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'needs_work', 'current_rung' => 5, 'current_streak' => 1]);
    Lesson::create(['module_id' => $module->id, 'is_published' => true, 'title' => 'L', 'blocks' => [
        ['type' => 'check', 'question' => 'q', 'options' => ['a', 'b'], 'answer' => 1, 'rule' => 'change y to i',
            'practiceItems' => [
                ['prompt' => "the plural of 'baby'", 'answer' => 'babies'],
                ['prompt' => "the plural of 'lady'", 'answer' => 'ladies'],
                ['prompt' => "the plural of 'penny'", 'answer' => 'pennies'],
            ],
        ],
    ]]);
    $session = app(Remediation::class)->start($student->id, $module->id, ReteachSession::TRIGGER_STREAK);
    app(Remediation::class)->markLessonDone($session);

    Livewire::actingAs($student)->test(ReteachWalk::class, ['module' => $module])
        ->set('typed', 'Babies.')->call('submit')->call('nextQuestion')   // proof 1 (LL-34: case + full stop ignored)
        ->set('typed', 'ladies')->call('submit')                          // proof 2 -> complete
        ->assertRedirect(route('practice.walk', $module->id));

    $progress = StudentProgress::where('student_id', $student->id)->where('module_id', $module->id)->first();
    expect($progress->current_rung)->toBe(5);        // LL-30: the rung she left — never moved
    expect(app(Remediation::class)->activeSession($student->id, $module->id))->toBeNull();   // completed
})->group('scenario:LL-16');

/** LL-15/33 — a first miss on a proof gives the rule as a hint; a second reveals the answer kindly. */
it('hints with the rule, then reveals the answer kindly on a missed proof', function () {
    $student = rwStudent('teach');
    $module = SyllabusModule::factory()->create();
    Lesson::create(['module_id' => $module->id, 'is_published' => true, 'title' => 'L', 'blocks' => [
        ['type' => 'check', 'question' => 'q', 'options' => ['a', 'b'], 'answer' => 1, 'rule' => 'change y to i and add es',
            'practiceItems' => [['prompt' => "the plural of 'baby'", 'answer' => 'babies']]],
    ]]);
    $session = app(Remediation::class)->start($student->id, $module->id, ReteachSession::TRIGGER_WINDOW);
    app(Remediation::class)->markLessonDone($session);

    Livewire::actingAs($student)->test(ReteachWalk::class, ['module' => $module])
        ->set('typed', 'babys')->call('submit')      // first miss
        ->assertSee('change y to i')                  // the rule, as a clue
        ->assertDontSee('babies')                     // the answer is not given away yet
        ->set('typed', 'babyes')->call('submit')     // second miss
        ->assertSee('babies')                         // the answer, revealed kindly
        ->assertSee('Try another');
})->group('scenario:LL-15', 'scenario:LL-33');

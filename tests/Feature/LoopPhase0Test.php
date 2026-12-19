<?php

use App\Livewire\ClarifyChat;
use App\Livewire\LessonWalk;
use App\Models\Lesson;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentGuidedTime;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\LlmService;
use App\Services\Safety\ChildSafetyModerator;
use App\Services\Safety\SafetyResult;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/** Learning loop v2, Phase 0 — the traps the loop audit found (LL-50..53). */
function p0Student(): User
{
    return User::create([
        'name' => 'Asha', 'email' => 'asha-p0@test.com', 'password' => 'secret',
        'role' => 'student', 'onboarding_completed_at' => now(),
    ]);
}

function p0Module(): SyllabusModule
{
    $module = SyllabusModule::create([
        'subject' => 'ELA', 'topic' => 'Spelling: Plurals', 'sea_section' => 'A',
        'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'Plurals.', 'resources' => [],
    ]);
    Lesson::create(['module_id' => $module->id, 'title' => 'Plurals', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'When a word ends in a consonant then y, change the y to i and add es.'],
        ['type' => 'check', 'content' => 'Plural of baby?', 'options' => ['babys', 'babies'], 'answer' => 1,
            'rule' => 'When a word ends in a consonant then y, change the y to i and add es.'],
    ]]);

    return $module;
}

function p0Reteach(User $student, SyllabusModule $module): ReteachSession
{
    return ReteachSession::create([
        'student_id' => $student->id, 'module_id' => $module->id,
        'trigger' => ReteachSession::TRIGGER_STREAK, 'started_at' => now(),
    ]);
}

function p0Moderator(SafetyResult $result): void
{
    $moderator = Mockery::mock(ChildSafetyModerator::class);
    $moderator->shouldReceive('moderate')->andReturn($result);
    test()->instance(ChildSafetyModerator::class, $moderator);
}

/** Open the say-back step: a wrong same-rule answer makes Smooth explain the rule and ask for it back. */
function p0SaybackChat(User $student, SyllabusModule $module)
{
    return Livewire::actingAs($student)
        ->test(ClarifyChat::class, ['moduleId' => $module->id])
        ->call('startRemediation', 'When a word ends in a consonant then y, change the y to i and add es.', ['prompt' => "the plural of 'baby'", 'answer' => 'babies'])
        ->set('draft', 'babys')->call('send')
        ->assertSet('remStep', 'sayback');
}

it('judges the say-back by its key words when the AI budget is spent', function () {
    config(['services.llm.monthly_soft_cap_usd' => 0, 'services.llm.monthly_cap_usd' => 0]);
    $student = p0Student();
    $module = p0Module();
    p0Reteach($student, $module);

    // With no budget the moderator falls back and fails closed — that must not loop the say-back.
    $moderator = Mockery::mock(ChildSafetyModerator::class);
    $moderator->shouldReceive('moderate')->andReturn(SafetyResult::blocked());
    $this->instance(ChildSafetyModerator::class, $moderator);

    p0SaybackChat($student, $module)
        ->set('draft', 'if it ends in consonant y you change the y to i and add es')->call('send')
        ->assertSet('reteachMode', 'dormant')
        ->assertDispatched('remediation-return')
        ->assertDontSee('keep our chat about the lesson');
})->group('scenario:LL-50');

it('falls back to the key-word check when the judge cannot be reached', function () {
    $student = p0Student();
    $module = p0Module();
    p0Reteach($student, $module);

    $moderator = Mockery::mock(ChildSafetyModerator::class);
    $moderator->shouldReceive('moderate')->andReturn(SafetyResult::safe());
    $this->instance(ChildSafetyModerator::class, $moderator);
    $llm = Mockery::mock(LlmService::class);
    $llm->shouldReceive('completeJson')->andReturn([]);   // the judge gave no verdict
    $this->instance(LlmService::class, $llm);

    p0SaybackChat($student, $module)
        ->set('draft', 'change the y to i then add es')->call('send')
        ->assertSet('reteachMode', 'dormant')
        ->assertDispatched('remediation-return');
})->group('scenario:LL-50');

it('still withholds a genuinely unsafe say-back', function () {
    $student = p0Student();
    $module = p0Module();
    p0Reteach($student, $module);

    $moderator = Mockery::mock(ChildSafetyModerator::class);
    $moderator->shouldReceive('moderate')->andReturn(SafetyResult::unsafe('Violent crimes', false));
    $this->instance(ChildSafetyModerator::class, $moderator);

    p0SaybackChat($student, $module)
        ->set('draft', 'i will say something really unsafe here')->call('send')
        ->assertSet('remStep', 'sayback')
        ->assertSee('keep our chat about the lesson');
})->group('scenario:LL-50');

it('never accepts key-mashing, a single word or idk as a say-back', function (string $mash) {
    $student = p0Student();
    $module = p0Module();
    p0Reteach($student, $module);

    $moderator = Mockery::mock(ChildSafetyModerator::class);
    $moderator->shouldReceive('moderate')->andReturn(SafetyResult::safe());
    $this->instance(ChildSafetyModerator::class, $moderator);
    $llm = Mockery::mock(LlmService::class);
    $llm->shouldReceive('completeJson')->never();   // gibberish never reaches (or fools) the judge
    $this->instance(LlmService::class, $llm);

    p0SaybackChat($student, $module)
        ->set('draft', $mash)->call('send')
        ->assertSet('remStep', 'sayback')
        ->assertSee('Finish it in your own words');
})->with(['asdfghjkl', 'jjjjjjjj kkkkk', 'idk', 'babies', 'qwrtp zxcvb'])->group('scenario:LL-51');

it('moves on after three unclear say-backs so she is never stuck', function () {
    $student = p0Student();
    $module = p0Module();
    p0Reteach($student, $module);
    p0Moderator(SafetyResult::safe());

    p0SaybackChat($student, $module)
        ->set('draft', 'asdf')->call('send')
        ->set('draft', 'idk')->call('send')
        ->set('draft', 'hmm')->call('send')
        ->assertSet('reteachMode', 'dormant')
        ->assertDispatched('remediation-return');
})->group('scenario:LL-51');

it('keeps the re-teach lesson open when her guided time runs out', function () {
    $student = p0Student();
    $module = p0Module();
    p0Reteach($student, $module);
    StudentGuidedTime::create(['student_id' => $student->id, 'day' => Carbon::today()->toDateString(), 'active_seconds' => 7200]);

    Livewire::actingAs($student)
        ->test(LessonWalk::class, ['module' => $module])
        ->assertSet('reteach', true)
        ->assertSet('guidedLocked', false);
})->group('scenario:LL-52');

it('only offers Keep practising on the guided-time page when practice is open', function () {
    $student = p0Student();
    $module = p0Module();
    // A gated level (lesson + Easy questions) whose worked examples she has not finished: practice is locked.
    PracticeQuestion::create([
        'module_id' => $module->id, 'subject' => 'ELA', 'sea_section' => 'A', 'difficulty' => 1, 'sequence_order' => 1,
        'prompt' => 'Plural of lady?', 'options' => ['ladys', 'ladies', 'ladyes', 'lady'], 'correct_index' => 1, 'is_active' => true,
    ]);
    StudentGuidedTime::create(['student_id' => $student->id, 'day' => Carbon::today()->toDateString(), 'active_seconds' => 7200]);

    Livewire::actingAs($student)
        ->test(LessonWalk::class, ['module' => $module])
        ->assertSet('guidedLocked', true)
        ->assertDontSee('Keep practising')
        ->assertSee('Back to my Voyage');
})->group('scenario:LL-52');

it('answers a lesson question during a re-teach', function () {
    $student = p0Student();
    $module = p0Module();
    p0Reteach($student, $module);
    p0Moderator(SafetyResult::safe());

    $llm = Mockery::mock(LlmService::class);
    $llm->shouldReceive('chat')->once()->andReturn('Look at the letter before the y — is it a vowel? 🐢');
    $this->instance(LlmService::class, $llm);

    Livewire::actingAs($student)
        ->test(ClarifyChat::class, ['moduleId' => $module->id])
        ->assertSet('reteach', true)
        ->set('draft', 'why does baby change but boy does not?')->call('send')
        ->assertSee('is it a vowel')
        ->assertDontSee('continue the lesson');
})->group('scenario:LL-53');

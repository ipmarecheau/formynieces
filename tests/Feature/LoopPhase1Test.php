<?php

use App\Livewire\LessonWalk;
use App\Livewire\ModuleEntry;
use App\Livewire\PracticeWalk;
use App\Livewire\ReteachWalk;
use App\Livewire\TutorialWalk;
use App\Livewire\WarmupWalk;
use App\Models\ClassPlanTopic;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Notifications\StuckLevelNotification;
use App\Services\Classes\ClassBrief;
use App\Services\Practice\RecordPracticeAttempt;
use App\Services\Practice\StuckLadder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Notification;
use Livewire\Livewire;

/** Learning loop v2, Phase 1 — the stuck ladder (LL-54..59). */
afterEach(fn () => Carbon::setTestNow());

function p1Student(string $name = 'Asha'): User
{
    $guardian = User::create([
        'name' => 'Grown-up of '.$name, 'email' => strtolower($name).'-p1-parent@test.com', 'password' => 'secret',
        'role' => 'guardian', 'email_verified_at' => now(),
    ]);

    return User::create([
        'name' => $name.' Ramdial', 'email' => strtolower($name).'-p1@test.com', 'password' => 'secret',
        'role' => 'student', 'parent_id' => $guardian->id, 'onboarding_completed_at' => now(),
    ]);
}

function p1Module(string $topic = 'Number: Place Value', ?SyllabusModule $prerequisite = null): SyllabusModule
{
    $module = SyllabusModule::create([
        'subject' => 'Math', 'topic' => $topic, 'sea_section' => 'A',
        'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'A level.', 'resources' => [],
    ]);
    if ($prerequisite !== null) {
        $module->prerequisites()->attach($prerequisite->id);
    }

    return $module;
}

/** @return list<PracticeQuestion> */
function p1Questions(SyllabusModule $module, int $difficulty, int $count): array
{
    $made = [];
    for ($i = 1; $i <= $count; $i++) {
        $made[] = PracticeQuestion::create([
            'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
            'sequence_order' => $i, 'prompt' => "Q{$difficulty}-{$i} on {$module->topic}: what is the 4 in 3,415 worth?",
            'options' => ['4', '40', '400', '4,000'], 'correct_index' => 2, 'is_active' => true,
            'explanation' => 'The 4 is in the hundreds place, so it is worth 400.',
        ]);
    }

    return $made;
}

function p1Progress(User $student, SyllabusModule $module, array $attributes = []): StudentProgress
{
    return StudentProgress::create(array_merge([
        'student_id' => $student->id, 'module_id' => $module->id, 'status' => 'needs_work',
        'current_rung' => 3, 'current_streak' => 0, 'streak_question_ids' => [],
    ], $attributes));
}

/* ───────────── LL-54 ───────────── */

it('counts ten answers on one rung without clearing it as stuck', function () {
    $student = p1Student();
    $module = p1Module();
    $questions = p1Questions($module, 3, 12);
    p1Progress($student, $module);

    // Nine resolved answers that never make three in a row nor two hard misses in a row: right, miss, right, miss…
    foreach (array_slice($questions, 0, 9) as $i => $q) {
        $right = $i % 2 === 0;
        PracticeAttempt::create(['student_id' => $student->id, 'practice_question_id' => $q->id, 'module_id' => $module->id,
            'difficulty' => 3, 'attempt' => $right ? 1 : 2, 'is_correct' => $right, 'chosen_index' => $right ? 2 : 0]);
    }
    expect(app(StuckLadder::class)->wheelSpinning($student->id, $module->id, 3))->toBeFalse();

    // The tenth answer (a right one) is the cap: she is stuck — round 1 is Smooth's re-teach.
    $component = Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module]);
    $component->call('choose', 2)->assertSet('reteachSplash', true);

    expect(StudentProgress::where('student_id', $student->id)->value('help_rounds'))->toBe(1)
        ->and(ReteachSession::where('student_id', $student->id)->whereNull('completed_at')->count())->toBe(1);
})->group('scenario:LL-54');

/* ───────────── LL-55 ───────────── */

it('rests the level until tomorrow when she is stuck a second time, and no door loops her back in', function () {
    $student = p1Student();
    $module = p1Module();
    p1Questions($module, 3, 3);
    Lesson::create(['module_id' => $module->id, 'title' => 'Place value', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'Each place is worth ten times the place to its right.'],
    ]]);
    p1Progress($student, $module, ['help_rounds' => 1]);
    ReteachSession::create(['student_id' => $student->id, 'module_id' => $module->id, 'trigger' => 'streak', 'started_at' => now()]);

    expect(app(StuckLadder::class)->onStuck($student->id, $module->id, 'streak'))->toBe('parked');

    $progress = StudentProgress::where('student_id', $student->id)->first();
    expect($progress->help_rounds)->toBe(2)
        ->and($progress->parked_until->toDateString())->toBe(now()->addDay()->toDateString())
        ->and($progress->reopen_step)->toBe(StuckLadder::REOPEN_WARMUP)
        ->and(ReteachSession::whereNull('completed_at')->whereNull('expired_at')->count())->toBe(0);

    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module])
        ->assertSet('resting', true)->assertSet('question', null)->assertSet('reteachSplash', false)
        ->assertSee('rest until tomorrow');
    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'resting')->assertSee('resting until tomorrow');
    Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module])
        ->assertSet('reteach', false);
    Livewire::actingAs($student)->test(ReteachWalk::class, ['module' => $module])
        ->assertRedirect(route('practice.enter', $module));
})->group('scenario:LL-55');

it('keeps her other levels open while one rests', function () {
    $student = p1Student();
    $resting = p1Module('Number: Place Value');
    $other = p1Module('Number: Rounding');
    p1Questions($resting, 3, 3);
    p1Questions($other, 1, 3);
    p1Progress($student, $resting, ['help_rounds' => 2, 'parked_until' => now()->addDay()->startOfDay(), 'reopen_step' => 'warmup']);

    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $other])
        ->assertSet('resting', false)
        ->assertNotSet('question', null);
})->group('scenario:LL-55');

/* ───────────── LL-56 ───────────── */

it('reopens a rested level with a prerequisite warm-up, then the worked examples, then practice on the same rung', function () {
    $student = p1Student();
    $underneath = p1Module('Number: Counting in tens');
    $module = p1Module('Number: Place Value', $underneath);
    p1Questions($underneath, 1, 4);
    p1Questions($module, 1, 3);
    p1Questions($module, 3, 3);
    p1Progress($student, $module, ['help_rounds' => 2, 'parked_until' => now()->addDay()->startOfDay(), 'reopen_step' => 'warmup']);

    Carbon::setTestNow(now()->addDay()->addHour());   // the next day: the rest is over
    // Her week's plan sent her to this level (its island is otherwise locked behind the skill underneath).
    WeeklyTarget::create(['student_id' => $student->id, 'module_id' => $module->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);

    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('nextStage', 'warmup')->assertSee('quick warm-up');
    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module])
        ->assertRedirect(route('practice.warmup', $module));

    $warmup = Livewire::actingAs($student)->test(WarmupWalk::class, ['module' => $module])
        ->assertSee('From: ')                     // the questions come from the skill underneath
        ->assertSee('Counting in tens');
    foreach ([0, 2, 2] as $pick) {
        $warmup->call('choose', $pick)->assertSee('hundreds place')->call('next');   // each answer explained
    }
    $warmup->assertSet('done', true)->assertSee('worked examples');
    expect(StudentProgress::where('student_id', $student->id)->value('reopen_step'))->toBe(StuckLadder::REOPEN_EXAMPLES);

    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module])
        ->assertRedirect(route('practice.tutorial', $module));

    // She walks the worked examples again; finishing them opens practice on the rung she was on.
    app(StuckLadder::class)->finishReopenStep($student->id, $module->id, StuckLadder::REOPEN_EXAMPLES);
    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module])
        ->assertSet('resting', false)
        ->assertSet('currentRung', 3)
        ->assertSet('currentStreak', 0)
        ->assertNotSet('question', null);
})->group('scenario:LL-56');

it('clears the examples step when she finishes the worked examples', function () {
    $student = p1Student();
    $module = p1Module();
    p1Questions($module, 1, 3);
    p1Progress($student, $module, ['help_rounds' => 2, 'reopen_step' => 'examples']);
    ModuleStageCompletion::create(['student_id' => $student->id, 'module_id' => $module->id, 'stage' => 'tutorial', 'completed_at' => now()]);

    $walk = Livewire::actingAs($student)->test(TutorialWalk::class, ['module' => $module]);
    for ($i = 0; $i < 3 && $walk->get('phase') !== 'done'; $i++) {
        while ($walk->get('phase') === 'walk') {
            $walk->call('nextStep');
        }
        $walk->call('predict', 0)->call('continueExample');
    }

    expect(StudentProgress::where('student_id', $student->id)->value('reopen_step'))->toBeNull();
})->group('scenario:LL-56');

/* ───────────── LL-57 ───────────── */

it('sends her grown-up one specific note when she is still stuck after the rest', function () {
    Notification::fake();
    $student = p1Student();
    $module = p1Module();
    [$q] = p1Questions($module, 3, 1);
    Lesson::create(['module_id' => $module->id, 'title' => 'Place value', 'is_published' => true, 'blocks' => [
        ['type' => 'check', 'content' => 'Value of 4 in 3,415?', 'options' => ['4', '400'], 'answer' => 1,
            'rule' => 'A digit is worth its place: ones, tens, hundreds, thousands.'],
    ]]);
    PracticeAttempt::create(['student_id' => $student->id, 'practice_question_id' => $q->id, 'module_id' => $module->id,
        'difficulty' => 3, 'attempt' => 2, 'is_correct' => false, 'chosen_index' => 0]);
    p1Progress($student, $module, ['help_rounds' => 2]);

    expect(app(StuckLadder::class)->onStuck($student->id, $module->id, 'streak'))->toBe('parked');

    Notification::assertSentTo($student->guardian, StuckLevelNotification::class, function (StuckLevelNotification $note) {
        $mail = implode(' ', $note->toMail($note->student->guardian)->introLines);

        return $note->details['wrong'] === '4' && $note->details['right'] === '400'
            && str_contains($mail, 'Place Value') && str_contains($mail, 'they often answer "4"')
            && str_contains($mail, 'A digit is worth its place');
    });

    // Stuck again the same week: the level rests again, but her grown-up is not told twice.
    app(StuckLadder::class)->onStuck($student->id, $module->id, 'streak');
    Notification::assertSentToTimes($student->guardian, StuckLevelNotification::class, 1);
})->group('scenario:LL-57');

it('lists her as stuck in the teacher brief once the ladder has taken over', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-14 15:00', 'America/Port_of_Spain'));
    $student = p1Student();
    $student->update(['target_sea_year' => 2028, 'email_verified_at' => now()]);
    $module = SyllabusModule::factory()->create(['topic' => 'Equivalent fractions']);
    ClassPlanTopic::create(['class_group' => 'foundation', 'syllabus_module_id' => $module->id, 'class_date' => '2026-12-14', 'position' => 1]);
    p1Progress($student, $module, ['help_rounds' => 2, 'parked_until' => now()->addDay()]);

    $row = app(ClassBrief::class)->for('foundation')['topics'][0];

    expect($row['stuck'])->toBe(['Asha Ramdial']);
})->group('scenario:LL-57');

/* ───────────── LL-58 ───────────── */

it('ends the typed proof after five words without two right, and rests the level', function () {
    $student = p1Student();
    $module = p1Module();
    Lesson::create(['module_id' => $module->id, 'title' => 'Plurals', 'is_published' => true, 'blocks' => [
        ['type' => 'check', 'content' => 'x', 'options' => ['a', 'b'], 'answer' => 1, 'rule' => 'Change y to i and add es.',
            'practiceItems' => [
                ['prompt' => "the plural of 'baby'", 'answer' => 'babies'],
                ['prompt' => "the plural of 'lady'", 'answer' => 'ladies'],
                ['prompt' => "the plural of 'city'", 'answer' => 'cities'],
                ['prompt' => "the plural of 'party'", 'answer' => 'parties'],
                ['prompt' => "the plural of 'story'", 'answer' => 'stories'],
                ['prompt' => "the plural of 'penny'", 'answer' => 'pennies'],
            ]],
    ]]);
    p1Progress($student, $module, ['help_rounds' => 1]);
    $session = ReteachSession::create(['student_id' => $student->id, 'module_id' => $module->id, 'trigger' => 'streak',
        'started_at' => now(), 'lesson_completed_at' => now()]);

    $proof = Livewire::actingAs($student)->test(ReteachWalk::class, ['module' => $module]);
    for ($word = 1; $word <= 5; $word++) {
        $proof->set('typed', 'nope')->call('submit')->set('typed', 'still nope')->call('submit');
        if ($word < 5) {
            $proof->assertSet('ended', false)->call('nextQuestion');
        }
    }

    $proof->assertSet('ended', true)->assertSee('rest this one until tomorrow');
    expect($session->fresh()->expired_at)->not->toBeNull()
        ->and(StudentProgress::where('student_id', $student->id)->first()->isParked())->toBeTrue();

    // No door leads back into that re-teach.
    Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module])->assertSet('reteach', false);
})->group('scenario:LL-58');

it('ends a re-teach whose lesson was left in progress, counting it as stuck again', function () {
    $student = p1Student();
    $module = p1Module();
    p1Progress($student, $module, ['help_rounds' => 1]);
    $session = ReteachSession::create(['student_id' => $student->id, 'module_id' => $module->id, 'trigger' => 'streak', 'started_at' => now()]);

    expect(app(StuckLadder::class)->reteachDidNotLand($session))->toBe('parked')
        ->and($session->fresh()->expired_at)->not->toBeNull()
        ->and($session->fresh()->left_in_progress_at)->not->toBeNull()
        ->and(StudentProgress::where('student_id', $student->id)->value('help_rounds'))->toBe(2);
})->group('scenario:LL-58');

/* ───────────── LL-59 ───────────── */

it('starts her help rounds again from zero when she clears a rung', function () {
    $student = p1Student();
    $module = p1Module();
    $questions = p1Questions($module, 3, 3);
    p1Progress($student, $module, ['help_rounds' => 2, 'current_streak' => 2, 'streak_question_ids' => [$questions[0]->id, $questions[1]->id]]);

    $progress = app(RecordPracticeAttempt::class)->handle($student->id, $questions[2]->id, 2, 1);

    expect($progress->current_rung)->toBe(5)
        ->and($progress->help_rounds)->toBe(0);
})->group('scenario:LL-59');

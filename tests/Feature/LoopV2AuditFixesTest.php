<?php

use App\Livewire\ClarifyChat;
use App\Livewire\LessonWalk;
use App\Livewire\MissionPage;
use App\Livewire\ModuleEntry;
use App\Livewire\PracticeWalk;
use App\Livewire\TutorialWalk;
use App\Models\DailyPlan;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\StudentQuestionExposure;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\IslandLock;
use App\Services\Practice\CompetencyCheck;
use App\Services\Practice\DailyMission;
use App\Services\Practice\HonestProgress;
use App\Services\Practice\LearningGate;
use App\Services\Practice\QuestionExposure;
use App\Services\Practice\RecordPracticeAttempt;
use App\Services\Practice\StuckLadder;
use App\Support\FeelingsCheck;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/** Loop v2 audit (2026-12-18) — P1 to P3 fixes. */
afterEach(fn () => Carbon::setTestNow());

function v2Student(string $name = 'Maya'): User
{
    return User::create([
        'name' => $name, 'email' => strtolower($name).'-v2fix@test.com', 'password' => 'secret',
        'role' => 'student', 'onboarding_completed_at' => now(),
    ]);
}

/**
 * A level with questions on every rung; $prompt lets a test give them rich HTML.
 *
 * @param  array<int,int>  $rungs
 */
function v2Module(int $order, string $topic, array $rungs = [1, 1, 1, 3, 3, 3, 5, 5, 5, 5], ?string $prompt = null, ?string $explanation = null): SyllabusModule
{
    $module = SyllabusModule::create([
        'subject' => 'Math', 'topic' => $topic, 'sea_section' => 'A',
        'sequence_order' => $order, 'pacing_week' => 1, 'description' => 'A level.', 'resources' => [],
    ]);
    foreach ($rungs as $i => $difficulty) {
        PracticeQuestion::create([
            'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
            'sequence_order' => $i + 1, 'prompt' => $prompt ?? "{$topic} question {$i}?", 'explanation' => $explanation ?? 'Because.',
            'options' => ['A', 'B', 'C', 'D'], 'correct_index' => 1, 'is_active' => true,
        ]);
    }

    return $module;
}

function v2Lesson(SyllabusModule $module, array $blocks): Lesson
{
    return Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => $blocks]);
}

function v2Progress(User $student, SyllabusModule $module, array $attributes = []): StudentProgress
{
    return StudentProgress::create([
        'student_id' => $student->id, 'module_id' => $module->id, 'status' => 'needs_work',
        'current_rung' => 1, 'current_streak' => 0, 'score' => 0, ...$attributes,
    ]);
}

function v2Mastered(User $student, SyllabusModule $module, bool $confirmed = true, ?Carbon $at = null): StudentProgress
{
    return v2Progress($student, $module, ['status' => 'mastered', 'mastered_at' => $at ?? now(), 'confirmed_at' => $confirmed ? ($at ?? now()) : null,
        'current_rung' => 5, 'current_streak' => 3, 'score' => 100]);
}

function v2MissRecheck(User $student, SyllabusModule $module): void
{
    $check = app(CompetencyCheck::class);
    $served = $check->serveMaintenance($student->id, $module->id);
    $check->gradeMaintenance($student->id, $module->id, $served, [$served->first()->id => 0]);
}

// ---------------------------------------------------------------- P1 #1: rich question content

it('renders rich question HTML in the exam mix and the warm-up, the way practice does', function () {
    Carbon::setTestNow('2026-12-16 09:00');
    $student = v2Student();
    $rich = '<p>A pupil scored <b>86</b>.</p><img src="/images/q/chart.png" alt="chart">';
    $known = v2Module(1, 'Data: Charts', [3, 5], $rich, '<ol><li>Add them up.</li></ol>');
    v2Mastered($student, $known, confirmed: true, at: now()->subDay());

    $mission = Livewire::actingAs($student)->test(MissionPage::class)
        ->assertSeeHtml('<img src="/images/q/chart.png" alt="chart">')
        ->assertDontSee('&lt;p&gt;', false);
    $mission->call('choose', 0)
        ->assertSeeHtml('<ol><li>Add them up.</li></ol>');

    // The warm-up prints prompt and explanation through the same rich path.
    expect(file_get_contents(resource_path('views/livewire/warmup-walk.blade.php')))
        ->toContain("{!! \$question['prompt'] !!}")
        ->toContain("{!! \$feedback['explanation'] !!}");
})->group('scenario:DM-06');

// ---------------------------------------------------------------- P1 #2: a missed re-check keeps the star

it('keeps the star and every later island open when she misses a re-check', function () {
    $student = v2Student();
    $first = v2Module(1, 'Fractions: Halves');
    $later = v2Module(2, 'Decimals: Tenths');
    v2Mastered($student, $first, confirmed: true, at: now()->subDays(15));

    expect(app(IslandLock::class)->lockedMessageFor($student, $later->id))->toBeNull();

    v2MissRecheck($student, $first);

    $progress = StudentProgress::where('student_id', $student->id)->where('module_id', $first->id)->first();
    expect($progress->status)->toBe('needs_work')
        ->and($progress->current_rung)->toBe(3)
        ->and($progress->isToppingUp())->toBeTrue()
        ->and($progress->keepsStar())->toBeTrue();

    $island = collect(app(AdventureMapBuilder::class)->buildVoyage($student))
        ->first(fn (array $island): bool => collect($island['levels'])->contains('id', $first->id));
    $level = collect($island['levels'])->firstWhere('id', $first->id);
    expect($level['mastered'])->toBeTrue()->and($level['review'])->toBeTrue();
    expect(app(IslandLock::class)->lockedMessageFor($student, $later->id))->toBeNull();

    // A past week's target stays completed.
    $target = WeeklyTarget::create(['student_id' => $student->id, 'module_id' => $first->id, 'week_start_date' => now()->subWeeks(2)->startOfWeek()->toDateString()]);
    expect($target->state())->toBe('completed');

    // Re-climbing Tricky makes it Learned again and ends the top-up.
    $progress->update(['current_rung' => 5, 'current_streak' => 2, 'streak_question_ids' => []]);
    $tricky = PracticeQuestion::where('module_id', $first->id)->where('difficulty', 5)->get();
    $progress->update(['streak_question_ids' => [$tricky[0]->id, $tricky[1]->id]]);
    $after = app(RecordPracticeAttempt::class)->handle($student->id, $tricky[2]->id, 1, 1);
    expect($after->status)->toBe('mastered')->and($after->topped_up_at)->toBeNull()->and($after->isLearned())->toBeTrue();
})->group('scenario:LL-67');

// ---------------------------------------------------------------- P2 #3: top-up goes to practice

it('sends a tested-out child who misses the re-check to Medium practice, not the lesson', function () {
    $student = v2Student();
    $module = v2Module(1, 'Number: Rounding');
    v2Lesson($module, [['type' => 'text', 'content' => 'Round.', 'rule' => 'Five or more, raise the score.']]);
    expect(app(LearningGate::class)->gated($module->id))->toBeTrue();

    // Tested out: no lesson or tutorial stage on record.
    v2Mastered($student, $module, confirmed: false, at: now()->subDays(3));
    v2MissRecheck($student, $module);

    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module])
        ->assertNoRedirect()
        ->assertSet('currentRung', 3)
        ->assertSet('question.id', fn ($id) => PracticeQuestion::find($id)->difficulty === 3);

    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'progress')
        ->assertSet('nextStage', 'practice');
})->group('scenario:LL-68');

// ---------------------------------------------------------------- P2 #4: one finish line

it('ticks Sail the map only when the mission is complete, and says so on the mission screen', function () {
    Carbon::setTestNow('2026-12-16 09:00');
    $student = v2Student();
    $known = v2Module(1, 'Fractions: Halves');
    $today = v2Module(2, 'Decimals: Tenths');
    v2Mastered($student, $known, confirmed: true, at: now()->subDay());
    WeeklyTarget::create(['student_id' => $student->id, 'module_id' => $today->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);

    $mission = app(DailyMission::class)->for($student);
    expect(collect($mission['parts'])->pluck('key')->all())->toBe(['level', 'mix']);

    // Real work on today's level — once, under the old rule, the map ticked here.
    app(LearningGate::class)->markCompleted($student->id, $today->id, ModuleStageCompletion::STAGE_LESSON);
    expect(app(DailyPlanComposer::class)->hasMapActivity($student->id, today()))->toBeFalse();

    foreach ($mission['mix'] as $id) {
        app(DailyMission::class)->answerMix($student, $id, 1);
    }
    expect(app(DailyPlanComposer::class)->hasMapActivity($student->id, today()))->toBeTrue()
        ->and(app(DailyPlanComposer::class)->forDay($student->id)->duties['map'])->toBeTrue();

    Livewire::actingAs($student)->test(MissionPage::class)
        ->assertSee('Mission complete!')
        ->assertSeeText('Sail the map — done for today!');
})->group('scenario:DM-07');

// ---------------------------------------------------------------- P2 #5: exam mix and exposure

it('records exam-mix answers as seen, never mixes in a seen question or one from a level awaiting its re-check', function () {
    Carbon::setTestNow('2026-12-16 09:00');
    $student = v2Student();
    $pending = v2Module(1, 'Fractions: Halves', [3, 5]);
    $confirmed = v2Module(2, 'Number: Place value', [3, 3, 5, 5]);
    v2Mastered($student, $pending, confirmed: false, at: now()->subDay());   // Learned, re-check tomorrow
    v2Mastered($student, $confirmed, confirmed: true, at: now()->subDays(3));

    $seen = PracticeQuestion::where('module_id', $confirmed->id)->orderBy('id')->first();
    app(QuestionExposure::class)->record($student->id, $seen->content_hash, 'practice');

    $mix = app(DailyMission::class)->for($student)['mix'];
    $modules = PracticeQuestion::whereIn('id', $mix)->pluck('module_id')->unique()->all();
    expect($modules)->toBe([$confirmed->id])
        ->and($mix)->not->toContain($seen->id);

    app(DailyMission::class)->answerMix($student, $mix[0], 1);
    $hash = PracticeQuestion::find($mix[0])->content_hash;
    expect(StudentQuestionExposure::where('student_id', $student->id)->where('content_hash', $hash)->value('context'))->toBe('mission');
})->group('scenario:DM-08');

// ---------------------------------------------------------------- P2 #6: a resting level is not today's level

it('moves the mission to another level when today\'s level goes to rest, and the level page offers one', function () {
    Carbon::setTestNow('2026-12-16 09:00');
    $student = v2Student();
    $first = v2Module(1, 'Decimals: Tenths');
    $second = v2Module(2, 'Decimals: Hundredths');
    foreach ([$first, $second] as $module) {
        WeeklyTarget::create(['student_id' => $student->id, 'module_id' => $module->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);
    }

    expect(app(DailyMission::class)->for($student)['levelId'])->toBe($first->id);

    v2Progress($student, $first, ['help_rounds' => 2, 'parked_until' => now()->addDay()->startOfDay()]);

    $mission = app(DailyMission::class)->for($student);
    expect($mission['levelId'])->toBe($second->id)
        ->and(collect($mission['parts'])->firstWhere('key', 'level')['done'])->toBeFalse();

    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $first])
        ->assertSet('phase', 'resting')
        ->assertSet('restingNextLevelId', $second->id)
        ->assertSee('Try another level');
})->group('scenario:DM-09');

// ---------------------------------------------------------------- P2 #7 + P3 #14: the wheel-spin count

it('starts the wheel-spin count again after a top-up, and names the ten-answer cap when it fires', function () {
    $student = v2Student();
    $module = v2Module(1, 'Fractions: Halves', [1, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 5, 5, 5]);
    v2Mastered($student, $module, confirmed: true, at: now()->subDays(20));
    $medium = PracticeQuestion::where('module_id', $module->id)->where('difficulty', 3)->get();
    foreach ($medium->take(10) as $question) {
        PracticeAttempt::create(['student_id' => $student->id, 'practice_question_id' => $question->id, 'module_id' => $module->id,
            'difficulty' => 3, 'attempt' => 2, 'is_correct' => false, 'created_at' => now()->subDays(25)]);
    }

    v2MissRecheck($student, $module);

    expect(app(StuckLadder::class)->wheelSpinning($student->id, $module->id, 3))->toBeFalse();

    expect(file_get_contents(resource_path('views/livewire/practice-walk.blade.php')))
        ->toContain("We've done ten of these — let me show you another way.");
})->group('scenario:LL-69');

// ---------------------------------------------------------------- P2 #8: honest trend

it('only calls a trend up or down when it is past chance, and shows a range', function () {
    $student = v2Student();
    $days = array_fill(0, 30, null);
    foreach ($days as $day => $unused) {
        // 30 answers each side; 18/30 then 21/30 right — a 10-point change that is well within chance.
        $right = $day < 15 ? ($day < 9 ? 2 : 0) : ($day < 25 ? 2 : ($day < 26 ? 1 : 0));
        DailyPlan::create(['student_id' => $student->id, 'date' => now()->subDays(30 - $day)->toDateString(), 'duties' => [],
            'mission' => ['mix' => [5000 + $day * 2, 5001 + $day * 2],
                'mix_answers' => [(string) (5000 + $day * 2) => $right >= 1, (string) (5001 + $day * 2) => $right >= 2]]]);
    }

    $trend = app(HonestProgress::class)->forStudent($student);

    expect($trend['baseline'])->toBe(60)
        ->and($trend['recent'])->toBe(70)
        ->and($trend['trend'])->toBe('flat')
        ->and($trend['threshold'])->toBeGreaterThan(10)
        ->and($trend['recent_low'])->toBeLessThan(70)
        ->and($trend['recent_high'])->toBeGreaterThan(70);
})->group('scenario:HM-04');

// ---------------------------------------------------------------- F7 + #17: say-back that runs out

it('records three say-backs that never showed the rule, and counts them as a help round', function () {
    $student = v2Student();
    $module = v2Module(1, 'Spelling: Plurals');
    v2Progress($student, $module, ['help_rounds' => 1]);
    $session = ReteachSession::create(['student_id' => $student->id, 'module_id' => $module->id, 'trigger' => 'hard_misses', 'started_at' => now()]);

    $chat = Livewire::actingAs($student)->test(ClarifyChat::class, ['moduleId' => $module->id])
        ->call('startRemediation', 'Add s to most nouns to make them plural.', ['prompt' => 'cat → ___', 'answer' => 'cats']);
    $chat->set('draft', 'dogs')->call('send');   // wrong → the rule, then say it back
    foreach (['idk', 'asdfgh jkl', 'dunno'] as $typed) {
        $chat->set('draft', $typed)->call('send');
    }

    expect($session->fresh()->sayback_unconfirmed)->toBe(1)
        ->and(StudentProgress::where('student_id', $student->id)->value('help_rounds'))->toBe(2);
})->group('scenario:LL-70');

// ---------------------------------------------------------------- F9: honest finish lines

it('is honest when the worked examples mostly went wrong, and offers practice\'s clue from the first try', function () {
    $student = v2Student();
    $module = v2Module(1, 'Number: Rounding');
    v2Lesson($module, [['type' => 'text', 'content' => 'Round.', 'rule' => 'Five or more, raise the score.']]);
    app(LearningGate::class)->markCompleted($student->id, $module->id, ModuleStageCompletion::STAGE_LESSON);

    $tutorial = Livewire::actingAs($student)->test(TutorialWalk::class, ['module' => $module]);
    foreach ($tutorial->get('examples') as $i => $example) {
        $tutorial->set('phase', 'predict')->call('predict', ($example['correctIndex'] + 1) % max(2, count($example['options'])))->call('continueExample');
    }
    $tutorial->assertSet('phase', 'done')->assertSee('Those guesses were tricky')->assertDontSee("you've got the idea", false);

    Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module])
        ->assertSee('Need a clue?')
        ->call('showClue')
        ->assertSee('Five or more, raise the score.');
})->group('scenario:LL-71');

it('ends an all-wrong lesson honestly instead of "Lesson complete! 🎉"', function () {
    $student = v2Student();
    $module = v2Module(1, 'Number: Rounding');
    v2Lesson($module, [
        ['type' => 'check', 'question' => 'Round 46 to the nearest ten.', 'options' => ['40', '50'], 'answer' => 1, 'rule' => 'Five or more, raise the score.'],
    ]);

    $lesson = Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module]);
    $wrong = 1 - lessonCheckAnswer($lesson, 0);
    $lesson->call('answerCheck', 0, $wrong)->call('answerCheck', 0, 1 - $wrong);

    $lesson->assertSet('lessonComplete', true)
        ->assertSet('roughLesson', true)
        ->assertSee('You made it to the end');
})->group('scenario:LL-71');

// ---------------------------------------------------------------- F11: feelings first

it('answers a sad message warmly and points to a trusted grown-up, with no AI needed', function () {
    $student = v2Student();
    $module = v2Module(1, 'Number: Rounding');

    expect(FeelingsCheck::soundsUpset('I feel really sad today'))->toBeTrue()
        ->and(FeelingsCheck::soundsUpset('Im scared'))->toBeTrue()
        ->and(FeelingsCheck::soundsUpset('Round 46 to the nearest ten'))->toBeFalse();

    Livewire::actingAs($student)->test(ClarifyChat::class, ['moduleId' => $module->id])
        ->set('draft', 'I feel really sad')
        ->call('send')
        ->assertSee('grown-up you trust');
})->group('scenario:LL-72');

// ---------------------------------------------------------------- P3 #9, #10, #11

it('brings a lapsed review back as the mission re-check, and treats an empty mission as done', function () {
    Carbon::setTestNow('2026-12-16 09:00');
    $student = v2Student();
    $lapsed = v2Module(1, 'Fractions: Halves');
    v2Progress($student, $lapsed, ['status' => 'mastered_review', 'mastered_at' => now()->subDays(30), 'confirmed_at' => now()->subDays(30), 'current_rung' => 5]);

    $mission = app(DailyMission::class)->for($student);
    expect(collect($mission['parts'])->firstWhere('key', 'recheck')['detail'] ?? null)->not->toBeNull();
})->group('scenario:DM-10');

it('treats a mission with no parts as done, and says how many parts there really are', function () {
    Carbon::setTestNow('2026-12-16 09:00');
    $empty = v2Student('Nia');
    expect(app(DailyMission::class)->for($empty))->toMatchArray(['parts' => [], 'complete' => true]);

    $student = v2Student();
    v2Module(1, 'Decimals: Tenths');
    Livewire::actingAs($student)->test(MissionPage::class)->assertSee('One short part, then you')->assertDontSee('Three short parts');
})->group('scenario:DM-10');

it('makes a lapsed Learned level Mastered when she passes its review', function () {
    $student = v2Student();
    $module = v2Module(1, 'Fractions: Halves', [5, 5, 5, 5]);
    v2Progress($student, $module, ['status' => 'mastered_review', 'mastered_at' => now()->subDays(9), 'confirmed_at' => null, 'current_rung' => 5]);

    $entry = Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])->assertSet('isLearned', true);
    $entry->call('beginCheck');
    foreach ($entry->get('checkQuestions') as $question) {
        $entry->call('answerCheck', 1);
    }
    $entry->assertSet('mastered', true)->assertSee('Mastered! 🏆')->assertDontSee('Still sharp!');
})->group('scenario:LL-73');

// ---------------------------------------------------------------- P3 #12: clues

it('picks the lesson rule that fits the question, and a clued answer does not count towards the climb', function () {
    expect(PracticeWalk::bestRuleFor(['Add s to most nouns.', 'Nouns ending in y after a consonant change y to ies.'], 'What is the plural of baby? consonant y'))
        ->toBe('Nouns ending in y after a consonant change y to ies.');

    $student = v2Student();
    $module = v2Module(1, 'Spelling: Plurals');
    v2Progress($student, $module);
    $easy = PracticeQuestion::where('module_id', $module->id)->where('difficulty', 1)->first();

    app(RecordPracticeAttempt::class)->handle($student->id, $easy->id, 0, 1);
    $progress = app(RecordPracticeAttempt::class)->handle($student->id, $easy->id, 1, 2, clued: true);
    expect($progress->current_streak)->toBe(0);
})->group('scenario:LL-74');

// ---------------------------------------------------------------- P3 #15: deploy notes

it('lets a level with fewer than three Tricky questions pass its re-check', function () {
    $student = v2Student();
    $module = v2Module(1, 'Number: Roman numerals', [1, 3, 5, 5]);
    v2Mastered($student, $module, confirmed: false, at: now()->subDays(3));

    $check = app(CompetencyCheck::class);
    $served = $check->serveMaintenance($student->id, $module->id);
    expect($served)->toHaveCount(2)
        ->and($check->gradeMaintenance($student->id, $module->id, $served, $served->mapWithKeys(fn ($q) => [$q->id => 1])->all()))->toBeTrue();
})->group('scenario:LL-75');

it('rests (not re-teaches again) a re-teach opened before the stuck ladder when it does not land', function () {
    $student = v2Student();
    $module = v2Module(1, 'Spelling: Plurals');
    v2Progress($student, $module, ['help_rounds' => 0]);
    $session = ReteachSession::create(['student_id' => $student->id, 'module_id' => $module->id, 'trigger' => 'hard_misses', 'started_at' => now()->subDay()]);

    expect(app(StuckLadder::class)->reteachDidNotLand($session))->toBe('parked');
})->group('scenario:LL-75');

// ---------------------------------------------------------------- F12, F13

it('never sends a lesson check\'s answer to the page until she has solved it', function () {
    $student = v2Student();
    $module = v2Module(1, 'Number: Rounding');
    v2Lesson($module, [
        ['type' => 'check', 'question' => 'Round 46.', 'options' => ['40', '50', '60'], 'answer' => 1],
        ['type' => 'fillblank', 'prompt' => '45 rounds to ___.', 'answer' => '50'],
    ]);

    $lesson = Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module]);
    expect($lesson->get('lessonBlocks')[0])->not->toHaveKey('answer')
        ->and($lesson->get('lessonBlocks')[1])->not->toHaveKey('answer')
        ->and($lesson->get('answerKeys'))->toBe([]);

    $right = lessonCheckAnswer($lesson, 0);
    $lesson->call('answerCheck', 0, $right)->call('next')->call('answerFillBlank', 1, '50');
    expect($lesson->get('answerKeys'))->toBe([0 => $right, 1 => '50']);
})->group('scenario:LL-76');

it('describes a test-out as six right, not "the easy, medium and tricky one"', function () {
    expect(file_get_contents(resource_path('views/livewire/module-entry.blade.php')))
        ->toContain('You got all six right first try')
        ->not->toContain('aced the easy, medium and tricky one');
})->group('scenario:LL-76');

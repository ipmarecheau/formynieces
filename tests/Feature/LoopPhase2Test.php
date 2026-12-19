<?php

use App\Livewire\ModuleEntry;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Practice\RecordPracticeAttempt;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/** Learning loop v2, Phase 2 — Learned, then Mastered (LL-60..63). */
afterEach(fn () => Carbon::setTestNow());

function p2Student(): User
{
    return User::create([
        'name' => 'Kai', 'email' => 'kai-p2@test.com', 'password' => 'secret',
        'role' => 'student', 'onboarding_completed_at' => now(),
    ]);
}

/** A level with three Tricky questions (the re-check draws these). */
function p2Module(): SyllabusModule
{
    $module = SyllabusModule::create([
        'subject' => 'Math', 'topic' => 'Fractions: Equivalent', 'sea_section' => 'A',
        'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'A level.', 'resources' => [],
    ]);
    foreach ([5, 5, 5, 5] as $i => $difficulty) {
        PracticeQuestion::create([
            'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
            'sequence_order' => $i + 1, 'prompt' => "Which fraction equals 1/2? (#{$i})",
            'options' => ['2/3', '2/4', '3/5', '1/3'], 'correct_index' => 1, 'is_active' => true,
        ]);
    }

    return $module;
}

/** Answer every re-check question the same way: right, or wrong on the first one. */
function p2TakeRecheck($entry, bool $allRight)
{
    $entry->call('beginCheck')->assertSet('phase', 'check')->assertSet('isMaintenance', true);
    foreach ($entry->get('checkQuestions') as $i => $question) {
        $entry->call('answerCheck', ($allRight || $i > 0) ? 1 : 0);
    }

    return $entry->assertSet('phase', 'outcome');
}

it('makes a level Learned, not yet Mastered, when she clears Tricky', function () {
    $student = p2Student();
    $module = p2Module();
    $questions = PracticeQuestion::where('module_id', $module->id)->get();
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'needs_work',
        'current_rung' => 5, 'current_streak' => 2, 'streak_question_ids' => [$questions[0]->id, $questions[1]->id]]);

    $progress = app(RecordPracticeAttempt::class)->handle($student->id, $questions[2]->id, 1, 1);

    expect($progress->status)->toBe('mastered')
        ->and($progress->isLearned())->toBeTrue()
        ->and($progress->reviewDueAt()->toDateString())->toBe(now()->addDays(2)->toDateString());

    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'maintained')
        ->assertSeeText('learned this!')
        ->assertSee('Mastered');
})->group('scenario:LL-60');

it('offers a no-help re-check two days later, and three right makes it Mastered', function () {
    $student = p2Student();
    $module = p2Module();
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'mastered',
        'mastered_at' => now(), 'confirmed_at' => null, 'current_rung' => 5, 'current_streak' => 3, 'score' => 100]);

    Carbon::setTestNow(now()->addDays(2)->addHour());

    $entry = Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'maintenance_due')
        ->assertSee('Make it Mastered');
    p2TakeRecheck($entry, allRight: true)->assertSet('mastered', true)->assertSee('Proven twice');

    $progress = StudentProgress::where('student_id', $student->id)->first();
    expect($progress->isLearned())->toBeFalse()
        ->and($progress->confirmed_at)->not->toBeNull()
        ->and($progress->reviewDueAt()->toDateString())->toBe(now()->addDays(14)->toDateString());
})->group('scenario:LL-61');

it('sends a missed re-check back to Medium practice, not the lesson', function (bool $confirmed) {
    $student = p2Student();
    $module = p2Module();
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'mastered',
        'mastered_at' => now(), 'confirmed_at' => $confirmed ? now() : null, 'current_rung' => 5, 'current_streak' => 3, 'score' => 100]);

    Carbon::setTestNow(now()->addDays($confirmed ? 14 : 2)->addHour());

    $entry = Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module]);
    p2TakeRecheck($entry, allRight: false)
        ->assertSet('mastered', false)
        ->assertSee('Top up on Medium')
        ->assertDontSee("let's learn it together");

    $progress = StudentProgress::where('student_id', $student->id)->first();
    expect($progress->status)->toBe('needs_work')
        ->and($progress->current_rung)->toBe(3)
        ->and($progress->current_streak)->toBe(0);
})->with(['learned re-check' => false, 'two-week review' => true])->group('scenario:LL-62');

it('keeps levels mastered before the change Mastered', function () {
    $student = p2Student();
    $module = p2Module();
    $before = now()->subDays(3);
    $id = StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'mastered',
        'mastered_at' => $before, 'current_rung' => 5, 'current_streak' => 3, 'score' => 100])->id;
    // Simulate a pre-change row, then run the migration's backfill.
    StudentProgress::whereKey($id)->update(['confirmed_at' => null]);
    $migration = require database_path('migrations/'.collect(scandir(database_path('migrations')))->first(fn ($f) => str_contains($f, 'add_confirmed_at_to_student_progress')));
    $migration->down();
    $migration->up();

    $progress = StudentProgress::find($id);
    expect($progress->isLearned())->toBeFalse()
        ->and($progress->reviewDueAt()->toDateString())->toBe($before->copy()->addDays(14)->toDateString());
})->group('scenario:LL-63');

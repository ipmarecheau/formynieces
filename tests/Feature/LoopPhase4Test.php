<?php

use App\Livewire\PracticeWalk;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Practice\LearningGate;
use Livewire\Livewire;

/** Learning loop v2, Phase 4 — help that fades as she climbs (LL-64..66). */
function p4Student(): User
{
    return User::create([
        'name' => 'Zara', 'email' => 'zara-p4@test.com', 'password' => 'secret',
        'role' => 'student', 'onboarding_completed_at' => now(),
    ]);
}

/** A level on the given rung, with a published lesson whose rule is the clue. */
function p4Practice(int $rung, ?string $hint = null)
{
    $student = p4Student();
    $module = SyllabusModule::create([
        'subject' => 'Math', 'topic' => 'Number: Rounding', 'sea_section' => 'A',
        'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'A level.', 'resources' => [],
    ]);
    foreach ([1, 3, 5] as $difficulty) {
        foreach (range(1, 4) as $i) {
            PracticeQuestion::create([
                'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
                'sequence_order' => $i, 'prompt' => "Round question {$difficulty}-{$i}?", 'hint' => $hint,
                'explanation' => 'Look at the digit to the right.', 'options' => ['A', 'B', 'C', 'D'], 'correct_index' => 1, 'is_active' => true,
            ]);
        }
    }
    Lesson::create(['module_id' => $module->id, 'title' => 'Rounding', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'Rounding.', 'rule' => 'Five or more, raise the score.'],
    ]]);
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'needs_work',
        'current_rung' => $rung, 'current_streak' => 0, 'score' => 0]);
    foreach ([ModuleStageCompletion::STAGE_LESSON, ModuleStageCompletion::STAGE_TUTORIAL] as $stage) {
        app(LearningGate::class)->markCompleted($student->id, $module->id, $stage);
    }

    return Livewire::actingAs($student)->test(PracticeWalk::class, ['module' => $module]);
}

it('shows a clue on Easy after a missed first try, never before', function () {
    p4Practice(1)
        ->assertDontSeeText('Remember the rule')
        ->call('choose', 0)
        ->assertSet('awaitingRetry', true)
        ->assertSeeText('Remember the rule: Five or more, raise the score.');
})->group('scenario:LL-64');

it('uses the question\'s own hint when it has one', function () {
    p4Practice(1, 'Look at the tens digit.')
        ->call('choose', 0)
        ->assertSeeText('Look at the tens digit.')
        ->assertDontSeeText('Remember the rule');
})->group('scenario:LL-64');

it('offers a clue on Medium only when she asks for it', function () {
    p4Practice(3)
        ->call('choose', 0)
        ->assertSeeText('Need a clue?')
        ->assertDontSeeText('Remember the rule')
        ->call('showClue')
        ->assertSeeText('Remember the rule: Five or more, raise the score.');
})->group('scenario:LL-65');

it('gives no clue on Tricky, and a second miss still shows the worked answer', function () {
    p4Practice(5)
        ->call('choose', 0)
        ->assertDontSeeText('Need a clue?')
        ->assertDontSeeText('Remember the rule')
        ->assertSeeText('No clues on Tricky')
        ->call('showClue')
        ->assertDontSeeText('Remember the rule')
        ->call('choose', 2)
        ->assertSeeText('Look at the digit to the right.');
})->group('scenario:LL-66');

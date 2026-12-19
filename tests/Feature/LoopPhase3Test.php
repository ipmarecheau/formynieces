<?php

use App\Livewire\MissionPage;
use App\Livewire\ModuleEntry;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Motivation\TodaysOrders;
use App\Services\Practice\DailyMission;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/** Learning loop v2, Phase 3 — daily missions (DM-01..05). */
afterEach(fn () => Carbon::setTestNow());

function p3Student(): User
{
    return User::create([
        'name' => 'Ria', 'email' => 'ria-p3@test.com', 'password' => 'secret',
        'role' => 'student', 'onboarding_completed_at' => now(),
    ]);
}

/** A level with Easy, Medium and Tricky questions. */
function p3Module(int $order, string $topic): SyllabusModule
{
    $module = SyllabusModule::create([
        'subject' => 'Math', 'topic' => $topic, 'sea_section' => 'A',
        'sequence_order' => $order, 'pacing_week' => 1, 'description' => 'A level.', 'resources' => [],
    ]);
    foreach ([1, 3, 5, 5, 5] as $i => $difficulty) {
        PracticeQuestion::create([
            'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
            'sequence_order' => $i + 1, 'prompt' => "{$topic} question {$i}?", 'explanation' => 'Because.',
            'options' => ['A', 'B', 'C', 'D'], 'correct_index' => 1, 'is_active' => true,
        ]);
    }

    return $module;
}

/**
 * Ria's world: two levels she has learned (one whose re-check is due), and today's level as this
 * week's target.
 *
 * @return array{student:User, due:SyllabusModule, known:SyllabusModule, today:SyllabusModule}
 */
function p3World(): array
{
    Carbon::setTestNow('2026-12-16 09:00');
    $student = p3Student();
    $due = p3Module(1, 'Fractions: Halves');
    $known = p3Module(2, 'Number: Place value');
    $today = p3Module(3, 'Decimals: Tenths');

    StudentProgress::create(['student_id' => $student->id, 'module_id' => $due->id, 'status' => 'mastered',
        'mastered_at' => now()->subDays(3), 'confirmed_at' => null, 'current_rung' => 5, 'current_streak' => 3, 'score' => 100]);
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $known->id, 'status' => 'mastered',
        'mastered_at' => now()->subDays(1), 'confirmed_at' => now()->subDays(1), 'current_rung' => 5, 'current_streak' => 3, 'score' => 100]);
    WeeklyTarget::create(['student_id' => $student->id, 'module_id' => $today->id,
        'week_start_date' => now()->startOfWeek()->toDateString()]);

    return compact('student', 'due', 'known', 'today');
}

it('opens today\'s mission from Sail the map, with three parts that stay the same all day', function () {
    ['student' => $student, 'due' => $due, 'today' => $today] = p3World();

    $mapRow = collect(app(TodaysOrders::class)->for($student)['rows'])->firstWhere('key', 'map');
    expect($mapRow['url'])->toBe(route('student.mission'));

    $first = app(DailyMission::class)->for($student);
    expect(collect($first['parts'])->pluck('key')->all())->toBe(['recheck', 'level', 'mix']);

    Carbon::setTestNow('2026-12-16 18:00');
    expect(app(DailyMission::class)->for($student)['mix'])->toBe($first['mix']);

    $this->actingAs($student)->get(route('student.mission'))->assertOk()
        ->assertSeeText('about 10–15 min')
        ->assertSeeText($today->childTitle());
})->group('scenario:DM-01');

it('names the due re-check and ticks it once she takes it, pass or miss', function () {
    ['student' => $student, 'due' => $due] = p3World();

    $recheck = collect(app(DailyMission::class)->for($student)['parts'])->firstWhere('key', 'recheck');
    expect($recheck['detail'])->toBe($due->childTitle())
        ->and($recheck['url'])->toBe(route('practice.enter', $due->id))
        ->and($recheck['done'])->toBeFalse();

    $entry = Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $due])->call('beginCheck');
    foreach ($entry->get('checkQuestions') as $question) {
        $entry->call('answerCheck', 0);   // misses every one
    }

    $recheck = collect(app(DailyMission::class)->for($student)['parts'])->firstWhere('key', 'recheck');
    expect($recheck['done'])->toBeTrue();
})->group('scenario:DM-02');

it('ticks today\'s level after a finished stage or five answers on it', function () {
    ['student' => $student, 'today' => $today] = p3World();
    $level = fn () => collect(app(DailyMission::class)->for($student)['parts'])->firstWhere('key', 'level');

    expect($level()['done'])->toBeFalse();

    $question = PracticeQuestion::where('module_id', $today->id)->first();
    foreach (range(1, 4) as $i) {
        PracticeAttempt::create(['student_id' => $student->id, 'module_id' => $today->id,
            'practice_question_id' => $question->id, 'chosen_index' => 0, 'is_correct' => false, 'difficulty' => 1]);
    }
    expect($level()['done'])->toBeFalse();

    ModuleStageCompletion::create(['student_id' => $student->id, 'module_id' => $today->id, 'stage' => ModuleStageCompletion::STAGE_LESSON, 'completed_at' => now()]);
    expect($level()['done'])->toBeTrue();
})->group('scenario:DM-03');

it('mixes in two Medium or Tricky questions from learned levels, explained, without touching her climb', function () {
    ['student' => $student, 'due' => $due, 'known' => $known, 'today' => $today] = p3World();
    // A second known level so the mix can come from two different levels.
    $other = p3Module(4, 'Shapes: Angles');
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $other->id, 'status' => 'mastered',
        'mastered_at' => now()->subDay(), 'confirmed_at' => now()->subDay(), 'current_rung' => 5, 'current_streak' => 3, 'score' => 100]);

    $mix = app(DailyMission::class)->for($student)['mix'];
    $questions = PracticeQuestion::whereIn('id', $mix)->get();
    expect($questions)->toHaveCount(2)
        ->and($questions->every(fn ($q) => $q->difficulty >= 3))->toBeTrue()
        ->and($questions->pluck('module_id')->unique()->sort()->values()->all())->toBe(collect([$known->id, $other->id])->sort()->values()->all());

    $before = StudentProgress::where('student_id', $student->id)->get()->keyBy('module_id')->map->only(['current_rung', 'current_streak', 'status']);

    Livewire::actingAs($student)->test(MissionPage::class)
        ->call('choose', 0)->assertSeeText('The answer is')->assertSeeText('Because.')
        ->call('next')
        ->call('choose', 1)->assertSeeText('Yes!');

    expect(PracticeAttempt::where('student_id', $student->id)->count())->toBe(0)
        ->and(StudentProgress::where('student_id', $student->id)->get()->keyBy('module_id')->map->only(['current_rung', 'current_streak', 'status']))->toEqual($before);

    $mixPart = collect(app(DailyMission::class)->for($student)['parts'])->firstWhere('key', 'mix');
    expect($mixPart['done'])->toBeTrue();
})->group('scenario:DM-04');

it('ends the mission when every part is ticked and offers a bonus round', function () {
    ['student' => $student, 'due' => $due, 'today' => $today] = p3World();
    $mission = app(DailyMission::class);

    $page = Livewire::actingAs($student)->test(MissionPage::class)->assertDontSeeText('Mission complete');

    $mission->recheckTaken($student->id, $due->id);
    ModuleStageCompletion::create(['student_id' => $student->id, 'module_id' => $today->id, 'stage' => ModuleStageCompletion::STAGE_LESSON, 'completed_at' => now()]);
    foreach ($mission->for($student)['mix'] as $id) {
        $mission->answerMix($student, $id, 1);
    }

    expect($mission->for($student)['complete'])->toBeTrue();
    Livewire::actingAs($student)->test(MissionPage::class)
        ->assertSeeText('Mission complete!')
        ->assertSeeText('Bonus round (only if you want)')
        ->assertSeeHtml('href="'.route('practice.walk', $today->id).'"');
})->group('scenario:DM-05');

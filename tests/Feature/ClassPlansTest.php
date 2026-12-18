<?php

use App\Filament\Resources\ClassPlanTopics\Pages\EditClassPlanTopic;
use App\Filament\Resources\ClassPlanTopics\Pages\ListClassPlanTopics;
use App\Livewire\CaptainsOrders;
use App\Models\ClassPlanTopic;
use App\Models\HomeworkAssignment;
use App\Models\HomeworkSubmission;
use App\Models\ModuleStageCompletion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingPrompt;
use App\Services\Classes\ClassPlan;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Pacing\WeeklyRollover;
use Carbon\CarbonImmutable;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/**
 * CP-01..06 — class plans in the app and the study loop. The Standards 3 & 4 class (foundation)
 * runs Mon/Wed/Fri 5:15–6:15 pm T&T time; the Standard 5 class (accelerated) 6:30–8:00 pm.
 */
function cpAt(string $local): void
{
    Carbon::setTestNow(Carbon::parse($local, 'America/Port_of_Spain'));
}

function cpChild(int $seaYear = 2028): User
{
    $guardian = User::factory()->create(['role' => 'guardian']);

    return User::factory()->create([
        'role' => 'student', 'parent_id' => $guardian->id, 'target_sea_year' => $seaYear,
        'onboarding_completed_at' => now(), 'name' => 'Ava Ali',
    ]);
}

/** @return list<SyllabusModule> eight topics in syllabus order */
function cpModules(int $count = 8): array
{
    return collect(range(1, $count))->map(fn (int $i) => SyllabusModule::factory()->create([
        'topic' => "Topic {$i}", 'pacing_week' => intdiv($i - 1, 2) + 1, 'sequence_order' => $i,
    ]))->all();
}

function cpPin(string $group, SyllabusModule $module, string $date, int $position = 1): ClassPlanTopic
{
    return ClassPlanTopic::create(['class_group' => $group, 'syllabus_module_id' => $module->id, 'class_date' => $date, 'position' => $position]);
}

/* ───────────── CP-01 ───────────── */

it('lays out a default plan per class on real class days, skipping holidays, at each class\'s weekly rate', function () {
    cpAt('2026-12-14 10:00');
    cpModules(8);
    $plan = app(ClassPlan::class);

    expect($plan->buildDefault('foundation', CarbonImmutable::parse('2026-12-21', 'America/Port_of_Spain')))->toBe(8)
        ->and($plan->buildDefault('accelerated', CarbonImmutable::parse('2026-12-21', 'America/Port_of_Spain')))->toBe(8);

    $dates = fn (string $group) => ClassPlanTopic::where('class_group', $group)->orderBy('position')->get()->map(fn ($t) => $t->class_date->toDateString())->all();

    // Foundation: 2 a week. 25 Dec and 1 Jan are days off.
    expect($dates('foundation'))->toBe(['2026-12-21', '2026-12-23', '2026-12-28', '2026-12-30', '2027-01-04', '2027-01-06', '2027-01-11', '2027-01-13'])
        // Accelerated: 3 a week, one per class day — only 2 in the holiday weeks.
        ->and($dates('accelerated'))->toBe(['2026-12-21', '2026-12-23', '2026-12-28', '2026-12-30', '2027-01-04', '2027-01-06', '2027-01-08', '2027-01-11'])
        ->and(ClassPlanTopic::where('class_group', 'foundation')->orderBy('position')->first()->module->topic)->toBe('Topic 1');
})->group('scenario:CP-01');

it('lets the teacher build a plan and move a topic to another class day in the portal', function () {
    cpAt('2026-12-14 10:00');
    cpModules(4);
    $this->actingAs(User::factory()->create(['role' => 'admin']));

    Livewire::test(ListClassPlanTopics::class)
        ->callAction('buildDefault', ['class_group' => 'foundation', 'from' => '2026-12-21'])
        ->assertNotified();

    $topic = ClassPlanTopic::where('class_group', 'foundation')->orderBy('position')->first();
    Livewire::test(EditClassPlanTopic::class, ['record' => $topic->id])
        ->fillForm(['class_date' => '2026-12-28'])
        ->call('save')
        ->assertHasNoFormErrors();

    expect(ClassPlanTopic::where('class_group', 'foundation')->count())->toBe(4)
        ->and($topic->fresh()->class_date->toDateString())->toBe('2026-12-28');
})->group('scenario:CP-01');

/* ───────────── CP-02 ───────────── */

it('sets a class child\'s weekly targets from the class plan, and keeps syllabus order for a child with no class', function () {
    cpAt('2026-12-14 09:00'); // Monday
    $modules = cpModules(8);
    $child = cpChild(2028);
    $noClass = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);
    foreach ([$child, $noClass] as $student) {
        StudentJourney::create(['student_id' => $student->id, 'journey_start' => '2026-12-14', 'exam_date' => '2028-05-11']);
    }
    // The plan teaches Topics 7 and 8 this week (not first in syllabus order).
    cpPin('foundation', $modules[6], '2026-12-14', 1);
    cpPin('foundation', $modules[7], '2026-12-16', 2);
    cpPin('foundation', $modules[0], '2026-12-21', 3);

    app(WeeklyRollover::class)->runFor($child, Carbon::today());
    app(WeeklyRollover::class)->runFor($noClass, Carbon::today());

    expect(WeeklyTarget::where('student_id', $child->id)->pluck('module_id')->sort()->values()->all())->toBe([$modules[6]->id, $modules[7]->id])
        ->and(WeeklyTarget::where('student_id', $noClass->id)->where('week_start_date', '2026-12-14')->pluck('module_id')->contains($modules[0]->id))->toBeTrue();
})->group('scenario:CP-02');

/* ───────────── CP-03 / CP-04 ───────────── */

it('introduces the next class\'s topic before class, shows the class today, and ticks off once the lesson is done', function () {
    cpAt('2026-12-14 10:00'); // Monday morning, class at 5:15 pm
    [$fractions] = cpModules(1);
    $fractions->update(['topic' => 'Fractions: Equivalent Fractions']);
    $child = cpChild(2028);
    cpPin('foundation', $fractions, '2026-12-14');

    // CO-24: hours before class the row shows the time, not a Join button that would bounce her.
    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSee('Class today — Equivalent Fractions')
        ->assertSee('5:15 pm')
        ->assertDontSeeHtml('href="'.route('class.join').'"')
        ->assertSeeHtml('data-order="introduce-')
        ->assertSee('Before class')
        ->assertDontSee('Fractions: Equivalent Fractions')
        ->assertSeeHtml('href="'.route('practice.enter', $fractions->id).'"');

    $introduce = fn () => collect(app(StudyLoopTasks::class)->for($child))->firstWhere('kind', 'introduce');
    expect($introduce()['done'])->toBeFalse();

    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $fractions->id, 'stage' => ModuleStageCompletion::STAGE_LESSON, 'completed_at' => now()]);

    expect($introduce()['done'])->toBeTrue();
})->group('scenario:CP-03', 'scenario:CP-04');

/* ───────────── CP-05 ───────────── */

it('drills a topic after its class, until it is mastered', function () {
    cpAt('2026-12-14 19:00'); // class ended at 6:15 pm
    [$fractions] = cpModules(1);
    $child = cpChild(2028);
    cpPin('foundation', $fractions, '2026-12-14');

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('data-order="drill-')
        ->assertSee('Topic 1')
        ->assertDontSee('Class today');

    StudentProgress::create(['student_id' => $child->id, 'module_id' => $fractions->id, 'status' => 'mastered']);

    Livewire::actingAs($child)->test(CaptainsOrders::class)->assertDontSeeHtml('data-order="drill-');
})->group('scenario:CP-05');

/* ───────────── CP-06 ───────────── */

it('lists homework due soon in the orders and never tells the child to write before opening a level', function () {
    cpAt('2026-12-15 10:00'); // Tuesday — a writing day, no class
    $child = cpChild(2028);
    WritingPrompt::create(['week_start_date' => '2026-12-14', 'title' => 'Prompt', 'prompt' => 'Write.', 'type' => 'narrative']);
    $assignment = HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'Fractions practice', 'due_on' => '2026-12-16']);
    HomeworkSubmission::create(['homework_assignment_id' => $assignment->id, 'student_id' => $child->id]);
    $later = HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'Spelling list', 'due_on' => '2026-12-28']);
    HomeworkSubmission::create(['homework_assignment_id' => $later->id, 'student_id' => $child->id]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSee('Homework: Fractions practice — due Wednesday')
        ->assertSeeHtml('href="'.route('student.homework').'"')
        ->assertDontSee('Spelling list')
        ->assertDontSee('to open a new level');
})->group('scenario:CP-06');

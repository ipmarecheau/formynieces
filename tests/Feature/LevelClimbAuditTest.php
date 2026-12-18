<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\LessonWalk;
use App\Livewire\ModuleEntry;
use App\Livewire\PracticeWalk;
use App\Livewire\SmoothBriefing;
use App\Livewire\SmoothGuide;
use App\Livewire\TutorialWalk;
use App\Models\DailyPlan;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\XpEvent;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\CapResolver;
use App\Services\Pacing\IslandLock;
use App\Services\Pacing\WeeklyRollover;
use App\Services\Practice\QuestionExposure;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Livewire\Livewire;

/**
 * Level climb audit fixes (2026-12-14, third pass): a dynamic, bounded weekly pace; a level page
 * that remembers where she is; a review that keeps her star; and the smaller fixes from the walk.
 */
function lcaChild(array $attributes = []): User
{
    return User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now(),
        'welcomed_at' => now(), 'email_verified_at' => now(), ...$attributes,
    ]);
}

/** @return list<SyllabusModule> */
function lcaModules(int $count = 14): array
{
    return collect(range(1, $count))->map(fn (int $n): SyllabusModule => SyllabusModule::create([
        'subject' => 'Math', 'topic' => "Topic {$n}", 'sea_section' => 'A',
        'sequence_order' => $n, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]))->all();
}

function lcaJourney(User $child, Carbon $examDate): void
{
    StudentJourney::create([
        'student_id' => $child->id,
        'journey_start' => now()->subWeek()->toDateString(),
        'exam_date' => $examDate->toDateString(),
    ]);
}

function lcaThisWeekCount(User $child): int
{
    return WeeklyTarget::where('student_id', $child->id)
        ->where('week_start_date', now()->startOfWeek()->toDateString())
        ->count();
}

/** A gated level: a published lesson of $steps blocks, and two questions at each of D1/D3/D5. */
function lcaGatedLevel(SyllabusModule $module, int $steps = 3): void
{
    foreach ([1, 1, 3, 3, 5, 5] as $i => $difficulty) {
        PracticeQuestion::create([
            'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
            'prompt' => "Q{$i}", 'options' => ['a', 'b', 'c', 'd'], 'correct_index' => 0,
            'explanation' => 'Because.', 'is_active' => true,
        ]);
    }
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true,
        'blocks' => array_map(fn (int $n) => ['type' => 'text', 'content' => "Step {$n}."], range(1, $steps))]);
}

// --- Pacing -----------------------------------------------------------------------------

it('raises the weekly pace as the exam nears, up to the ceiling for her standard', function () {
    lcaModules(60);
    $std5 = lcaChild(['target_sea_year' => 2027]);
    lcaJourney($std5, now()->addWeeks(5));      // 60 levels in 5 weeks needs 12 a week

    app(WeeklyRollover::class)->runFor($std5);

    expect(app(CapResolver::class)->ceiling($std5))->toBe(8)
        ->and(lcaThisWeekCount($std5))->toBe(8);

    $journey = StudentJourney::where('student_id', $std5->id)->first();
    expect($journey->cap_review_required)->toBeTruthy()
        ->and($journey->required_pace)->toBe(12);   // the grown-ups see the real need
})->group('level-climb-audit');

it('gives a younger standard a gentler ceiling', function () {
    lcaModules(60);
    $std4 = lcaChild(['target_sea_year' => 2029]);
    lcaJourney($std4, now()->addWeeks(5));

    app(WeeklyRollover::class)->runFor($std4);

    expect(lcaThisWeekCount($std4))->toBe(4);
})->group('level-climb-audit');

it('paces to the time left when that fits under the ceiling', function () {
    lcaModules(60);
    $std5 = lcaChild(['target_sea_year' => 2027]);
    lcaJourney($std5, now()->addWeeks(10));     // 60 in 10 weeks: 6 a week

    app(WeeklyRollover::class)->runFor($std5);

    expect(lcaThisWeekCount($std5))->toBe(6);
})->group('level-climb-audit');

it('treats a past exam date as no deadline instead of cramming every level into one week', function () {
    lcaModules(60);
    $child = lcaChild(['target_sea_year' => 2026]);
    lcaJourney($child, now()->subMonth());

    app(WeeklyRollover::class)->runFor($child);

    expect(lcaThisWeekCount($child))->toBe(app(CapResolver::class)->resolve($child))
        ->and(StudentJourney::where('student_id', $child->id)->first()->cap_review_required)->toBeFalsy();
})->group('level-climb-audit');

it('keeps a per-child pace override fixed', function () {
    lcaModules(60);
    $child = lcaChild(['target_sea_year' => 2027, 'weekly_module_cap_override' => 2]);
    lcaJourney($child, now()->addWeeks(5));

    app(WeeklyRollover::class)->runFor($child);

    expect(lcaThisWeekCount($child))->toBe(2);
})->group('level-climb-audit');

it('trims a week set at an old, higher pace back to today\'s pace', function () {
    $modules = lcaModules(60);
    $child = lcaChild(['target_sea_year' => 2027]);
    lcaJourney($child, now()->addWeeks(10));
    foreach (array_slice($modules, 0, 40) as $module) {
        WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $module->id,
            'week_start_date' => now()->startOfWeek()->toDateString()]);
    }

    app(WeeklyRollover::class)->runFor($child);

    expect(lcaThisWeekCount($child))->toBe(6)
        ->and(WeeklyTarget::where('student_id', $child->id)->where('module_id', $modules[0]->id)->exists())->toBeTrue();
})->group('level-climb-audit');

it('keeps a locked island shut even when a future week has one of its levels planned', function () {
    $modules = lcaModules();
    $child = lcaChild();
    WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $modules[2]->id,
        'week_start_date' => now()->startOfWeek()->addWeeks(3)->toDateString()]);

    expect(app(IslandLock::class)->lockedMessageFor($child, $modules[2]->id))->not->toBeNull();
})->group('level-climb-audit');

it('calls the weekly mission levels, not islands', function () {
    $view = file_get_contents(resource_path('views/livewire/smooth-briefing.blade.php'))
        .file_get_contents(resource_path('views/livewire/captains-orders.blade.php'));

    expect($view)->not->toContain('islands conquered');
})->group('level-climb-audit');

// --- The level page ---------------------------------------------------------------------

it('remembers the quick check: coming back shows her stages and the next step', function () {
    $module = lcaModules(1)[0];
    lcaGatedLevel($module);
    $child = lcaChild();

    $entry = Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])->call('beginCheck');
    foreach (range(1, 6) as $_) {
        $entry->call('answerCheck', 1);
    }

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'progress')
        ->assertSet('nextStage', 'lesson')
        ->assertSeeText('Welcome back to this level!')
        ->assertSeeText('Next: the lesson →')
        ->assertDontSeeText('Start the quick check');
})->group('level-climb-audit');

it('lights worked examples after the lesson, and says which lesson step she stopped on', function () {
    $module = lcaModules(1)[0];
    lcaGatedLevel($module, 8);
    $child = lcaChild();
    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => 'check', 'completed_at' => now()]);
    Cache::put('lesson-progress:'.$child->id.':'.$module->id, ['revealed' => 4, 'passed' => []]);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSeeText('Carry on with the lesson (step 4 of 8)');

    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => 'lesson', 'completed_at' => now()]);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('nextStage', 'tutorial')
        ->assertSee(route('practice.tutorial', $module->id), false);
})->group('level-climb-audit');

it('still shows the first-time explainer on a level she has never opened', function () {
    $module = lcaModules(1)[0];
    lcaGatedLevel($module);

    Livewire::actingAs(lcaChild())->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'explainer')
        ->assertSeeText('Start the quick check');
})->group('level-climb-audit');

it('says why a locked stage sent her back, even on the explainer', function () {
    $module = lcaModules(1)[0];
    lcaGatedLevel($module);
    session()->flash('lockMessage', "Let's do the lesson first — then the worked examples open up! 🐢");

    Livewire::actingAs(lcaChild())->test(ModuleEntry::class, ['module' => $module])
        ->assertSeeText("Let's do the lesson first");
})->group('level-climb-audit');

it('greets a lapsed review as a polish, keeping her star', function () {
    $modules = lcaModules(2);
    $child = lcaChild();
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $modules[0]->id, 'status' => 'mastered_review',
        'mastered_at' => now()->subMonths(3), 'score' => 100]);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $modules[0]])
        ->assertSet('phase', 'maintenance_due')
        ->assertSet('isMaintenance', true)
        ->assertSeeText('Time to polish this one')
        ->assertDontSeeText('How this level works');

    $level = collect(app(AdventureMapBuilder::class)->buildVoyage($child)[0]['levels'])->firstWhere('id', $modules[0]->id);
    expect($level['mastered'])->toBeTrue()->and($level['review'])->toBeTrue();
})->group('level-climb-audit');

// --- Welcome and Voyage -----------------------------------------------------------------

it('welcomes a brand-new child aboard, not back, and names her first stop', function () {
    lcaModules(2);
    $child = lcaChild();

    $this->actingAs($child)->get(route('student.splash'))
        ->assertSeeText('Welcome aboard')
        ->assertDontSeeText('Welcome back aboard')
        ->assertDontSeeText('holding steady')
        ->assertSeeText('first stop: Feather Isle, Topic 1');
})->group('level-climb-audit');

it('still welcomes a returning child back', function () {
    $child = lcaChild(['created_at' => now()->subDays(3)]); // sign-up day says "Welcome aboard" (week-sim audit W10)
    XpEvent::create(['student_id' => $child->id, 'points' => 20, 'source' => 'lesson', 'reference' => 'lca-1', 'awarded_on' => now()->toDateString()]);

    $this->actingAs($child)->get(route('student.splash'))->assertSeeText('Welcome back aboard');
})->group('level-climb-audit');

it('says Start on the Voyage card until she has begun the level', function () {
    $modules = lcaModules(2);
    $child = lcaChild();

    $this->actingAs($child)->get(route('student.voyage'))->assertSeeText('Start · Feather Isle');

    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $modules[0]->id, 'stage' => 'check', 'completed_at' => now()]);

    $this->actingAs($child)->get(route('student.voyage'))->assertSeeText('Continue · Feather Isle');
})->group('level-climb-audit');

it('holds the briefing when the Voyage opens with a message for her', function () {
    $child = lcaChild();
    session()->flash('lockMessage', 'Lantern Rock opens after you conquer Feather Isle. Keep sailing! 🐢');

    Livewire::actingAs($child)->test(SmoothBriefing::class)->assertSet('show', false);
})->group('level-climb-audit');

it('logs a day with some work as "a bit done", never "at sea"', function () {
    Carbon::setTestNow('2026-12-14 18:00');
    $child = lcaChild();
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-12', 'duties' => ['morning_tide' => true, 'map' => false]]);
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['morning_tide' => false, 'map' => false]]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->set('collapsed', false)
        ->call('showTab', 'journal')
        ->assertSeeText('A bit done')
        ->assertDontSeeText('at sea');
    Carbon::setTestNow();
})->group('level-climb-audit');

// --- Lesson, worked examples, practice -----------------------------------------------------

it('opens a lesson she finished before saying so', function () {
    $module = lcaModules(1)[0];
    lcaGatedLevel($module);
    $child = lcaChild();
    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => 'lesson', 'completed_at' => now()]);

    Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $module])
        ->assertSet('finishedBefore', true)
        ->assertSeeText('You finished this lesson already!');
})->group('level-climb-audit');

it('does not pop a tip over a lesson she is part-way through', function () {
    $child = lcaChild(['seen_guides' => null]);

    Livewire::actingAs($child)->test(SmoothGuide::class, ['guide' => 'lesson', 'fab' => false, 'quiet' => true])
        ->assertSet('offered', false);
})->group('level-climb-audit');

it('opens the re-teach with the whole lesson on one page', function () {
    $module = lcaModules(1)[0];
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'One.'], ['type' => 'text', 'content' => 'Two.'], ['type' => 'text', 'content' => 'Three.'],
    ]]);

    Livewire::actingAs(lcaChild())->test(LessonWalk::class, ['module' => $module, 'mode' => 'reteach'])
        ->assertSet('revealed', 3)
        ->assertSet('reteachOpenAll', true);
})->group('level-climb-audit');

it('shows the answer she gave in a blank she already got right', function () {
    expect(file_get_contents(resource_path('views/livewire/lesson-walk.blade.php')))
        ->toContain("x-data=\"{ val: @js(\$correct ? (string) (\$block['answer'] ?? '') : '') }\"");
})->group('level-climb-audit');

it('never states the answer in a worked-example step before she picks', function () {
    $steps = TutorialWalk::holdBackAnswer(
        ['Look at 41,368.', 'The 1 is in the thousands place.', 'The value is 1,000.', 'So the answer is 1 000.'],
        '1 000',
    );

    expect($steps)->toHaveCount(3)
        ->and($steps[1])->not->toContain('1,000')
        ->and($steps[2])->toContain('The value is 1,000.');

    // An answer the question already contains can't be told apart, so the steps stay as written.
    $digit = ['Look at 4,661.', 'The digit 1 is in the ones place.', 'Its value is 1.'];
    expect(TutorialWalk::holdBackAnswer($digit, '1', 'In 4,661, what is the value of the digit 1?'))->toBe($digit);
})->group('level-climb-audit');

it('serves a practice question she has not met as a worked example first', function () {
    $module = lcaModules(1)[0];
    $child = lcaChild();
    $shown = PracticeQuestion::create(['module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => 1,
        'prompt' => 'Shown as an example', 'options' => ['a', 'b'], 'correct_index' => 0, 'explanation' => 'x', 'is_active' => true]);
    $fresh = PracticeQuestion::create(['module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => 1,
        'prompt' => 'Fresh', 'options' => ['a', 'b'], 'correct_index' => 0, 'explanation' => 'x', 'is_active' => true]);
    app(QuestionExposure::class)->record($child->id, $shown->fresh()->content_hash, 'tutorial');

    $practice = Livewire::actingAs($child)->test(PracticeWalk::class, ['module' => $module]);

    expect($practice->get('question')['id'])->toBe($fresh->id);
})->group('level-climb-audit');

it('names practice steps Easy, Medium and Tricky, and states the reteach rule as it works', function () {
    $view = file_get_contents(resource_path('views/livewire/practice-walk.blade.php'));

    expect($view)->toContain("[1 => 'Easy', 2 => 'Medium', 3 => 'Tricky']")
        ->toContain('miss a few and Smooth helps you relearn it')
        ->not->toContain('miss both and Smooth reteaches');
})->group('level-climb-audit');

it('calls stage 2 "Examples" during the worked examples', function () {
    expect(file_get_contents(resource_path('views/livewire/tutorial-walk.blade.php')))
        ->toContain('lesson-label="Examples"');
})->group('level-climb-audit');

it('draws the treasure chest instead of the toolbox emoji', function () {
    foreach (['treasure-chest', 'world-reveal'] as $view) {
        expect(file_get_contents(resource_path("views/livewire/{$view}.blade.php")))
            ->not->toContain('🧰')
            ->toContain('<x-chest-art');
    }
})->group('level-climb-audit');

it('docks the help button at the end of learning screens instead of floating it over answers', function () {
    $module = lcaModules(1)[0];
    lcaGatedLevel($module);

    $this->actingAs(lcaChild())->get(route('practice.enter', $module->id))
        ->assertSee('ssh-fab is-docked', false);
})->group('level-climb-audit');

it('ticks a quick check she took before the check marker existed', function () {
    $module = lcaModules(1)[0];
    lcaGatedLevel($module);
    $child = lcaChild();
    $this->travelTo('2026-12-01 10:00:00');   // LL-41: only checks served before the marker existed count
    app(QuestionExposure::class)->record($child->id, PracticeQuestion::where('module_id', $module->id)->first()->content_hash, 'check');
    $this->travelBack();

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'progress')
        ->assertSet('stagesDone.check', true);
})->group('level-climb-audit');

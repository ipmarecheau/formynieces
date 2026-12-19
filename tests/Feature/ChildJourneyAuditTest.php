<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\CrewRoom;
use App\Livewire\HomeworkPanel;
use App\Livewire\LessonWalk;
use App\Livewire\ModuleEntry;
use App\Livewire\WelcomeChest;
use App\Livewire\WorldReveal;
use App\Models\DailyPlan;
use App\Models\Lesson;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingSubmission;
use App\Models\XpEvent;
use App\Services\Motivation\StreakEconomyService;
use App\Support\IslandTaxonomy;
use App\Support\VoyageChart;
use App\Support\VoyageCompanion;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Livewire\Livewire;

/**
 * Child journey audit fixes (2026-12-13, second pass): side doors closed, one streak, an honest
 * chest, Orders with a finish line, softer numbers and one name per thing.
 */
function cjaChild(array $attributes = []): User
{
    return User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now(),
        'welcomed_at' => now(), 'email_verified_at' => now(), ...$attributes,
    ]);
}

/**
 * Fourteen modules in curriculum order: island 1 holds modules 1–2, island 2 holds module 3.
 *
 * @return list<SyllabusModule>
 */
function cjaModules(int $count = 14): array
{
    return collect(range(1, $count))->map(fn (int $n): SyllabusModule => SyllabusModule::create([
        'subject' => 'Math', 'topic' => "Topic {$n}", 'sea_section' => 'A',
        'sequence_order' => $n, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]))->all();
}

it('keeps a signed-in child off parent screens and sign-in forms, verified email or not', function (string $path) {
    $child = cjaChild(['email_verified_at' => null]);

    $this->actingAs($child)->get($path)->assertRedirect(route('student.voyage'));
})->with(['/dashboard', '/verify-email', '/login', '/go'])->group('journey-audit');

it('still shows a guardian their email check', function () {
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => null]);

    $this->actingAs($guardian)->get('/verify-email')->assertOk();
})->group('journey-audit');

it('never starts a fresh diagnostic for a child who has finished one', function () {
    $child = cjaChild();

    $this->actingAs($child)->get('/diagnostic')->assertRedirect(route('student.voyage'));
    $this->actingAs($child)->get('/diagnostic/start')->assertRedirect(route('student.voyage'));

    expect(DB::table('diagnostic_sessions')->where('student_id', $child->id)->count())->toBe(0);
})->group('journey-audit');

it('still opens a retake the guardian asked for', function () {
    $child = cjaChild();
    DB::table('diagnostic_sessions')->insert([
        'student_id' => $child->id, 'status' => 'in_progress', 'current_item' => 0,
        'created_at' => now(), 'updated_at' => now(),
    ]);

    $this->actingAs($child)->get('/diagnostic')->assertOk();
})->group('journey-audit');

it('keeps a level on a locked island shut by link, with a kind message', function () {
    $modules = cjaModules();
    $child = cjaChild();

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $modules[2]])
        ->assertRedirect(route('student.voyage'));
    expect(session('lockMessage'))->toBe('Lantern Rock opens after you conquer Feather Isle. Keep sailing! 🐢');

    Livewire::actingAs($child)->test(LessonWalk::class, ['module' => $modules[2]])
        ->assertRedirect(route('student.voyage'));

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $modules[0]])
        ->assertNoRedirect();
})->group('journey-audit');

it('opens a locked-island level the child was sent to', function () {
    $modules = cjaModules();
    $child = cjaChild();
    WeeklyTarget::create([
        'student_id' => $child->id, 'module_id' => $modules[2]->id,
        'week_start_date' => now()->startOfWeek()->toDateString(),
    ]);

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $modules[2]])
        ->assertNoRedirect();
})->group('journey-audit');

it('says why a locked island sent the child back', function () {
    cjaModules();
    $child = cjaChild();

    $this->actingAs($child)->get(route('student.voyage.island', 'lantern-rock'))
        ->assertRedirect(route('student.voyage'))
        ->assertSessionHas('lockMessage', 'Lantern Rock opens after you conquer Feather Isle. Keep sailing! 🐢');
})->group('journey-audit');

it('tells the child when the next class is instead of bouncing silently', function () {
    $child = cjaChild();

    $this->actingAs($child)->withSession(['status' => 'Your next class is Monday at 6:30 pm.'])
        ->get(route('student.voyage'))
        ->assertSeeText('Your next class is Monday at 6:30 pm.');
})->group('journey-audit');

it('shows one world: the onboarding chart uses the Voyage islands, the quiz banner names subjects', function () {
    expect(collect(VoyageChart::ISLANDS)->pluck('name')->all())
        ->toBe(['Feather Isle', 'Lantern Rock', 'Palm Point', 'Coral Reef', 'Crystal Peak'])
        ->and(IslandTaxonomy::resolve('Number', 'Math'))->toBe(['Numbers', '🔢'])
        ->and(IslandTaxonomy::resolve('Grammar', 'ELA'))->toBe(['Words', '✏️']);
})->group('journey-audit');

it('sends a child who has finished the world reveal from /world to the Voyage', function () {
    $child = cjaChild();

    Livewire::actingAs($child)->test(WorldReveal::class)->assertRedirect(route('student.voyage'));
})->group('journey-audit');

it('greets the child with the same Voyage streak Ship\'s Log shows', function () {
    $line = VoyageCompanion::for('Ava', ['practice' => 1, 'login' => 1, 'voyage' => 0], []);

    expect($line['streak'])->toBeNull();
    expect(VoyageCompanion::for('Ava', ['practice' => 0, 'voyage' => 4], [])['streak'])->toContain('4 days in a row');
})->group('journey-audit');

it('carries the Voyage streak over a weekend instead of restarting it', function () {
    $child = cjaChild();
    StudentStreak::create([
        'student_id' => $child->id, 'type' => StreakEconomyService::MASTER_STREAK,
        'count' => 5, 'last_activity_date' => '2026-12-11', // a Friday
    ]);
    DailyPlan::create([
        'student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['reading' => true],
    ]);

    app(StreakEconomyService::class)->completeDailyMinimumIfMet($child->id, Carbon::parse('2026-12-14'));

    expect(StudentStreak::where('student_id', $child->id)->where('type', 'voyage')->value('count'))->toBe(6);
})->group('journey-audit');

it('still restarts the Voyage streak after a missed weekday', function () {
    $child = cjaChild();
    StudentStreak::create([
        'student_id' => $child->id, 'type' => StreakEconomyService::MASTER_STREAK,
        'count' => 5, 'last_activity_date' => '2026-12-10', // Thursday; Friday missed
    ]);
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['reading' => true]]);

    app(StreakEconomyService::class)->completeDailyMinimumIfMet($child->id, Carbon::parse('2026-12-14'));

    expect(StudentStreak::where('student_id', $child->id)->where('type', 'voyage')->value('count'))->toBe(1);
})->group('journey-audit');

it('never logs a day the child worked as a rest day, weekend or not', function () {
    Carbon::setTestNow('2026-12-12 20:00');
    $child = cjaChild();
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-12', 'duties' => []]);
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-13', 'duties' => []]);
    XpEvent::create([
        'student_id' => $child->id, 'source' => 'reading', 'reference' => 'r1', 'points' => 10,
        'awarded_on' => '2026-12-12',
    ]);

    $logs = Livewire::actingAs($child)->test(CaptainsOrders::class)->viewData('logs');

    expect($logs->firstWhere('date', 'Sat 12 Dec')['rest'])->toBeFalse()
        ->and($logs->firstWhere('date', 'Sun 13 Dec')['rest'])->toBeTrue();
    Carbon::setTestNow();
})->group('journey-audit');

it('only teases prizes when the chest holds some; otherwise it starts open with the next chest', function () {
    $child = cjaChild();

    Livewire::actingAs($child)->test(WelcomeChest::class)
        ->assertSet('opened', true)
        ->assertDontSeeText('Tap the chest to see your prizes!')
        ->assertSeeText('Next chest: finish a lesson or Morning Tide');

    $this->actingAs($child)->get(route('student.splash'))->assertDontSeeText('treasure waiting');

    XpEvent::create([
        'student_id' => $child->id, 'source' => 'introduce', 'reference' => 'i1', 'points' => 20,
        'awarded_on' => now()->toDateString(),
    ]);

    Livewire::actingAs($child)->test(WelcomeChest::class)
        ->assertSet('opened', false)
        ->assertSeeText('Tap the chest to see your prizes!');
    $this->actingAs($child)->get(route('student.splash'))->assertSeeText('treasure waiting');
})->group('journey-audit');

it('gives Orders a finish line: a done ring, a hint and a button on every order', function () {
    Carbon::setTestNow('2026-12-14 09:00'); // a Monday
    $modules = cjaModules(2);
    $child = cjaChild(['world_revealed_at' => now()->subWeek()]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('data-testid="orders-ring"')
        ->assertSeeText('0/2')
        ->assertSeeText('About 10 min')
        ->assertSeeText('+20 XP a lesson')
        ->assertSeeHtml('href="'.route('student.mission').'"')   // DM-01: Sail the map opens today's mission
        ->assertDontSeeText('AT SEA');
    Carbon::setTestNow();
})->group('journey-audit');

it('celebrates cleared orders once a day', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    $child = cjaChild(['world_revealed_at' => now()->subWeek()]);
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['morning_tide' => true, 'map' => true]]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)->assertSeeText('Orders cleared!');
    Livewire::actingAs($child)->test(CaptainsOrders::class)->assertDontSeeText('Orders cleared!');
    Carbon::setTestNow();
})->group('journey-audit');

it('opens the Orders sheet on the first visit of each day, even if it was rolled up', function () {
    $child = cjaChild(['world_revealed_at' => now()->subWeek()]);
    session(['captains-orders.collapsed' => true, 'captains-orders.opened-on' => now()->subDay()->toDateString()]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)->assertSet('collapsed', false);
})->group('journey-audit');

it('puts a one-tap Continue card for her current level on the Voyage', function () {
    $modules = cjaModules(2);
    $child = cjaChild();

    $this->actingAs($child)->get(route('student.voyage'))
        ->assertSeeHtml('data-testid="continue-level"')
        ->assertSee(route('practice.enter', $modules[0]->id), false);
})->group('journey-audit');

it('frames a locked island by what opens it, not "known"', function () {
    $modules = cjaModules();
    $child = cjaChild();
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $modules[2]->id, 'status' => 'mastered', 'score' => 3]);

    $this->actingAs($child)->get(route('student.voyage'))
        ->assertSeeText('1 done already')
        ->assertSeeText('After Feather Isle');
})->group('journey-audit');

it('chains a finished Morning Tide on to the next order', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    $child = cjaChild();
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['morning_tide' => true, 'map' => false]]);

    expect(CaptainsOrders::nextOrderFor($child, 'morning_tide'))
        ->toBe(['label' => 'Sail the map', 'url' => route('student.mission')]);   // DM-01: the map order opens today's mission
    Carbon::setTestNow();
})->group('journey-audit');

it('credits what she knew on the quick check and shows the road ahead as next steps', function () {
    $module = cjaModules(1)[0];
    $child = cjaChild();
    foreach ([1, 1, 3, 3, 5, 5] as $i => $difficulty) {
        PracticeQuestion::create([
            'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
            'prompt' => "Q{$i}", 'options' => ['a', 'b', 'c', 'd'], 'correct_index' => 0,
            'explanation' => 'Because.', 'is_active' => true,
        ]);
    }
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'One.'], ['type' => 'text', 'content' => 'Two.'], ['type' => 'text', 'content' => 'Three.'],
    ]]);

    $entry = Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->call('beginCheck')
        ->call('answerCheck', 0)->call('answerCheck', 0)
        ->call('answerCheck', 1)->call('answerCheck', 1)
        ->call('answerCheck', 1)->call('answerCheck', 1)
        ->assertSet('phase', 'outcome')
        ->assertSeeText('You knew 2 of 6 already')
        ->assertSeeText('The lesson is 3 short steps.')
        ->assertSeeText('Next, after the lesson')
        ->assertDontSeeText('Finish the lesson first');

    expect(array_count_values(array_map('intval', $entry->get('checkResults'))))->toBe([1 => 2, 0 => 4]);
})->group('journey-audit');

it('puts writing praise before the rubric and shows kind levels, not out-of-ten', function () {
    expect(WritingSubmission::rubricLevel(4))->toBe('Growing 🌱')
        ->and(WritingSubmission::rubricLevel(6))->toBe('Getting there ⛵')
        ->and(WritingSubmission::rubricLevel(9))->toBe('Strong ⭐');

    $view = file_get_contents(resource_path('views/livewire/writing-stop.blade.php'));
    expect($view)->not->toContain('/ 10')
        ->and(strpos($view, 'Two things you did well'))->toBeLessThan(strpos($view, 'wl-rubric">'));
})->group('journey-audit');

it('names a goal on the crew board and keeps 0 XP rows off it', function () {
    $board = collect([
        ['rank' => 1, 'name' => 'Bold Marlin', 'xp' => 120, 'me' => false],
        ['rank' => 2, 'name' => 'Ava', 'xp' => 76, 'me' => true],
        ['rank' => 3, 'name' => 'Quiet Ray', 'xp' => 0, 'me' => false],
    ]);

    expect(CrewRoom::boardGoal($board))->toBe('45 XP to catch Bold Marlin — about 3 lessons.')
        ->and(CrewRoom::boardGoal(collect([['rank' => 1, 'name' => 'Ava', 'xp' => 10, 'me' => true]])))
        ->toBe("You're leading this week! ⭐");
})->group('journey-audit');

it('says which step of the lesson she is on', function () {
    $module = cjaModules(1)[0];
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'One.'], ['type' => 'text', 'content' => 'Two.'],
    ]]);

    Livewire::actingAs(cjaChild())->test(LessonWalk::class, ['module' => $module])
        ->assertSeeText('Step 1 of 2');
})->group('journey-audit');

it('suggests her current level on an empty homework page', function () {
    $modules = cjaModules(2);

    Livewire::actingAs(cjaChild())->test(HomeworkPanel::class)
        ->assertSeeText('While you wait: Topic 1')
        ->assertSee(route('practice.enter', $modules[0]->id), false);
})->group('journey-audit');

it('tags a conquered stop ahead of the boat as one she already knew', function () {
    $modules = cjaModules();
    $child = cjaChild();
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $modules[1]->id, 'status' => 'mastered', 'score' => 3]);

    $this->actingAs($child)->get(route('student.voyage.island', 'feather-isle'))
        ->assertSeeText('You already knew this ⭐');
})->group('journey-audit');

it('keeps "Set sail" the only filled button on the child sign-in', function () {
    $html = $this->get(route('student.login'))->assertOk()->getContent();

    expect($html)->toContain('body > .card .btn.btn-ghost')
        ->and(substr_count($html, 'class="btn btn-ghost"'))->toBe(2);
})->group('journey-audit');

it('calls the report box "Tell the team" and points a child to Smooth for learning help', function () {
    $this->actingAs(cjaChild())->get(route('student.voyage'))
        ->assertSee('aria-label="Tell the team"', false)
        ->assertSeeText('Ask Smooth the turtle');
})->group('journey-audit');

it('uses one name per feature in the Orders', function () {
    expect(CaptainsOrders::DUTY_LABELS)->toBe([
        'morning_tide' => 'Morning Tide', 'map' => 'Sail the map', 'writing' => "Writer's Log",
    ]);
})->group('journey-audit');

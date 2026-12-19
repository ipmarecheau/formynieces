<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\HomeworkPanel;
use App\Livewire\SmoothBriefing;
use App\Livewire\SmoothGuide;
use App\Livewire\TreasureChest;
use App\Models\ClassAttendance;
use App\Models\Crew;
use App\Models\DailyPlan;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Crews\XpLedger;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Motivation\TodaysOrders;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Practice\DailyMission;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Livewire\Livewire;

/**
 * Captain's Orders audit (2026-12-14): the orders fit a phone, "today" means today, one "next"
 * everywhere, one pop-up per visit, ticks that match effort, child-sized names and kind framing.
 */
function coaChild(array $attributes = []): User
{
    $guardian = User::factory()->create(['role' => 'guardian']);

    return User::factory()->create([
        'role' => 'student', 'parent_id' => $guardian->id, 'onboarding_completed_at' => now(),
        'email_verified_at' => now(), 'world_revealed_at' => now()->subWeek(), 'welcomed_at' => now(),
        'seen_guides' => ['voyage', 'orders', 'island', 'practice', 'lesson', 'writing'],
        'target_sea_year' => 2028, ...$attributes,
    ]);
}

/** @return list<SyllabusModule> */
function coaModules(int $count = 14): array
{
    return collect(range(1, $count))->map(fn (int $n): SyllabusModule => SyllabusModule::create([
        'subject' => $n % 2 === 0 ? 'ELA' : 'Math', 'topic' => "Strand {$n}: Topic {$n}", 'sea_section' => 'A',
        'sequence_order' => $n, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]))->all();
}

function coaTarget(User $child, SyllabusModule $module): WeeklyTarget
{
    return WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $module->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);
}

function coaBriefed(User $child): void
{
    Cache::put('smooth-briefed:'.$child->id, now()->toDateString(), now()->endOfDay());
}

function coaAttempt(User $child, SyllabusModule $module): void
{
    $question = PracticeQuestion::factory()->create(['module_id' => $module->id, 'difficulty' => 1]);
    PracticeAttempt::create(['student_id' => $child->id, 'module_id' => $module->id, 'practice_question_id' => $question->id, 'chosen_index' => 0, 'is_correct' => true, 'difficulty' => 1]);
}

afterEach(fn () => Carbon::setTestNow());

/* ───────────── CO-16: the Voyage fits a phone, and the orders are always one tap away ───────────── */

it('keeps the Voyage within the phone width and the orders one tap away from the nav', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    coaModules();
    $child = coaChild();
    coaBriefed($child);

    $page = file_get_contents(resource_path('views/voyage/overworld.blade.php'));
    expect($page)->toContain('overflow-x: clip')
        ->toContain('grid-template-columns: 26px minmax(0,1fr) auto auto')
        ->not->toMatch('/\.vy-legend-status \{[^}]*white-space: nowrap/');

    $this->actingAs($child)->get(route('student.voyage'))->assertOk()
        ->assertSeeHtml('data-testid="orders-chip"')
        ->assertSeeText('Orders 0/3')   // Monday is a class day: the class counts (2026-12-17)
        ->assertSeeText('After Feather Isle')
        ->assertDontSeeText('Opens after');

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->call('toggle')->assertSet('collapsed', true)
        ->dispatch('open-orders')->assertSet('collapsed', false)->assertSet('tab', 'orders');
})->group('scenario:CO-16');

/* ───────────── CO-17: today means today ───────────── */

it('names one lesson for today inside "Sail the map", folds the week away, and counts every row with a button', function () {
    Carbon::setTestNow('2026-12-14 09:00'); // Monday, no class group
    $modules = coaModules(6);
    $child = coaChild(['target_sea_year' => null]);
    foreach (array_slice($modules, 0, 5) as $module) {
        coaTarget($child, $module);
    }

    $orders = Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeText('Sail the map')
        ->assertSeeText('Topic 1')
        ->assertSeeText('0/2')
        ->assertDontSeeText('Topic 3')
        ->assertDontSeeText('stay on course')
        ->assertSeeText("See this week's islands");

    $orders->call('toggleWeek')
        ->assertSeeHtml('data-testid="week-lessons"')
        ->assertSeeText('Topic 3')
        ->assertSeeText('Topic 5');

    expect($orders->viewData('ordersTotal'))->toBe(2);
})->group('scenario:CO-17');

it('only celebrates when every counted row is done — and the class is one of them', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-14 17:10', 'America/Port_of_Spain')); // class opens for joining
    coaModules(2);
    $child = coaChild();
    app(ClassTimetable::class)->setMeetingUrl('foundation', 'https://meet.example.test/class');
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['morning_tide' => true, 'map' => false]]);

    // Isaac 2026-12-17: joining class is one of the day's jobs, so it counts in the ring.
    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeText('1/3')
        ->assertSeeText('Join class')
        ->assertDontSeeText('Orders cleared!');
})->group('scenario:CO-17', 'audit-r2-orders');

/* ───────────── CO-18: one "next" everywhere ───────────── */

it('points the Continue card, Sail the map, the briefing and homework at the same next lesson', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    $modules = coaModules();
    $child = coaChild(['target_sea_year' => null]);
    coaTarget($child, $modules[9]);
    coaTarget($child, $modules[3]);
    coaAttempt($child, $modules[9]);   // started — she continues it first

    $next = app(TodaysOrders::class)->nextLesson($child);
    expect($next['id'])->toBe($modules[9]->id)->and($next['started'])->toBeTrue();

    $url = route('practice.enter', $modules[9]->id);
    $this->actingAs($child)->get(route('student.voyage'))
        ->assertSeeHtml('data-testid="continue-level" href="'.$url.'"');
    // DM-01: the Orders row opens today's mission, whose level part is this same lesson.
    Livewire::actingAs($child)->test(CaptainsOrders::class)->assertSeeHtml('href="'.route('student.mission').'"')->assertSeeText('Continue');
    expect(collect(app(DailyMission::class)->for($child)['parts'])->firstWhere('key', 'level')['url'])->toBe($url);
    Livewire::actingAs($child)->test(SmoothBriefing::class)->assertSeeText('Sail the map: Topic 10');
    Livewire::actingAs($child)->test(HomeworkPanel::class)->assertSee($url, false);
})->group('scenario:CO-18');

it('opens an island holding one of this week\'s lessons instead of showing a padlock', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    $modules = coaModules(26); // two per island
    $child = coaChild();
    coaTarget($child, $modules[8]); // island 5

    $islands = app(AdventureMapBuilder::class)->buildVoyage($child);
    $holding = collect($islands)->first(fn (array $i): bool => collect($i['levels'])->contains('id', $modules[8]->id));
    $next = collect($islands)->first(fn (array $i): bool => collect($i['levels'])->contains('id', $modules[10]->id));

    expect($holding['state'])->toBe('playable')
        ->and($holding['current'])->toBeFalse()
        ->and($next['state'])->toBe('locked');
})->group('scenario:CO-18');

/* ───────────── CO-19: the briefing names the real orders ───────────── */

it('briefs the counted orders first, by the names the sheet uses, then the class', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-14 09:00', 'America/Port_of_Spain'));
    $modules = coaModules(6);
    $child = coaChild();
    foreach (array_slice($modules, 0, 5) as $module) {
        coaTarget($child, $module);
    }

    $tasks = Livewire::actingAs($child)->test(SmoothBriefing::class)->instance()->todayTasks();

    expect($tasks)->toBe(['Morning Tide', 'Sail the map: Topic 1', 'Class today at 5:15 pm'])
        ->and(implode(' ', $tasks))->not->toContain('Learn:');
})->group('scenario:CO-19');

/* ───────────── CO-20: one pop-up per visit ───────────── */

it('holds the chest while the briefing sails in, and tips while a chest is waiting', function () {
    $child = coaChild(['seen_guides' => []]);
    app(XpLedger::class)->award($child->id, 'mastery', 'module:1');

    Livewire::actingAs($child)->test(TreasureChest::class)->assertDontSeeText('treasure chest');

    coaBriefed($child);
    Livewire::actingAs($child)->test(TreasureChest::class)->assertSeeText('You earned a treasure chest!');
    Livewire::actingAs($child)->test(SmoothGuide::class, ['guide' => 'voyage'])->assertSet('offered', false);

    expect(file_get_contents(resource_path('views/voyage/overworld.blade.php')))
        ->toContain("const OVERLAYS = '.sb-overlay, .tc-overlay, .ce-overlay, .sg-overlay, .sg-offer'");
})->group('scenario:CO-20');

/* ───────────── CO-21: the glow never moves the tab ───────────── */

it('glows without changing the tab\'s position', function () {
    $view = file_get_contents(resource_path('views/livewire/captains-orders.blade.php'));

    preg_match('/\.co-attn \{([^}]*)\}/', $view, $rule);

    expect($rule[1])->toContain('animation')->not->toContain('position');
})->group('scenario:CO-21');

/* ───────────── CO-22: ticks match effort ───────────── */

it('ticks the map order on a finished stage, never on a single answer', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    [$module] = coaModules(1);
    $child = coaChild(['target_sea_year' => null]);
    $composer = app(DailyPlanComposer::class);

    coaAttempt($child, $module);
    expect($composer->forDay($child->id)->duties['map'])->toBeFalse();

    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => ModuleStageCompletion::STAGE_CHECK, 'completed_at' => now()]);
    expect($composer->forDay($child->id)->duties['map'])->toBeTrue();
})->group('scenario:CO-22');

it('also ticks the map order after a practice set of answers', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    [$module] = coaModules(1);
    $child = coaChild(['target_sea_year' => null]);

    foreach (range(1, DailyPlanComposer::PRACTICE_SET) as $i) {
        coaAttempt($child, $module);
    }

    expect(app(DailyPlanComposer::class)->forDay($child->id)->duties['map'])->toBeTrue();
})->group('scenario:CO-22');

it('shows a started order as "Continue" with a half-filled circle', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    [$module] = coaModules(1);
    $child = coaChild(['target_sea_year' => null]);
    coaTarget($child, $module);
    coaAttempt($child, $module);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('class="co-duty is-started" data-order="map"')
        ->assertSeeText('Started:')
        ->assertSeeText('Continue');
})->group('scenario:CO-22');

/* ───────────── CO-23: orders first; class as one row; crew only with a crew ───────────── */

it('opens on the orders, with class as one parchment line and the crew link only for a crew', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-15 09:00', 'America/Port_of_Spain')); // Tuesday — no class
    $modules = coaModules(2);
    $child = coaChild();
    coaTarget($child, $modules[0]);

    $html = Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('data-testid="class-line"')
        ->assertSeeText('Next class:')
        ->assertDontSeeText('LIVE CLASS')
        ->html();

    expect(strpos($html, 'data-testid="orders-list"'))->toBeLessThan(strpos($html, 'data-testid="week-mission"'));

    Livewire::actingAs($child)->test(CaptainsOrders::class)->call('showTab', 'journal')->assertDontSeeText('My crew');
    Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins'])->members()->attach($child->id);
    Livewire::actingAs($child)->test(CaptainsOrders::class)->call('showTab', 'journal')->assertSeeText("My crew and this week's board", false);
})->group('scenario:CO-23');

/* ───────────── CO-24: no Join button that bounces ───────────── */

it('greys out Join with the class time until 15 minutes before, then a live Join button, then a tick once she joined', function () {
    $child = coaChild();
    $class = fn () => collect(app(StudyLoopTasks::class)->for($child))->firstWhere('kind', 'class');

    Carbon::setTestNow(Carbon::parse('2026-12-14 11:08', 'America/Port_of_Spain'));
    expect($class()['url'])->toBeNull()->and($class()['locked'])->toBeTrue()
        ->and($class()['note'])->toBe('Join class')->and($class()['hint'])->toBe('Starts 5:15 pm · Join opens at 5:00 pm');

    Carbon::setTestNow(Carbon::parse('2026-12-14 17:06', 'America/Port_of_Spain'));
    app(ClassTimetable::class)->setMeetingUrl('foundation', 'https://meet.example.test/class');
    expect($class()['url'])->toBe(route('class.join'))->and($class()['locked'])->toBeFalse()->and($class()['note'])->toBe('Join class')->and($class()['done'])->toBeFalse();

    $session = app(ClassTimetable::class)->sessionOn('foundation');
    ClassAttendance::create(['class_session_id' => $session->id, 'student_id' => $child->id, 'joined_at' => now()]);
    expect($class()['done'])->toBeTrue();
})->group('scenario:CO-24');

/* ───────────── CO-25: one cast of names ───────────── */

it('keeps one cast of names: the child is the Captain, Smooth the first mate, one way back', function () {
    expect(config('guides.orders.lines.0'))->toContain('You are the Captain')->toContain('first mate');

    $orders = file_get_contents(resource_path('views/livewire/captains-orders.blade.php'));
    expect($orders)->toContain('Calm seas, Captain!')->not->toContain('first mate!');

    foreach (['morning-tide', 'crew-room', 'homework-panel', 'exam-drill-panel', 'writing-stop'] as $view) {
        $html = file_get_contents(resource_path("views/livewire/{$view}.blade.php"));
        expect($html)->not->toMatch('/Back to (the|your) [Vv]oyage/')->not->toContain('Back to my voyage');
    }
})->group('scenario:CO-25');

it('gives every order button a capitalised verb', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    coaModules(2);
    $child = coaChild(['target_sea_year' => null]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('">Start</a>')
        ->assertDontSeeHtml('">start</a>')
        ->assertDontSeeHtml('">sail</a>');
})->group('scenario:CO-25');

/* ───────────── CO-26: child-sized lesson names, inviting framing ───────────── */

it('names lessons the way a child reads them, with a subject chip, never "ELA"', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    $module = SyllabusModule::create([
        'code' => 'MATH-004', 'subject' => 'Math', 'topic' => 'Number Concepts: Factors, Multiples, Primes and Square Numbers',
        'sea_section' => 'A', 'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
    $ela = SyllabusModule::create([
        'code' => 'ELA-002', 'subject' => 'ELA', 'topic' => 'Spelling: Doubling Final Consonant Before Adding Endings',
        'sea_section' => 'A', 'sequence_order' => 2, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
    $child = coaChild(['target_sea_year' => null]);
    coaTarget($child, $module);
    coaTarget($child, $ela);

    expect($module->childTitle())->toBe('Factors and primes')
        ->and(SyllabusModule::childTitleFor(null, 'Grammar: Verb Tense'))->toBe('Verb Tense')
        ->and(SyllabusModule::childSubject('ELA'))->toBe('English');

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeText('Factors and primes')
        ->assertDontSeeText('Number Concepts:')
        ->call('toggleWeek')
        ->assertSeeText('Doubling letters')
        ->assertSeeText('English')
        ->assertDontSeeText('ELA:')
        ->assertSeeText('ready when you are');
})->group('scenario:CO-26');

/* ───────────── CO-27: the Ship's Log is kind to today and to zeros ───────────── */

it('marks today "In progress", invites a first streak, and hides all-zero sub-streaks', function () {
    Carbon::setTestNow('2026-12-14 11:00');
    $child = coaChild(['target_sea_year' => null]);
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['morning_tide' => false, 'map' => false]]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)->call('showTab', 'journal')
        ->assertSeeText('Today')
        ->assertSeeText('In progress')
        ->assertDontSeeText('Not cleared')
        ->assertSeeText('Start a streak today!')
        ->assertDontSeeText('Vocabulary');

    StudentStreak::create(['student_id' => $child->id, 'type' => 'reading', 'count' => 2]);
    Livewire::actingAs($child)->test(CaptainsOrders::class)->call('showTab', 'journal')->assertSeeText('Vocabulary');
})->group('scenario:CO-27');

/* ───────────── CO-28: the whole row is the button ───────────── */

it('makes the whole order row tappable', function () {
    $row = file_get_contents(resource_path('views/livewire/captains-orders.blade.php'));

    expect($row)->toContain('.co-duty-do::after { content: ""; position: absolute; inset: 0;')
        ->toContain('.co-duty { position: relative;');
})->group('scenario:CO-28');

/* ───────────── CO-29: every finished order hands on to the next ───────────── */

it('hands a finished writing piece or a mastered level on to the next order', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    coaModules(2);
    $child = coaChild(['target_sea_year' => null]);
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-14', 'duties' => ['morning_tide' => false, 'map' => true]]);

    expect(CaptainsOrders::nextOrderFor($child, 'map'))->toBe(['label' => 'Morning Tide', 'url' => route('student.morning-tide')])
        ->and(file_get_contents(resource_path('views/livewire/writing-stop.blade.php')))->toContain("@include('partials.next-order', ['justDone' => 'writing'")
        ->and(file_get_contents(resource_path('views/livewire/practice-walk.blade.php')))->toContain("@include('partials.next-order', ['justDone' => 'map'");

    $this->actingAs($child);
    expect(view('partials.next-order', ['justDone' => 'map'])->render())->toContain('Next: Morning Tide');
})->group('scenario:CO-29');

/* ───────────── CO-30: small text is readable ───────────── */

it('sets the smallest Orders text at 14px or more in a dark ink', function () {
    $view = file_get_contents(resource_path('views/livewire/captains-orders.blade.php'));

    expect($view)->toContain('.co-duty-hint { display: block; font-size: 0.875rem; font-weight: 700; color: #6b4a2b; }')
        ->toContain('.co-title-sub { font-size: 0.875rem; font-weight: 800; color: #5a3d21; }')
        ->not->toContain('text-transform: uppercase');
})->group('scenario:CO-30');

/* ───────────── CO-31: screen readers get tabs, the ring and each order's state ───────────── */

it('gives screen readers tabs, a labelled ring, a heading and each order\'s state', function () {
    Carbon::setTestNow('2026-12-14 09:00');
    coaModules(2);
    $child = coaChild(['target_sea_year' => null]);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('role="tablist"')
        ->assertSeeHtml('role="tab" id="co-tab-orders" aria-controls="co-panel-body" aria-selected="true"')
        ->assertSeeHtml('role="tabpanel"')
        ->assertSeeHtml('role="img"')
        ->assertSeeHtml('<h2 class="co-title-main" id="co-title">')
        ->assertSeeText('To do:');
})->group('scenario:CO-31');

/* ───────────── CO-32: polish ───────────── */

it('polishes the edges: drawn icons, one floating helper, a held briefing focus, a labelled Hide and one class wording', function () {
    $orders = file_get_contents(resource_path('views/livewire/captains-orders.blade.php'));
    expect($orders)->not->toMatch('/[📜⚓🧭⛵🐬📚📖🌊◀▸]/u')
        ->toContain('<span class="co-edge-text" aria-hidden="true">Hide</span>')
        ->toContain('wire:loading.class="is-busy"');

    expect(file_get_contents(resource_path('views/voyage/overworld.blade.php')))->toContain("'placement' => 'docked'")
        ->and(file_get_contents(resource_path('views/livewire/smooth-briefing.blade.php')))->toContain('x-trap.noscroll');

    Carbon::setTestNow(Carbon::parse('2026-12-14 09:00', 'America/Port_of_Spain'));
    Livewire::actingAs(coaChild())->test(HomeworkPanel::class)->assertSeeText('Next class: Today 5:15 pm');
})->group('scenario:CO-32');

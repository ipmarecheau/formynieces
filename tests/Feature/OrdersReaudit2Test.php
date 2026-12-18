<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\ClassBar;
use App\Livewire\ModuleEntry;
use App\Models\ClassAttendance;
use App\Models\ClassPlanTopic;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Motivation\TodaysOrders;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Livewire\Livewire;

/**
 * Captain's Orders re-audit 2 (2026-12-15): the finish line never moves at class time and Join only
 * shows when it opens the class; a half-done check is "started" everywhere; a ticked map order names
 * the lesson she really did and hands her on; one set of child names; readable map labels.
 */
function or2Child(array $attributes = []): User
{
    $guardian = User::factory()->create(['role' => 'guardian']);

    return User::factory()->create([
        'role' => 'student', 'parent_id' => $guardian->id, 'onboarding_completed_at' => now(),
        'email_verified_at' => now(), 'world_revealed_at' => now()->subWeek(), 'welcomed_at' => now(),
        'seen_guides' => ['voyage', 'orders', 'island', 'practice', 'lesson', 'writing'],
        'target_sea_year' => 2028, ...$attributes,
    ]);
}

function or2Module(int $order, string $topic, ?string $code = null, string $subject = 'Math'): SyllabusModule
{
    return SyllabusModule::create([
        'code' => $code, 'subject' => $subject, 'topic' => $topic, 'sea_section' => 'A',
        'sequence_order' => $order, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
}

function or2Target(User $child, SyllabusModule $module): WeeklyTarget
{
    return WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $module->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);
}

function or2At(string $local): void
{
    Carbon::setTestNow(Carbon::parse($local, 'America/Port_of_Spain'));
}

afterEach(fn () => Carbon::setTestNow());

/* ───────────── #7: the class never moves the finish line; Join only when it opens the class ───────────── */

it('counts the class in the ring and greys out Join until 15 minutes before class with a link set', function () {
    or2At('2026-12-14 11:00'); // Monday — Standards 3 & 4 meets 5:15–6:15 pm
    or2Module(1, 'Strand 1: Topic 1');
    $child = or2Child();
    $orders = fn (): array => app(TodaysOrders::class)->for($child);
    $class = fn (): ?array => collect($orders()['rows'])->firstWhere('kind', 'class');

    // Isaac 2026-12-17: the class is one of the day's jobs, so it counts all day.
    $total = $orders()['total'];
    expect($class()['url'])->toBeNull()
        ->and($class()['locked'])->toBeTrue()
        ->and($class()['verb'])->toBe('Join class')
        ->and($class()['hint'])->toBe('Starts 5:15 pm · Join opens at 5:00 pm')
        ->and($class()['counted'])->toBeTrue();

    // Window open but the teacher hasn't set the link: still greyed out, never a button that bounces her home.
    or2At('2026-12-14 17:20');
    expect($class()['url'])->toBeNull()
        ->and($class()['locked'])->toBeTrue()
        ->and($class()['hint'])->toBe('Starts 5:15 pm · Opening soon')
        ->and($orders()['total'])->toBe($total);

    app(ClassTimetable::class)->setMeetingUrl('foundation', 'https://meet.example.test/class');
    expect($class()['url'])->toBe(route('class.join'))
        ->and($class()['locked'])->toBeFalse()
        ->and($class()['verb'])->toBe('Join class')
        ->and($class()['counted'])->toBeTrue()
        ->and($orders()['total'])->toBe($total)
        ->and(app(ClassTimetable::class)->canJoinNow('foundation'))->toBeTrue();

    ClassAttendance::create(['class_session_id' => app(ClassTimetable::class)->sessionOn('foundation')->id, 'student_id' => $child->id, 'joined_at' => now()]);
    expect($class()['state'])->toBe('done')
        ->and($orders()['total'])->toBe($total)
        ->and($orders()['done'])->toBe(1);

    // After class the row is gone, and so is its place in the ring.
    or2At('2026-12-14 20:01');
    expect($class())->toBeNull()->and($orders()['total'])->toBe($total - 1);
})->group('audit-r2-orders');

it('opens the Join window 15 minutes before class, not 10', function () {
    or2At('2026-12-14 16:59'); // class 5:15 pm
    $child = or2Child();
    app(ClassTimetable::class)->setMeetingUrl('foundation', 'https://meet.example.test/class');
    $class = fn (): ?array => collect(app(TodaysOrders::class)->for($child)['rows'])->firstWhere('kind', 'class');

    expect($class()['locked'])->toBeTrue();

    or2At('2026-12-14 17:00');
    expect($class()['locked'])->toBeFalse()->and($class()['url'])->toBe(route('class.join'));
})->group('audit-r2-orders');

it('shows the greyed-out Join on the Orders sheet before the window opens', function () {
    or2At('2026-12-14 11:00');
    or2Module(1, 'Strand 1: Topic 1');
    $child = or2Child();

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('data-testid="join-locked"')
        ->assertDontSeeHtml('href="'.route('class.join').'"');
})->group('audit-r2-orders');

it('shows the live class card without a Join until the link is set, then "Class is on" once it has started', function () {
    $child = or2Child();
    $join = 'href="'.route('class.join').'"';

    or2At('2026-12-14 17:08');
    Livewire::actingAs($child)->test(ClassBar::class, ['placement' => 'live'])
        ->assertSeeText('waiting for your teacher')
        ->assertSeeText('Live class with Standards 3 & 4')
        ->assertDontSeeHtml($join);

    app(ClassTimetable::class)->setMeetingUrl('foundation', 'https://meet.example.test/class');
    Livewire::actingAs($child)->test(ClassBar::class, ['placement' => 'live'])
        ->assertSeeText('Class starts at 5:15 pm')
        ->assertSeeHtml($join);

    or2At('2026-12-14 17:30');
    Livewire::actingAs($child)->test(ClassBar::class, ['placement' => 'live'])
        ->assertSeeText('Class is on — join now')
        ->assertDontSeeText('Class is starting!');

    $view = file_get_contents(resource_path('views/livewire/class-bar.blade.php'));
    expect($view)->not->toContain('text-transform: uppercase')
        ->toContain('body:has(.co-panel) [data-live-class].is-not-joined { display: none; }');
})->group('audit-r2-orders');

it('names class-plan rows by their child title with a subject chip', function () {
    or2At('2026-12-14 10:00');
    $factors = or2Module(1, 'Number Concepts: Factors, Multiples, Primes and Square Numbers', 'MATH-004');
    $child = or2Child();
    ClassPlanTopic::create(['class_group' => 'foundation', 'syllabus_module_id' => $factors->id, 'class_date' => '2026-12-14', 'position' => 1]);

    $tasks = collect(app(StudyLoopTasks::class)->for($child));
    expect($tasks->firstWhere('kind', 'class')['label'])->toBe('Class today — Factors and primes')
        ->and($tasks->firstWhere('kind', 'introduce'))->toMatchArray(['label' => 'Before class', 'detail' => 'Factors and primes', 'subject' => 'Maths']);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeText('Factors and primes')
        ->assertDontSeeText('Number Concepts:');
})->group('audit-r2-orders');

/* ───────────── #12: a half-done quick check is "started" everywhere ───────────── */

it('treats a quick check left part-way as started: Continue on the orders, Check on the level bar', function () {
    or2At('2026-12-14 09:00');
    $module = or2Module(1, 'Strand 1: Adding and subtracting');
    Lesson::create(['module_id' => $module->id, 'title' => 'L', 'is_published' => true, 'blocks' => [['type' => 'text', 'content' => 'Hi']]]);
    foreach ([1, 1, 3, 3, 5, 5] as $difficulty) {
        PracticeQuestion::create([
            'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
            'prompt' => 'Pick B '.uniqid(), 'options' => ['A', 'B', 'C', 'D'], 'correct_index' => 1, 'explanation' => 'B.', 'is_active' => true,
        ]);
    }
    $child = or2Child(['target_sea_year' => null]);
    or2Target($child, $module);

    expect(app(TodaysOrders::class)->nextLesson($child)['started'])->toBeFalse();

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->call('beginCheck')->call('answerCheck', 1)->call('answerCheck', 1);

    expect(Cache::has(TodaysOrders::checkProgressKey($child->id, $module->id)))->toBeTrue()
        ->and(app(TodaysOrders::class)->nextLesson($child)['started'])->toBeTrue();

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('class="co-duty is-started" data-order="map"')
        ->assertSeeHtml('">Continue</a>');

    Livewire::actingAs($child)->test(ModuleEntry::class, ['module' => $module])
        ->assertSeeText('Finish your quick check (2 of 6 done)')
        ->assertSeeHtml('data-stage="check"')
        ->assertDontSeeHtml('data-stage="lesson"');
})->group('audit-r2-orders');

/* ───────────── #13: a ticked map order names the lesson she really did ───────────── */

it('names the lesson she worked on today in a ticked "Sail the map", and lists it in "Today so far"', function () {
    or2At('2026-12-14 19:00');
    $next = or2Module(1, 'Strand 1: Adding and subtracting');
    $done = or2Module(2, 'Number Concepts: Factors, Multiples, Primes and Square Numbers', 'MATH-004');
    $child = or2Child();
    or2Target($child, $next);
    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $done->id, 'stage' => ModuleStageCompletion::STAGE_CHECK, 'completed_at' => now()]);

    $map = collect(app(TodaysOrders::class)->for($child)['rows'])->firstWhere('key', 'map');
    expect($map['state'])->toBe('done')
        ->and($map['detail'])->toBe('Factors and primes')
        ->and(app(TodaysOrders::class)->mapWorkOn($child->id))->toBe(['You did the quick check on Factors and primes']);

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeHtml('class="co-duty is-done" data-order="map"')
        ->call('showTab', 'journal')
        ->assertSeeText('Today so far')
        ->assertSeeText('You did the quick check on Factors and primes')
        ->assertSeeText('Next class: Wednesday 5:15 pm')
        ->assertDontSeeText('See you in class');

    StudentProgress::create(['student_id' => $child->id, 'module_id' => $next->id, 'status' => 'mastered']);
    expect(app(TodaysOrders::class)->mapWorkOn($child->id))->toContain('You mastered Adding and subtracting');
})->group('audit-r2-orders');

it('says so once when the map order ticks, and hands her on to the next order', function () {
    or2At('2026-12-14 10:00');
    $module = or2Module(1, 'Strand 1: Topic 1');
    $child = or2Child(['target_sea_year' => null]);
    or2Target($child, $module);
    $this->actingAs($child);

    expect(view('partials.map-order-ticked')->render())->not->toContain('done for today');

    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => ModuleStageCompletion::STAGE_LESSON, 'completed_at' => now()]);
    expect(view('partials.map-order-ticked')->render())->toContain('Sail the map — done for today!')->toContain('Next: Morning Tide')
        ->and(view('partials.map-order-ticked')->render())->not->toContain('done for today');

    expect(file_get_contents(resource_path('views/livewire/practice-walk.blade.php')))->toContain("@include('partials.map-order-ticked')")
        ->and(file_get_contents(resource_path('views/livewire/module-entry.blade.php')))->toContain("@include('partials.map-order-ticked')");
})->group('audit-r2-orders');

/* ───────────── Week list, header, Smooth's greeting ───────────── */

it('marks today\'s lesson "Today" in the week list, keeps the rest quiet, and keeps the header to one line', function () {
    or2At('2026-12-14 09:00');
    $first = or2Module(1, 'Strand 1: Adding and subtracting');
    $second = or2Module(2, 'Strand 2: Multiplying');
    $child = or2Child(['target_sea_year' => null]);
    or2Target($child, $first);
    or2Target($child, $second);

    $html = Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertDontSeeText('of 2 this week')
        ->call('toggleWeek')
        ->assertSeeHtml('<span class="co-time">Today</span>')
        ->assertSeeHtml('class="co-duty-do is-quiet" href="'.route('practice.enter', $second->id).'">Have a look</a>')
        ->html();

    $week = substr($html, strpos($html, 'data-testid="week-lessons"'));
    expect($week)->not->toContain('>Start</a>')
        ->not->toContain('href="'.route('practice.enter', $first->id).'"');
})->group('audit-r2-orders');

it('has Smooth name only this week\'s unfinished lessons, by their short names', function () {
    or2At('2026-12-14 09:00');
    $factors = or2Module(1, 'Number Concepts: Factors, Multiples, Primes and Square Numbers', 'MATH-004');
    $adding = or2Module(2, 'Whole Number Operations: Addition and Subtraction');
    $child = or2Child(['target_sea_year' => null]);
    or2Target($child, $factors);
    or2Target($child, $adding);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $factors->id, 'status' => 'mastered', 'mastered_at' => now()]);
    Cache::put('smooth-briefed:'.$child->id, now()->toDateString(), now()->endOfDay());

    $this->actingAs($child)->get(route('student.voyage'))->assertOk()
        ->assertSeeText("This week we're charting Addition and Subtraction.")
        ->assertDontSeeText('Square Numbers');
})->group('audit-r2-orders');

/* ───────────── Readable, uncovered map and Writer's Log ───────────── */

it('keeps map labels readable, makes room for the desktop panel and puts the writing tip under the prompt', function () {
    $overworld = file_get_contents(resource_path('views/voyage/overworld.blade.php'));
    expect($overworld)->toContain('.vy-thisweek { font-size: max(12px, 2cqw); z-index: 2; }')
        ->toContain('.vy-num { font-size: max(12px, min(2.6cqw, 15px)); }')
        ->toContain('body:has(.co-panel) .vy-wrap { max-width: none; margin-left: 0; padding-left: 344px; }')
        ->toContain('@media (max-width: 420px) { .vy-your { display: none; } }')
        ->not->toMatch('/\.vy-continue-kicker \{[^}]*uppercase/');

    expect(file_get_contents(resource_path('views/livewire/captains-orders.blade.php')))->not->toContain('font-size: 0.8rem');

    $writing = file_get_contents(resource_path('views/livewire/writing-stop.blade.php'));
    expect($writing)->toContain(':inline="true" wire:key="guide-writing"')
        ->and(strpos($writing, 'guide-writing'))->toBeGreaterThan(strpos($writing, 'class="wl-prompt">{{ $prompt->prompt }}'));
})->group('audit-r2-orders');

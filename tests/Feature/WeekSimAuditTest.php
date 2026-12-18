<?php

use App\Http\Middleware\RecordDailyVisit;
use App\Livewire\CaptainsOrders;
use App\Livewire\DiagnosticWalk;
use App\Livewire\MorningTide;
use App\Livewire\SmoothGuide;
use App\Livewire\TreasureChest;
use App\Mail\ChildSignupConfirmation;
use App\Models\DailyPlan;
use App\Models\DailyReadingAssignment;
use App\Models\ModuleStageCompletion;
use App\Models\ReadingPassage;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\XpEvent;
use App\Services\Crews\XpLedger;
use App\Services\LlmService;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Motivation\StreakEconomyService;
use App\Services\Reading\DailyReadingService;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use Livewire\Livewire;

/*
 * Week-sim audit (2026-12-14) fixes: a new student's first week — Morning Tide that never vanishes,
 * a Voyage streak she can actually earn, the home page for remembered children, a login streak that
 * counts the days she uses the app, an honest placement summary, and phone-sized pop-ups.
 */

beforeEach(function () {
    $this->mock(LlmService::class, fn ($m) => $m->shouldReceive('completeJson')->andReturn([]));
});

function wsChild(array $attributes = []): User
{
    return User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now()->subWeek(),
        'welcomed_at' => now(), 'email_verified_at' => now(),
        'seen_guides' => ['voyage', 'orders', 'island', 'practice', 'lesson', 'writing'], ...$attributes,
    ]);
}

function wsPassage(int $level, array $questions = []): ReadingPassage
{
    return ReadingPassage::create([
        'title' => "Level {$level} passage", 'body' => str_repeat('word ', 80), 'reading_level' => $level,
        'word_count' => 80, 'is_active' => true,
        'questions' => $questions ?: [['prompt' => 'Q1', 'type' => 'mc', 'options' => ['a', 'b'], 'correct_index' => 0]],
    ]);
}

function wsModule(string $topic = 'Number Concepts: Factors', int $order = 1, ?string $code = null): SyllabusModule
{
    return SyllabusModule::create([
        'subject' => 'Math', 'topic' => $topic, 'sea_section' => 'A', 'code' => $code,
        'sequence_order' => $order, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
}

/* ───────────── #8 / W2: Morning Tide never vanishes ───────────── */

it('clamps a reading level below the pool to the nearest level that has passages', function () {
    $child = wsChild(['reading_level' => 1]);
    $passage = wsPassage(3);
    wsPassage(5);

    expect(app(DailyReadingService::class)->effectiveLevel($child))->toBe(3)
        ->and(app(DailyReadingService::class)->serve($child)->passage_id)->toBe($passage->id);
})->group('audit-r2-week');

it('serves the nearest unseen passage at any level once her own level is read out', function () {
    $child = wsChild(['reading_level' => 3]);
    $seen = wsPassage(3);
    DailyReadingAssignment::create(['student_id' => $child->id, 'passage_id' => $seen->id, 'date' => now()->subDay()->toDateString()]);
    $far = wsPassage(6);

    expect(app(DailyReadingService::class)->serve($child)?->passage_id)->toBe($far->id);
})->group('audit-r2-week');

it('never eases the level below the pool, and moves at most one step per three readings at a level', function () {
    $child = wsChild(['reading_level' => 4]);
    foreach ([1, 2, 3] as $day) {
        DailyReadingAssignment::create(['student_id' => $child->id, 'passage_id' => wsPassage(4)->id,
            'date' => now()->subDays(10 - $day)->toDateString(), 'comprehension_score' => 20]);
    }
    wsPassage(3);

    $reading = app(DailyReadingService::class);
    $reading->adaptLevel($child);
    expect($child->fresh()->reading_level)->toBe(3);

    // Same weak window again: those readings were at level 4, not her new level, so no second drop.
    $reading->adaptLevel($child->fresh());
    expect($child->fresh()->reading_level)->toBe(3);

    // Three weak readings at level 3, the pool's lowest: she stays at 3.
    foreach ([4, 5, 6] as $day) {
        DailyReadingAssignment::create(['student_id' => $child->id, 'passage_id' => wsPassage(3)->id,
            'date' => now()->subDays(10 - $day)->toDateString(), 'comprehension_score' => 20]);
    }
    $reading->adaptLevel($child->fresh());
    expect($child->fresh()->reading_level)->toBe(3);
})->group('audit-r2-week');

it('stands the Morning Tide down from Orders when she has read every passage', function () {
    Carbon::setTestNow('2026-12-15 16:00'); // a Tuesday
    $child = wsChild();
    $only = wsPassage(5);
    $composer = app(DailyPlanComposer::class);

    expect(array_keys($composer->forDay($child->id)->duties))->toContain('morning_tide');

    DailyReadingAssignment::create(['student_id' => $child->id, 'passage_id' => $only->id, 'date' => '2026-12-14']);

    expect(array_keys($composer->forDay($child->id)->duties))->not->toContain('morning_tide')->toContain('map');
    Carbon::setTestNow();
})->group('audit-r2-week');

/* ───────────── #9 / W3 / W11: a Voyage streak she can earn ───────────── */

it('completes the day and extends the Voyage streak when the map is the last job she finishes', function () {
    Carbon::setTestNow('2026-12-15 16:00');
    $child = wsChild();
    $module = wsModule();
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-15', 'is_writing_day' => false,
        'duties' => ['morning_tide' => true, 'map' => false]]);

    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id,
        'stage' => ModuleStageCompletion::STAGE_CHECK, 'completed_at' => now()]);

    expect(StudentStreak::where('student_id', $child->id)->where('type', StreakEconomyService::MASTER_STREAK)->value('count'))->toBe(1)
        ->and(DailyPlan::where('student_id', $child->id)->first()->completed_at)->not->toBeNull();
    Carbon::setTestNow();
})->group('audit-r2-week');

it('does not hold the streak hostage to a Morning Tide with nothing left to read', function () {
    Carbon::setTestNow('2026-12-15 16:00');
    $child = wsChild();
    $read = wsPassage(5);
    DailyReadingAssignment::create(['student_id' => $child->id, 'passage_id' => $read->id, 'date' => '2026-12-10']);
    DailyPlan::create(['student_id' => $child->id, 'date' => '2026-12-15', 'is_writing_day' => true,
        'duties' => ['morning_tide' => false, 'map' => true, 'writing' => true]]);

    expect(app(StreakEconomyService::class)->completeDailyMinimumIfMet($child->id))->toBeTrue()
        ->and(StudentStreak::where('student_id', $child->id)->where('type', 'voyage')->value('count'))->toBe(1);
    Carbon::setTestNow();
})->group('audit-r2-week');

it('does not tick the map from levels the placement quiz marked known', function () {
    Carbon::setTestNow('2026-12-15 16:00');
    $child = wsChild();
    DB::table('student_progress')->insert(['student_id' => $child->id, 'module_id' => wsModule()->id,
        'status' => 'mastered', 'created_at' => now(), 'updated_at' => now()]);

    expect(app(DailyPlanComposer::class)->forDay($child->id)->duties['map'])->toBeFalse();

    StudentProgress::where('student_id', $child->id)->update(['mastered_at' => now()]);
    expect(app(DailyPlanComposer::class)->forDay($child->id)->duties['map'])->toBeTrue();
    Carbon::setTestNow();
})->group('audit-r2-week');

/* ───────────── #10 / W5: the home page on the web ───────────── */

it('shows a remembered child the landing page on the web, with a signed-in bar to her Voyage', function () {
    $child = wsChild(['name' => 'Kaia Test']);

    $this->actingAs($child)->get('/')
        ->assertOk()
        ->assertSee('data-testid="signed-in-bar"', false)
        ->assertSeeText('Signed in as')
        ->assertSeeText('Kaia')
        ->assertSee(route('student.voyage'), false)
        ->assertSeeText('Not you? Sign out');
})->group('audit-r2-week');

it('still sends a signed-in child home from the home page inside the Kids app', function () {
    $this->actingAs(wsChild())
        ->get('/', ['User-Agent' => 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 SmoothSeasKids'])
        ->assertRedirect();
})->group('audit-r2-week');

it('shows guests no signed-in bar', function () {
    $this->get('/')->assertOk()->assertDontSee('data-testid="signed-in-bar"', false);
})->group('audit-r2-week');

/* ───────────── #17 / W4: the login streak counts days used ───────────── */

it('extends the login streak on a remembered child\'s first request of the day, once', function () {
    $child = wsChild();
    StudentStreak::create(['student_id' => $child->id, 'type' => 'login', 'count' => 2, 'last_activity_date' => now()->subDay()->toDateString()]);

    $this->actingAs($child)->get(route('student.voyage'));
    $this->actingAs($child)->get(route('student.voyage'));

    expect(StudentStreak::where('student_id', $child->id)->where('type', 'login')->value('count'))->toBe(3)
        ->and(session(RecordDailyVisit::SESSION_KEY))->toBe(now()->toDateString());
})->group('audit-r2-week');

/* ───────────── #18 / W7: an honest placement summary ───────────── */

it('never calls the strand she starts in a strength, and names the start by its level', function () {
    $child = wsChild();
    $strong = wsModule('Number Concepts: Place value', 1);
    $start = wsModule('Number Concepts: Factors, Multiples and Primes', 2, 'MATH-004');
    $other = wsModule('Measurement: Length', 3);
    foreach ([[$strong, 'mastered'], [$start, 'needs_work'], [$other, 'mastered']] as [$module, $status]) {
        StudentProgress::create(['student_id' => $child->id, 'module_id' => $module->id, 'status' => $status]);
    }

    $summary = (fn () => $this->summarizeResult($child->id))->call(new DiagnosticWalk);

    expect($summary['strengths'])->toBe(['Measurement'])
        ->and($summary['startWith'])->toBe(config('module_titles.titles.MATH-004'));
})->group('audit-r2-week');

/* ───────────── W12: Morning Tide needs an answer ───────────── */

it('does not accept an empty written answer in the Morning Tide', function () {
    $child = wsChild(['reading_level' => 5]);
    wsPassage(5, [['prompt' => 'Why?', 'type' => 'written']]);

    Livewire::actingAs($child)->test(MorningTide::class)
        ->call('startCheck')
        ->set('currentAnswer', '   ')->call('nextQuestion')
        ->assertHasErrors('currentAnswer')
        ->assertSet('phase', 'check');

    expect(DailyReadingAssignment::where('student_id', $child->id)->first()->completed_at)->toBeNull();
})->group('audit-r2-week');

/* ───────────── W10: one greeting, one chest ───────────── */

it('says "Welcome aboard", not "Welcome back", on her sign-up day', function () {
    $child = wsChild(['created_at' => now()]);
    app(XpLedger::class)->award($child->id, 'welcome', 'first-day');

    $this->actingAs($child)->get(route('student.splash'))
        ->assertOk()->assertSeeText('Welcome aboard')->assertDontSeeText('Welcome back aboard');
})->group('audit-r2-week');

it('does not pop the Voyage chest for prizes the welcome-back chest already offered this visit', function () {
    $child = wsChild(['created_at' => now()->subWeek()]);
    app(XpLedger::class)->award($child->id, 'introduce', 'module:1');

    $this->actingAs($child)->get(route('student.splash'))->assertOk();
    expect(TreasureChest::hasPendingFor($child))->toBeFalse();

    app(XpLedger::class)->award($child->id, 'introduce', 'module:2');
    expect(TreasureChest::hasPendingFor($child))->toBeTrue()
        ->and(XpEvent::where('student_id', $child->id)->whereNull('celebrated_at')->count())->toBe(2);
})->group('audit-r2-week');

/* ───────────── #11 / W9: pop-ups on a phone ───────────── */

it('gives the treasure chest pop-up a 44px close button and closes it', function () {
    $child = wsChild();
    // Today's briefing is already seen, so the chest may pop (one pop-up per visit).
    Cache::put('smooth-briefed:'.$child->id, now()->toDateString(), now()->endOfDay());
    app(XpLedger::class)->award($child->id, 'introduce', 'module:9');

    Livewire::actingAs($child)->test(TreasureChest::class)
        ->assertSeeHtml('aria-label="Close the treasure chest"')
        ->assertSeeHtml('width: 44px; height: 44px')
        ->call('close')
        ->assertDontSeeHtml('class="tc-overlay"');
})->group('audit-r2-week');

it('rolls the Orders sheet up when Smooth\'s briefing hands over, one pop-up at a time', function () {
    Livewire::actingAs(wsChild())->test(CaptainsOrders::class)
        ->set('collapsed', false)
        ->dispatch('orders-attention')
        ->assertSet('collapsed', true);
})->group('audit-r2-week');

it('retires the tip offer when the Smooth chat opens', function () {
    $child = wsChild(['seen_guides' => []]);

    Livewire::actingAs($child)->test(SmoothGuide::class, ['guide' => 'practice'])
        ->set('offered', true)
        ->call('openChat')
        ->assertSet('offered', false)
        ->assertSet('chatOpen', true);
})->group('audit-r2-week');

it('sizes the pop-ups for small phones: bottom sheets, dvh limits, 44px targets', function () {
    $briefing = file_get_contents(resource_path('views/livewire/smooth-briefing.blade.php'));
    $guide = file_get_contents(resource_path('views/livewire/smooth-guide.blade.php'));
    $help = file_get_contents(resource_path('views/partials/help-button.blade.php'));
    $onboarding = file_get_contents(resource_path('views/livewire/voyage-onboarding.blade.php'));

    // Briefing: the "find me" note scrolls with the list; the one button stays pinned below it.
    expect(strpos($briefing, 'class="sb-find"'))->toBeLessThan(strpos($briefing, '{{-- end sb-scroll --}}'))
        ->and($briefing)->toContain('85dvh');
    // Tip offer: a bottom sheet with full-size buttons, not fixed over the top of the page.
    expect($guide)->toContain('.sg-offer { position: fixed; left: 0; right: 0; bottom: 0;')
        ->and($guide)->toContain('min-height: 48px')
        ->and($guide)->not->toContain('top: 72px');
    // Help panel close and onboarding Back are real tap targets; the closed help panel is hidden.
    expect($help)->toContain('width: 44px; height: 44px')->toContain('visibility: hidden')
        ->and($onboarding)->toContain('.wz-back { min-height: 44px');
})->group('audit-r2-week');

/* ───────────── W13: one reminder to the grown-up ───────────── */

it('reminds the grown-up once, about a day before the grace period ends', function () {
    Mail::fake();
    $due = wsChild(['pending_since' => now()->subDays(9)->subHours(2), 'guardian_email' => 'gran@example.com']);
    wsChild(['pending_since' => now()->subHours(10), 'guardian_email' => 'new@example.com']);
    wsChild(['pending_since' => now()->subDays(10)->subHours(8), 'guardian_email' => 'held@example.com']);

    $this->artisan('children:remind-unconfirmed')->assertSuccessful();

    Mail::assertSent(ChildSignupConfirmation::class, 1);
    Mail::assertSent(ChildSignupConfirmation::class, fn ($mail) => $mail->isReminder && $mail->child->is($due) && $mail->hasTo('gran@example.com'));
})->group('audit-r2-week');

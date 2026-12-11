<?php

use App\Livewire\CaptainsOrders;
use App\Models\DailyPlan;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Motivation\DailyPlanComposer;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

function coStudent(): User
{
    return User::factory()->create(['role' => 'student']);
}

it('renders a collapsible Captain\'s Orders sidebar', function () {
    $this->actingAs(coStudent());

    Livewire::test(CaptainsOrders::class)
        ->assertSet('collapsed', false)
        ->assertSet('tab', 'orders')
        ->assertSee('Captain')   // "Captain's Orders" (apostrophe renders as entity)
        ->assertSee('Orders')
        ->call('toggle')
        ->assertSet('collapsed', true)
        ->call('toggle')
        ->assertSet('collapsed', false);
})->group('scenario:CO-01');

it('shows an evening review in the evening brief', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-18 19:00')); // Tuesday evening
    $this->actingAs(coStudent());

    Livewire::test(CaptainsOrders::class)
        ->assertSee('Evening watch')
        ->assertSee('Look back on today');

    Carbon::setTestNow();
})->group('scenario:CO-06');

it('never shows the child a pace or deficit number', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-18 09:00'));
    $this->actingAs(coStudent());

    Livewire::test(CaptainsOrders::class)
        ->assertDontSee('deficit')
        ->assertDontSee('weeks behind')
        ->assertDontSee('target count')
        ->assertDontSee('% complete');

    Carbon::setTestNow();
})->group('scenario:CO-10');

it('states this week\'s goal and progress in the orders tab', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-17 09:00')); // Monday
    $student = coStudent();
    $this->actingAs($student);

    $modules = SyllabusModule::factory()->count(3)->create();
    foreach ($modules as $i => $module) {
        WeeklyTarget::create([
            'student_id' => $student->id,
            'module_id' => $module->id,
            'week_start_date' => '2026-08-17',
            'is_completed' => false,
        ]);
        if ($i === 0) {
            StudentProgress::create([
                'student_id' => $student->id,
                'module_id' => $module->id,
                'status' => 'mastered',
            ]);
        }
    }

    Livewire::test(CaptainsOrders::class)
        ->assertSee('mission')
        ->assertSee('1 of 3 islands conquered');

    Carbon::setTestNow();
})->group('scenario:CO-11');

it('switches between the Orders and the Ship\'s Log, the sidebar\'s second tab', function () {
    $this->actingAs(coStudent());

    Livewire::test(CaptainsOrders::class)
        ->assertSet('tab', 'orders')
        ->assertSeeHtml('data-tour="tab-journal"')
        ->assertSeeHtml("Ship's Log")
        ->assertDontSeeHtml('data-tour="tab-logs"')
        ->call('showTab', 'journal')->assertSet('tab', 'journal')
        ->call('showTab', 'logs')->assertSet('tab', 'journal')   // the old Logs tab folds into the log
        ->call('showTab', 'orders')->assertSet('tab', 'orders');
})->group('scenario:SL-01');

it('lets the tour open a tab as Smooth walks the student through each one (TR-07)', function () {
    $this->actingAs(coStudent());

    Livewire::test(CaptainsOrders::class)
        ->set('collapsed', true)
        ->dispatch('tour-show-tab', tab: 'journal')
        ->assertSet('tab', 'journal')
        ->assertSet('collapsed', false)  // opening a tab also unrolls the orders
        ->dispatch('tour-show-tab', tab: 'orders')
        ->assertSet('tab', 'orders');
})->group('scenario:TR-08');

it('shows the master Voyage streak and sub-streaks in the Ship\'s Log', function () {
    $student = coStudent();
    $this->actingAs($student);
    StudentStreak::create(['student_id' => $student->id, 'type' => 'voyage', 'count' => 3]);
    StudentStreak::create(['student_id' => $student->id, 'type' => 'reading', 'count' => 2]);

    Livewire::test(CaptainsOrders::class)
        ->call('showTab', 'journal')
        ->assertSee('day Voyage streak')
        ->assertSee('Reading')
        ->assertSee('Vocabulary')
        ->assertSee('3');
})->group('scenario:SL-02');

it('shows the day-by-day record and milestones together in the Ship\'s Log', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-19 10:00'));
    $student = coStudent();
    $this->actingAs($student);
    DailyPlan::create([
        'student_id' => $student->id,
        'date' => '2026-08-18',
        'is_writing_day' => false,
        'duties' => ['vocabulary' => true, 'reading' => true, 'map' => true],
    ]);

    Livewire::test(CaptainsOrders::class)
        ->call('showTab', 'journal')
        ->assertSee('day Voyage streak')
        ->assertSee('Recent days')
        ->assertSee('18 Aug')
        ->assertSee('cleared');

    Carbon::setTestNow();
})->group('scenario:SL-03');

// CO-12 — on a phone the orders are a bottom sheet, so the sea stays in view (never a full cover).
it('renders the orders panel as a mobile-safe bottom sheet', function () {
    $this->actingAs(coStudent());

    Livewire::test(CaptainsOrders::class)
        ->assertSee('data-co12="sheet"', false)   // the bottom-sheet marker on the panel
        ->assertSee('56vh');                        // the mobile rule caps height so map shows above
})->group('scenario:CO-12');

// CO-04 — the daily minimum can be completed in any order; each duty checks off independently.
it('lets the daily minimum be completed in any order', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-18 09:00')); // Tuesday (no writing gate to consider)
    $student = coStudent();
    $composer = app(DailyPlanComposer::class);

    $plan = $composer->forDay($student->id);
    $reversed = array_reverse($plan->requiredDuties()); // finish them back-to-front

    foreach ($reversed as $duty) {
        $composer->markDuty($student->id, $duty);
        $fresh = DailyPlan::where('student_id', $student->id)->first();
        expect($fresh->duties[$duty])->toBeTrue(); // checks off as soon as she finishes it, whatever the order
    }

    expect(DailyPlan::where('student_id', $student->id)->first()->isMinimumMet())->toBeTrue();
})->group('scenario:CO-04');

/**
 * SL-07 — the Ship's Log never shows guardian-layer or school
 * information: no weeks-behind figure, no pace deficit, no school grade.
 */
it('never shows guardian-layer or school information in the log', function () {
    Carbon::setTestNow(Carbon::parse('2026-08-18 08:00'));
    $this->actingAs(coStudent());

    Livewire::test(CaptainsOrders::class)
        ->set('tab', 'journal')
        ->assertDontSeeText('weeks behind')
        ->assertDontSeeText('behind pace')
        ->assertDontSeeText('School grade')
        ->assertDontSeeText('deficit');

    Carbon::setTestNow();
})->group('scenario:SL-07');

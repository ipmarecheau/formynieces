<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\ModuleEntry;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WritingPrompt;
use App\Services\Motivation\DailyPlanComposer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

uses(RefreshDatabase::class);

/** A student on a Monday (writing day) with a prompt this week, writing not yet done. */
function wgSetup(): array
{
    Carbon::setTestNow(Carbon::parse('2026-08-17 09:00')); // Monday
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);
    WritingPrompt::create([
        'week_start_date' => Carbon::parse('2026-08-17')->toDateString(),
        'title' => 'Prompt', 'prompt' => 'Write.', 'type' => 'narrative',
    ]);
    $module = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);

    return [$student, $module];
}

// WR-07 (changed 2026-12-08) — writing never holds back advancing on the map.
it('opens a new level on a writing day even before the writing is done', function () {
    [$student, $module] = wgSetup();

    Livewire::actingAs($student)
        ->test(ModuleEntry::class, ['module' => $module])
        ->assertNoRedirect();
})->group('scenario:WR-07');

// CO-05 (changed 2026-12-08) — the writing duty stays in the orders while the level opens.
it('keeps the writing duty in the day orders while a new level opens', function () {
    [$student, $module] = wgSetup();

    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])->assertNoRedirect();

    expect(app(DailyPlanComposer::class)->forDay($student->id)->duties)->toHaveKey('writing');
})->group('scenario:CO-05');

// AM-11 (changed 2026-12-08) — the level opens normally from the map, writing done or not.
it('opens a new level from the map without bouncing back to it', function () {
    [$student, $module] = wgSetup();

    $this->actingAs($student)
        ->get(route('practice.enter', $module))
        ->assertOk()
        ->assertDontSee('vy-flash-go', false);
})->group('scenario:AM-11');

// CO-05 — opening a level on a writing day never flashes a writing-first message.
it('never sends her back to the map with a writing-first message', function () {
    [$student, $module] = wgSetup();

    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module]);

    expect(session('writingGate'))->toBeNull();
})->group('scenario:CO-05');

it('surfaces the writing-gate message on the voyage map, not a silent bounce', function () {
    [$student] = wgSetup();

    // The gate flashes writingGate and redirects to the map — the map must SHOW it.
    $this->actingAs($student)
        ->withSession(['writingGate' => 'Finish your writing first, then this level opens'])
        ->get(route('student.voyage'))
        ->assertOk()
        ->assertSee('vy-flash', false)
        ->assertSee('Finish your writing first');
})->group('scenario:CO-05');

// TR-07 — the guided tour must be able to open the first lesson, so the writing gate is bypassed on tour.
it('does not gate the first lesson while a student is on the guided tour', function () {
    [$student, $module] = wgSetup();
    $student->setTourStage('island');   // mid-tour, about to open the first stop

    Livewire::actingAs($student->fresh())
        ->test(ModuleEntry::class, ['module' => $module])
        ->assertNoRedirect()
        ->assertSet('tourMode', true);
})->group('scenario:TR-07');

// SH-05 / WR-01 — the writing duty hands her the way to the prompt.
it('links the writing duty straight to the writing prompt', function () {
    [$student] = wgSetup();

    $this->actingAs($student)
        ->get(route('student.voyage'))
        ->assertOk();

    Livewire::actingAs($student)
        ->test(CaptainsOrders::class)
        ->assertSeeHtml('href="'.route('student.writing').'"');
})->group('scenario:SH-05');

it('opens the writing prompt from the writing duty, with no way to tick it off unwritten', function () {
    [$student] = wgSetup();

    $orders = Livewire::actingAs($student)
        ->test(CaptainsOrders::class)
        ->assertSeeHtml('href="'.route('student.writing').'"')
        ->assertDontSee('mark done');

    expect(method_exists($orders->instance(), 'completeThread'))->toBeFalse()
        ->and(app(DailyPlanComposer::class)->forDay($student->id)->duties)->toHaveKey('writing');
})->group('scenario:SH-05');

<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\ModuleEntry;
use App\Models\PracticeAttempt;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WritingPrompt;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Motivation\WritingGate;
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

// WR-07 — writing is the writing-day gate to advancing on the map.
it('blocks a new level on a writing day until writing is done', function () {
    [$student, $module] = wgSetup();

    expect(app(WritingGate::class)->blocksNewLevel($student->id, $module->id))->toBeTrue();
})->group('scenario:WR-07');

// CO-05 — already-started levels remain playable; the gate is only for new ones.
it('never gates an already-started level', function () {
    [$student, $module] = wgSetup();
    PracticeAttempt::factory()->create(['student_id' => $student->id, 'module_id' => $module->id]);

    expect(app(WritingGate::class)->blocksNewLevel($student->id, $module->id))->toBeFalse();
})->group('scenario:CO-05');

// AM-11 — once the day's writing is done, the new level opens normally.
it('lifts the gate once the day writing is done', function () {
    [$student, $module] = wgSetup();
    app(DailyPlanComposer::class)->markDuty($student->id, 'writing');

    expect(app(WritingGate::class)->blocksNewLevel($student->id, $module->id))->toBeFalse();
})->group('scenario:AM-11');

// CO-05 — sailing to a new level sends her back to the map (still explorable), not a hard wall.
it('sails a new level back to the map when writing is pending', function () {
    [$student, $module] = wgSetup();

    Livewire::actingAs($student)
        ->test(ModuleEntry::class, ['module' => $module])
        ->assertRedirect();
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

// SH-05 / WR-01 — the gate must hand her the way through it, not just name it.
it('links straight to the writing prompt when the gate sails her back', function () {
    [$student, $module] = wgSetup();

    $this->actingAs($student)
        ->followingRedirects()
        ->get(route('practice.enter', $module))
        ->assertOk()
        ->assertSee('vy-flash-go', false)
        ->assertSee(route('student.writing'), false);
})->group('scenario:SH-05');

it('opens the writing prompt from the writing duty, with no way to tick it off unwritten', function () {
    [$student] = wgSetup();

    $orders = Livewire::actingAs($student)
        ->test(CaptainsOrders::class)
        ->assertSeeHtml('href="'.route('student.writing').'"')
        ->assertDontSee('mark done');

    expect(method_exists($orders->instance(), 'completeThread'))->toBeFalse()
        ->and(app(WritingGate::class)->blocksNewLevel($student->id, SyllabusModule::first()->id))->toBeTrue();
})->group('scenario:SH-05');

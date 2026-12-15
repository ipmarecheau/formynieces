<?php

use App\Livewire\ModuleEntry;
use App\Livewire\MorningTide;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Pacing\AdventureMapBuilder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;

uses(RefreshDatabase::class);

// SH-08 — every child-layer screen offers a consistent way back to the Voyage.
it('offers a back-to-Voyage control on the module entry screen', function () {
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);
    $module = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);

    // LL-38: inside a level the way home is the level's own island, not the whole sea.
    $slug = app(AdventureMapBuilder::class)->islandSlugForModule($student, $module->id);

    Livewire::actingAs($student)
        ->test(ModuleEntry::class, ['module' => $module])
        ->assertSee('Back to the island')
        ->assertSee(route('student.voyage.island', $slug), false);
})->group('scenario:SH-08', 'scenario:LL-38');

it('offers a back-to-Voyage control on the Morning Tide', function () {
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);

    Livewire::actingAs($student)
        ->test(MorningTide::class)
        ->assertSee('Back to my Voyage');
})->group('scenario:SH-08');

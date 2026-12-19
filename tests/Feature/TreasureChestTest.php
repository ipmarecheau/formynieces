<?php

use App\Livewire\TreasureChest;
use App\Livewire\WorldReveal;
use App\Models\User;
use App\Models\XpEvent;
use App\Services\Crews\XpLedger;
use Illuminate\Support\Facades\Cache;
use Livewire\Livewire;

function chestStudent(): User
{
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now(), 'email_verified_at' => now()]);

    // CO-20: the chest waits while Smooth's daily briefing is still to come — these children were briefed.
    Cache::put('smooth-briefed:'.$student->id, now()->toDateString(), now()->endOfDay());

    return $student;
}

it('pops a chest for each reward moment, shows what earned it, and celebrates it once', function () {
    $student = chestStudent();
    $ledger = app(XpLedger::class);
    $ledger->award($student->id, 'introduce', 'module:1');
    $ledger->award($student->id, 'introduce', 'module:2');
    $ledger->award($student->id, 'mastery', 'module:1');

    Livewire::actingAs($student)->test(TreasureChest::class)
        ->assertSeeText('You earned a treasure chest!')
        ->call('open')
        ->assertSet('opened', true)
        ->assertSeeText('+90 XP')
        ->assertSeeText('You finished a lesson ×2')
        ->assertSeeText('You learned a new level')
        ->call('close')
        ->assertDontSeeText('Treasure!');

    expect(XpEvent::where('student_id', $student->id)->whereNull('celebrated_at')->count())->toBe(0);

    Livewire::actingAs($student)->test(TreasureChest::class)->assertDontSeeText('treasure chest');
})->group('scenario:TC-01');

it('covers class, homework and drills, but not the small XP for each answer', function () {
    $student = chestStudent();
    $ledger = app(XpLedger::class);
    $ledger->award($student->id, 'answer', 'attempt:1');

    Livewire::actingAs($student)->test(TreasureChest::class)->assertDontSeeText('treasure chest');

    $ledger->award($student->id, 'class', 'session:1');
    $ledger->award($student->id, 'homework', 'submission:1');
    $ledger->award($student->id, 'drill', 'drill:1');

    Livewire::actingAs($student)->test(TreasureChest::class)
        ->call('open')
        ->assertSeeText('You came to class')
        ->assertSeeText('You handed in your homework')
        ->assertSeeText('You finished an exam drill')
        ->assertSeeText('+95 XP');

    expect(XpEvent::where('source', 'answer')->first()->celebrated_at)->toBeNull();
})->group('scenario:TC-01');

it('shows the chest on the Voyage map and on islands', function () {
    $student = chestStudent();
    app(XpLedger::class)->award($student->id, 'mastery', 'module:1');

    $this->actingAs($student)->get(route('student.voyage'))->assertOk()->assertSeeText('You earned a treasure chest!');
    expect(file_get_contents(resource_path('views/voyage/island.blade.php')))->toContain('<livewire:treasure-chest');
})->group('scenario:TC-01');

it('does not pop the day-one chest again once it was opened in onboarding', function () {
    $student = chestStudent();
    $student->forceFill(['world_revealed_at' => now()])->save();

    Livewire::actingAs($student)->test(WorldReveal::class)->call('openChest');

    expect(XpEvent::where('source', 'welcome')->first()->celebrated_at)->not->toBeNull();
    Livewire::actingAs($student)->test(TreasureChest::class)->assertDontSeeText('treasure chest');
})->group('scenario:TC-01');

<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\ClassBar;
use App\Livewire\SmoothBriefing;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use Livewire\Livewire;

function briefStudent(array $attributes = []): User
{
    return User::factory()->create(array_merge([
        'role' => 'student', 'onboarding_completed_at' => now(), 'email_verified_at' => now(),
        'preferred_name' => 'Mara', 'seen_guides' => ['voyage', 'orders'],
    ], $attributes));
}

it('puts the live class card in Captain\'s Orders and keeps only live moments on the map', function () {
    $student = briefStudent(['class_group' => 'foundation']);

    $orders = file_get_contents(resource_path('views/livewire/captains-orders.blade.php'));
    $map = file_get_contents(resource_path('views/voyage/overworld.blade.php'));
    expect($orders)->toContain('<livewire:class-bar placement="orders"')
        ->and($map)->toContain('<livewire:class-bar placement="live"')
        ->and($map)->not->toContain('placement="home"');

    // Inside the orders: next class and homework, and no polling of its own.
    Livewire::actingAs($student)->test(ClassBar::class, ['placement' => 'orders'])
        ->assertSeeText('Next class')
        ->assertSeeText('Homework')
        ->assertDontSeeHtml('wire:poll');

    // On the map, with no class open, the class bar shows nothing.
    Livewire::actingAs($student)->test(ClassBar::class, ['placement' => 'live'])
        ->assertDontSeeText('Next class')
        ->assertDontSeeText('Homework');

    Livewire::actingAs($student)->test(CaptainsOrders::class)
        ->assertSet('collapsed', false)
        ->assertSeeText('Next class');
})->group('scenario:CO-13');

it('briefs the child once a day with today\'s jobs and this week\'s mission, then points to the orders', function () {
    $student = briefStudent();
    $module = SyllabusModule::factory()->create(['topic' => 'Number: Place value']);
    WeeklyTarget::create(['student_id' => $student->id, 'module_id' => $module->id, 'week_start_date' => now()->startOfWeek()->toDateString()]);

    $this->actingAs($student)->get(route('student.voyage'))->assertOk()
        ->assertSeeText('Ahoy, Mara!')
        ->assertSeeText("Today's important jobs", false)
        ->assertSeeText('0 of 1 islands conquered')
        ->assertSeeText('Number: Place value')
        ->assertSeeText("You can always find me in Captain's Orders", false);

    Livewire::actingAs($student)->test(SmoothBriefing::class)
        ->assertSet('show', true)
        ->call('dismiss')
        ->assertSet('show', false)
        ->assertDispatched('orders-attention');

    // Same day: not again.
    Livewire::actingAs($student)->test(SmoothBriefing::class)->assertSet('show', false);

    // Tomorrow: Smooth is back.
    $this->travel(1)->days();
    Livewire::actingAs($student)->test(SmoothBriefing::class)->assertSet('show', true);
})->group('scenario:CO-14');

it('shows Smooth on the orders and lights them up every 30 minutes, across pages', function () {
    $student = briefStudent();

    $this->actingAs($student)->get(route('student.voyage'))->assertOk()
        ->assertSee('data-orders-attention', false)
        ->assertSee('localStorage.getItem(KEY)', false)
        ->assertSee("addEventListener('orders-attention'", false);

    expect(SmoothBriefing::ATTENTION_MINUTES)->toBe(30)
        ->and(file_get_contents(resource_path('views/livewire/captains-orders.blade.php')))
        ->toContain('.co-attn')->toContain('prefers-reduced-motion');
})->group('scenario:CO-15');

it('remembers a dismissed briefing on the server, so a new sign-in the same day does not bring it back', function () {
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);

    Livewire::actingAs($student)->test(SmoothBriefing::class)->assertSet('show', true)->call('dismiss');

    session()->flush();   // a fresh session — e.g. she signed out and back in

    Livewire::actingAs($student)->test(SmoothBriefing::class)->assertSet('show', false);
})->group('child-day-audit');

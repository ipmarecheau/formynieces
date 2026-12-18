<?php

// tests/Feature/SmoothAsksTest.php — CS-15: Smooth asks a self-signed-up child the get-to-know-you questions on day 2.

use App\Livewire\CaptainsOrders;
use App\Models\User;
use Livewire\Livewire;

function saChild(array $extra = []): User
{
    $child = User::factory()->create(array_merge([
        'role' => 'student',
        'guardian_email' => 'mum@example.com',
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(),
        'seen_guides' => ['orders'],
    ], $extra));
    $child->forceFill(['created_at' => $extra['created_at'] ?? now()->subDays(2)])->save();

    return $child->fresh();
}

it('asks a self-signed-up child what they like, then how maths feels, from day 2', function () {
    $child = saChild();

    $orders = Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSeeText('Which do you like more?')
        ->call('answerSmooth', 'likes', 'reading')
        ->assertDontSeeText('Which do you like more?')
        ->assertSeeText('How does maths feel?')
        ->call('answerSmooth', 'feel', 'tricky')
        ->assertDontSeeText('How does maths feel?');

    expect($child->fresh()->learning_profile)->toBe(['likes Reading most', 'maths feels tricky']);

    Livewire::actingAs($child->fresh())->test(CaptainsOrders::class)
        ->assertDontSeeText('Which do you like more?')
        ->assertDontSeeText('How does maths feel?');
})->group('scenario:CS-15');

it('lets the child skip either question, and never asks it again', function () {
    $child = saChild();

    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->call('skipSmooth', 'likes')
        ->assertSeeText('How does maths feel?')
        ->call('skipSmooth', 'feel')
        ->assertDontSeeText('How does maths feel?');

    expect($child->fresh()->learning_profile ?? [])->toBe([])
        ->and($child->fresh()->hasSeenGuide('ask-likes'))->toBeTrue()
        ->and($child->fresh()->hasSeenGuide('ask-feel'))->toBeTrue();
})->group('scenario:CS-15');

it('waits until day 2, and never asks a child whose parent set them up', function () {
    Livewire::actingAs(saChild(['created_at' => now()->subHours(5)]))->test(CaptainsOrders::class)
        ->assertDontSeeText('Which do you like more?');

    Livewire::actingAs(saChild(['guardian_email' => null]))->test(CaptainsOrders::class)
        ->assertDontSeeText('Which do you like more?');

    Livewire::actingAs(saChild())->test(CaptainsOrders::class)
        ->call('answerSmooth', 'likes', 'not-a-choice')
        ->assertSeeText('Which do you like more?');
})->group('scenario:CS-15');

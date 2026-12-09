<?php

use App\Models\User;

use function Pest\Laravel\actingAs;

it('redirects an unverified guardian away from child setup once they have a child', function () {
    // FR-08: the first child may be added before verifying; any further child waits for it.
    $guardian = User::factory()->unverified()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);

    actingAs($guardian)
        ->get('/child-setup')
        ->assertRedirect(route('verification.notice'));
})->group('scenario:GO-02', 'scenario:FR-08');

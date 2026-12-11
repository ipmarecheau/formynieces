<?php

use App\Models\User;

it('registers a guardian with an 18+ attestation', function () {
    $page = visit('/register');

    // One consent (18+, parent/guardian, terms) gates both social and email sign-up.
    $page->check('#consent')
        ->click('#email-toggle')
        ->type('#email', 'guardian@example.test')
        ->type('#password', 'password123')
        ->click('#submit');

    // FR-08: straight on to adding a child; the emailed code is entered afterwards.
    $page->assertPathContains('child-setup');

    $this->assertAuthenticated();

    $user = User::where('email', 'guardian@example.test')->first();

    expect($user)->not->toBeNull()
        ->and($user->role)->toBe('guardian')
        ->and($user->age_attested_at)->not->toBeNull()
        ->and($user->hasVerifiedEmail())->toBeFalse();
});

it('lets an unverified guardian add their first child before verifying (FR-08)', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
        'email_verified_at' => null, // unverified
    ]);
    $this->actingAs($guardian);

    visit('/child-setup')
        ->assertPathContains('child-setup')
        ->assertSee('Add your first child')
        ->assertNoJavascriptErrors();
});

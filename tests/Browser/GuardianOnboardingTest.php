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

    // PW-02: straight into the parent wizard (which adds the child, FR-08); the emailed
    // code is entered afterwards.
    $page->assertPathContains('parent-setup')
        ->assertSee('What should we call you?');

    $this->assertAuthenticated();

    $user = User::where('email', 'guardian@example.test')->first();

    expect($user)->not->toBeNull()
        ->and($user->role)->toBe('guardian')
        ->and($user->age_attested_at)->not->toBeNull()
        ->and($user->hasVerifiedEmail())->toBeFalse();

    // The wizard's required screens: her name, who she is, how many, then the child.
    $page->type('#pw-name', 'Keisha')
        ->click('Next')
        ->assertSee('Who are you to your child?')
        ->click('Mum')
        ->click('Next')
        ->assertSee('How many children sit SEA?')
        ->click('.pw-cards.three .pw-card:first-child')
        ->assertSee('First name')
        ->type('#pw-child', 'Amara')
        ->click('.pw-cards.three .pw-card:last-child')
        ->assertSee('SEA in')
        ->click('Next')
        ->assertSee('What matters most for Amara?')  // on to the optional screens
        ->assertNoJavascriptErrors();

    // The child is made and linked, and the parent counts as onboarded.
    expect($user->fresh()->students()->where('name', 'Amara')->exists())->toBeTrue()
        ->and($user->fresh()->needsParentOnboarding())->toBeFalse();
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

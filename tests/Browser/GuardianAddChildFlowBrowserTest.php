<?php

use App\Models\GuardianProfile;
use App\Models\User;

it('lets a verified guardian with no child log in, land on the dashboard, and add a child', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
        'email' => 'browser-guardian@example.test',
        // UserFactory default password is "password".
    ]);
    // PW-02: she has finished the parent wizard (e.g. her child was later removed), so Home
    // opens with the Add child empty state rather than handing her to /parent-setup.
    GuardianProfile::factory()->onboarded()->create(['user_id' => $guardian->id]);

    $page = visit('/login');

    $page->type('#email', 'browser-guardian@example.test')
        ->type('#password', 'password')
        ->click('button[type=submit]');

    // Lands on the guardian dashboard with the Add child empty state —
    // never the email-verification screen (her email is already verified).
    $page->assertPathContains('guardian/dashboard')
        ->assertSee('Add child')
        ->assertDontSee('verify your email');

    // Open the Add child empty state → child setup.
    $page->click('a[href*="child-setup"]')
        ->assertPathContains('child-setup');

    // Create her first child, one step at a time: name (the login is previewed), then
    // her class from the chips (GO-19: the SEA year is worked out from the Standard).
    // The password is generated (no password fields).
    $page->type('#name', 'Amara Okafor')
        ->assertSeeIn('#username-preview', 'aokaf')
        ->click('.rw-next')
        ->click('label.year-chip:has(input[value="5"])')
        ->click('button[type=submit]');

    // The student is created and linked to the guardian, with no verification step.
    $page->assertSee('Amara Okafor');
    expect($guardian->students()->where('name', 'Amara Okafor')->exists())->toBeTrue();

})->group('scenario:GO-18');

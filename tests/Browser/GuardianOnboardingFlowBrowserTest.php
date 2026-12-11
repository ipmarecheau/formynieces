<?php

use App\Models\User;

/**
 * Browser (Playwright) verification for the screen-backed Guardian Onboarding
 * scenarios: the registration form's framing (GO-09), the setup-journey stepper
 * (GO-10), and the email-verification notice (GO-11).
 */
it('GO-09: registration asks only for what she needs to sign in, never a name', function () {
    $page = visit('/register');

    // Social-first, with email + password behind the alternative; no name field at all.
    $page->assertNoJavascriptErrors()
        ->assertSee('account you already have')
        ->assertMissing('#name')
        ->click('#email-toggle')
        ->assertVisible('#email')
        ->assertVisible('#password')
        ->assertMissing('#name');
});

it('GO-10: the setup journey shows which step she is on and how many remain', function () {
    $page = visit('/register');

    $page->assertNoJavascriptErrors()
        ->assertSee('Step 1 of'); // the stepper names her position in the journey
});

it('GO-11: the verification notice tells her how to resend and reach a human', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'email_verified_at' => null,
    ]);
    $this->actingAs($guardian);

    $page = visit('/verify-email');

    $page->assertNoJavascriptErrors()
        ->assertSee('Resend email')              // she can resend without leaving the flow
        ->assertSee('Contact us');               // and reach a real person for help
});

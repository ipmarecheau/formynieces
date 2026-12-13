<?php

use App\Models\User;

it('shows guest CTAs on the landing page for visitors', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('Create your account')
        ->assertSee(route('register'))
        ->assertSee('Book a free call')
        ->assertSee(route('login'))           // parent sign in
        ->assertSee(route('student.login')); // student sign in
});

it('builds every landing-page link from the app URL, never a hard-coded domain', function () {
    // A pasted, pre-rendered page once sent production visitors to the private dev site.
    expect(file_get_contents(resource_path('views/welcome.blade.php')))
        ->not->toContain('dev.smoothseas.org')
        ->not->toContain('https://smoothseas.org');
});

it('shows the user greeting and a logout on the landing page when authenticated', function () {
    // A signed-in child is sailed to her Voyage instead (journey audit); a parent sees the landing.
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'name' => 'Aaliyah Thomas',
        'onboarding_completed_at' => now(),
        'email_verified_at' => now(),
    ]);

    $this->actingAs($guardian)->get('/')
        ->assertOk()
        ->assertSee('Aaliyah')          // greeting shows their first name
        ->assertSee('Log out')
        ->assertSee('My Dashboard')
        ->assertSee('Go to your dashboard')
        ->assertDontSee('href="'.route('register').'"', false) // guest sign-up CTAs hidden
        ->assertDontSeeText('Prefer to talk first')
        ->assertDontSeeText('Create an account')           // no signup prompt when logged in
        ->assertDontSeeText('Sign In');                    // no sign-in prompt when logged in
});

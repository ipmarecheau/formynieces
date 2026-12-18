<?php

// tests/Feature/SignupChooserTest.php — CS-14: sign-up asks "student or parent?" first.

use App\Models\User;

it('asks "student or parent?" first, with sign in and a grown-up code on the same screen', function () {
    $this->get(route('signup.start'))->assertOk()
        ->assertSeeText("I'm a student", false)
        ->assertSeeText("I'm a parent", false)
        ->assertSeeText('Start now, free for '.User::PENDING_GRACE_DAYS.' days', false)
        ->assertSee('href="'.route('student.onboard').'"', false)
        ->assertSee('href="'.route('register').'"', false)
        ->assertSeeText('Sign in')
        ->assertSee(route('student.login'), false)
        ->assertSeeText('Use a code from your grown-up')
        ->assertSee(route('student.pair'), false);
})->group('scenario:CS-14');

it('sends a signed-in visitor to their own home instead', function () {
    $student = User::factory()->create(['role' => 'student']);
    $this->actingAs($student)->get(route('signup.start'))->assertRedirect(route('student.voyage'));

    auth()->logout();
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    $this->actingAs($guardian)->get(route('signup.start'))->assertRedirect(route('dashboard'));
})->group('scenario:CS-14');

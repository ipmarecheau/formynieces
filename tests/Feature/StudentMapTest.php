<?php

// tests/Feature/StudentMapTest.php

use App\Models\User;

it('keeps the guardian dashboard behind verification', function () {
    $guardian = User::create([
        'name' => 'Parent',
        'email' => 'parent-'.uniqid().'@example.com',
        'password' => bcrypt('secret'),
        'role' => 'parent',
        // unverified guardian
    ]);

    // The verified-gated dashboard should NOT be reachable unverified.
    $this->actingAs($guardian)->get(route('dashboard'))->assertRedirect();
})->group('scenario:GO-02');

it('sends a child from the old map and /dashboard to their Voyage', function () {
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);

    // Week-sim audit W4: her first request of the day starts her login (days-used) streak, so
    // /dashboard sends her home via the welcome splash (SH-06), which flows on into the Voyage.
    $this->actingAs($student)->get(route('student.map'))->assertRedirect(route('student.voyage'));
    $this->actingAs($student)->get(route('dashboard'))->assertRedirect(route('student.splash'));
})->group('child-day-audit');

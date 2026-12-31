<?php

use App\Models\User;

it('routes a new student with incomplete onboarding to Smooth first (OV-01)', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);

    $student = User::factory()->create([
        'role' => 'student',
        'parent_id' => $guardian->id,
        'email' => 'aaliyah@students.formynieces.com',
        'onboarding_completed_at' => null,
    ]);

    $response = $this->post('/login', [
        'email' => $student->email,
        'password' => 'password', // factory default
    ]);

    $response->assertRedirect(route('student.onboard'));
})->group('scenario:GO-05');

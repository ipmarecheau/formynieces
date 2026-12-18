<?php

// tests/Feature/StudentMapTest.php

use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;

it('lets an unverified student reach their own map', function () {
    $this->markTestSkipped('Old student dashboard (/my-map) retired for children on 2026-12-12 (child-day audit); kept until Isaac decides whether to delete it.');

    $student = User::create([
        'name' => 'Aaliyah',
        'email' => 'aaliyah-'.uniqid().'@students.formynieces.com',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'onboarding_completed_at' => now(),
        // deliberately NOT verified — synthetic student emails never are
    ]);

    $this->actingAs($student)->get(route('student.map'))->assertOk();
}); // classic /my-map access — not the voyage (AM); left untagged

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

it('links a needs_work module to its practice page on the map', function () {
    $this->markTestSkipped('Old student dashboard (/my-map) retired for children on 2026-12-12 (child-day audit); kept until Isaac decides whether to delete it.');

    $student = User::factory()->create([
        'role' => 'student',
        'onboarding_completed_at' => now(),
    ]);
    $module = SyllabusModule::factory()->create([
        'topic' => 'Fractions: Adding Like Denominators',
    ]);
    StudentProgress::create([
        'student_id' => $student->id,
        'module_id' => $module->id,
        'status' => 'needs_work',
    ]);

    $this->actingAs($student)
        ->get(route('student.map'))
        ->assertOk()
        ->assertSee(route('practice.walk', $module->id), false); // false = don't escape the URL

})->group('scenario:LL-02');

it('sends a child from the old map and /dashboard to their Voyage', function () {
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]);

    // Week-sim audit W4: her first request of the day starts her login (days-used) streak, so
    // /dashboard sends her home via the welcome splash (SH-06), which flows on into the Voyage.
    $this->actingAs($student)->get(route('student.map'))->assertRedirect(route('student.voyage'));
    $this->actingAs($student)->get(route('dashboard'))->assertRedirect(route('student.splash'));
})->group('child-day-audit');

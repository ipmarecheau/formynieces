<?php

use App\Models\StudentStreak;
use App\Models\User;
use App\Models\XpEvent;

function ml07Student(): User
{
    $student = User::factory()->create([
        'role' => 'student',
        'email' => 'aaliyah-ml07-'.uniqid().'@students.formynieces.com',
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(), // an established returning student
    ]);
    StudentStreak::create([
        'student_id' => $student->id,
        'type' => 'practice',
        'count' => 5,
        'last_activity_date' => now()->toDateString(),
    ]);

    return $student;
}

it('sends a logging-in student with active streaks to the streak splash', function () {
    $student = ml07Student();

    $this->post('/login', [
        'email' => $student->email,
        'password' => 'password', // factory default
    ])->assertRedirect(route('student.splash'));
})->group('scenario:ML-07');

it('shows the one Voyage streak, a closed chest, and a continue link to the map', function () {
    $student = ml07Student();
    StudentStreak::create(['student_id' => $student->id, 'type' => 'voyage', 'count' => 3, 'last_activity_date' => now()->toDateString()]);
    // The chest is only closed when it holds a prize (journey audit).
    XpEvent::create(['student_id' => $student->id, 'source' => 'introduce', 'reference' => 'ml07', 'points' => 20, 'awarded_on' => now()->toDateString()]);

    $this->actingAs($student)
        ->get(route('student.splash'))
        ->assertOk()
        ->assertSeeText('3 day Voyage streak')       // one headline streak (child-day audit)
        ->assertDontSeeText('day practice streak')    // the sub-streaks live in Ship's Log
        ->assertSeeText('Tap the chest to see your prizes!')
        ->assertSee(route('student.voyage'));         // continues on to her Voyage (SH-06)
})->group('scenario:ML-07');

// Note: every login creates a 'login' streak (ML-04 hook fires during authentication),
// so a logging-in student always has at least one active streak and always sees the
// splash — matching the intended "splash on login" UX. The redirect's map fallback
// remains as defensive code for non-login contexts.

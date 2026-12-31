<?php

use App\Models\StudentStreak;
use App\Models\User;
use App\Services\Motivation\StreakService;
use Illuminate\Support\Carbon;

function ml02Student(): User
{
    return User::create([
        'name' => 'Aaliyah',
        'email' => 'aaliyah-ml02-'.uniqid().'@example.com',
        'password' => bcrypt('password'),
        'role' => 'student',
        'email_verified_at' => now(),
    ]);
}

it('resets the practice streak to 1 after a missed day and marks the restart', function () {
    $student = ml02Student();
    StudentStreak::create([
        'student_id' => $student->id,
        'type' => 'practice',
        'count' => 9,
        'last_activity_date' => Carbon::today()->subDays(2)->toDateString(), // missed yesterday
    ]);

    app(StreakService::class)->recordActivity($student->id, 'practice');

    $streak = StudentStreak::where('student_id', $student->id)->where('type', 'practice')->first();
    expect($streak->count)->toBe(1);
    expect($streak->restarted_at?->toDateString())->toBe(Carbon::today()->toDateString());
})->group('scenario:ML-02');

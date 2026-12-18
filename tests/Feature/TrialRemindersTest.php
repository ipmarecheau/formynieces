<?php

// tests/Feature/TrialRemindersTest.php — CS-16: the grown-up is reminded through the child's free days.

use App\Mail\ChildSignupConfirmation;
use App\Models\User;
use Illuminate\Support\Facades\Mail;

function trChild(?DateTimeInterface $pendingSince, string $email): User
{
    $child = User::factory()->create(['role' => 'student', 'name' => 'Zara', 'guardian_email' => $email]);
    $child->forceFill(['pending_since' => $pendingSince])->save();

    return $child;
}

it('emails the grown-up on days 1, 3, 7 and 9, saying how many free days are left', function () {
    Mail::fake();
    foreach ([1, 3, 7, 9] as $day) {
        trChild(now()->subDays($day)->subHours(2), "day{$day}@example.com");
    }
    foreach ([0, 2, 5, 8] as $day) {
        trChild(now()->subDays($day)->subHours(2), "quiet{$day}@example.com");
    }

    $this->artisan('children:remind-unconfirmed')->assertSuccessful();

    Mail::assertSent(ChildSignupConfirmation::class, 4);
    foreach ([1 => 9, 3 => 7, 7 => 3, 9 => 1] as $day => $left) {
        Mail::assertSent(ChildSignupConfirmation::class, fn ($mail) => $mail->hasTo("day{$day}@example.com") && $mail->isReminder && $mail->daysLeft === $left);
    }
})->group('scenario:CS-16');

it('says the days left and carries the confirm button', function () {
    $child = trChild(now()->subDays(3), 'mum@example.com');

    $html = (new ChildSignupConfirmation($child, 'https://example.test/confirm', 'https://example.test/not-mine', isReminder: true, daysLeft: 7))->render();
    expect($html)->toContain('7 free days left')->toContain('https://example.test/confirm')->toContain('Confirm and set up my account');

    $last = (new ChildSignupConfirmation($child, 'https://example.test/confirm', 'https://example.test/not-mine', isReminder: true, daysLeft: 1))->render();
    expect($last)->toContain('pauses tomorrow');
})->group('scenario:CS-16');

it('stops once the grown-up confirms or says "This isn\'t my child"', function () {
    Mail::fake();
    trChild(null, 'confirmed@example.com'); // confirmed: no longer pending
    $gone = trChild(now()->subDays(3)->subHours(2), 'gone@example.com');
    $gone->delete(); // "This isn't my child" deletes the account (CS-10)

    $this->artisan('children:remind-unconfirmed')->assertSuccessful();

    Mail::assertNothingSent();
})->group('scenario:CS-16');

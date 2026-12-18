<?php

use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Notifications\WeeklyParentDigestNotification;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Notification;

uses(RefreshDatabase::class);

beforeEach(fn () => Carbon::setTestNow(Carbon::parse('2026-12-13 18:00:00'))); // a Sunday evening
afterEach(fn () => Carbon::setTestNow());

function wpdGuardian(array $attributes = []): User
{
    return User::factory()->create(['role' => 'guardian', 'email_verified_at' => now(), ...$attributes]);
}

function wpdChild(User $guardian, string $name): User
{
    return User::factory()->create([
        'role' => 'student',
        'name' => $name,
        'parent_id' => $guardian->id,
        'onboarding_completed_at' => now()->subWeeks(2),
        'welcomed_at' => now()->subWeeks(2),
    ]);
}

it('sends each guardian one digest with a section built from each child\'s own progress', function () {
    Notification::fake();
    $guardian = wpdGuardian();
    $maya = wpdChild($guardian, 'Maya Lee');
    $jon = wpdChild($guardian, 'Jon Lee');

    $fractions = SyllabusModule::factory()->create(['subject' => 'Math', 'topic' => 'Fractions', 'pacing_week' => 1]);
    StudentProgress::create(['student_id' => $maya->id, 'module_id' => $fractions->id, 'status' => 'mastered']);

    $this->artisan('guardians:weekly-digest')->assertSuccessful();

    Notification::assertSentToTimes($guardian, WeeklyParentDigestNotification::class, 1);
    Notification::assertSentTo($guardian, WeeklyParentDigestNotification::class, function (WeeklyParentDigestNotification $digest) use ($guardian): bool {
        $mail = $digest->toMail($guardian);
        $text = implode("\n", $mail->introLines);

        expect($mail->subject)->toBe("Maya and Jon's week on SmoothSeas")
            ->and($text)->toContain('## Maya')->toContain('## Jon')
            // Customised per child: Maya's mastery and practice, not Jon's.
            ->and($text)->toMatch('/## Maya.*\*\*Mastered so far:\*\* 1 of \d+ topics\..*## Jon/s')
            ->and($text)->toMatch('/## Jon.*\*\*Mastered so far:\*\* 0 of \d+ topics\./s')
            // Each child gets their own next step: Maya has mastered Fractions, Jon has not.
            ->and($text)->toMatch('/## Jon.*\*\*Up next:\*\* Fractions\./s')
            ->and($text)->not->toMatch('/## Maya.*\*\*Up next:\*\* Fractions\..*## Jon/s');

        return true;
    });
});

it('sends at most one digest per guardian per week', function () {
    Notification::fake();
    $guardian = wpdGuardian();
    wpdChild($guardian, 'Maya Lee');

    $this->artisan('guardians:weekly-digest')->assertSuccessful();
    $this->artisan('guardians:weekly-digest')->assertSuccessful();

    Notification::assertSentToTimes($guardian, WeeklyParentDigestNotification::class, 1);
});

it('skips guardians with no children and test accounts', function () {
    Notification::fake();
    $noKids = wpdGuardian();
    $qa = wpdGuardian(['is_test' => true]);
    wpdChild($qa, 'Test Child');

    $this->artisan('guardians:weekly-digest')->assertSuccessful();

    Notification::assertNothingSent();
});

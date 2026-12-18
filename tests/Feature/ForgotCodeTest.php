<?php

// tests/Feature/ForgotCodeTest.php — CS-17: a child who forgets their code asks their grown-up.

use App\Mail\ChildForgotCode;
use App\Models\User;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Support\Facades\Mail;

beforeEach(fn () => Mail::fake());

it('offers "Forgot my code" on the sign-in screen', function () {
    $this->get(route('student.login'))->assertOk()
        ->assertSeeText('Forgot my code')
        ->assertSee(route('student.forgot'), false);

    $this->get(route('student.forgot'))->assertOk()->assertSeeText('Your login');
})->group('scenario:CS-17');

it('emails a pending child\'s grown-up a link to confirm and reset the code, never showing the address', function () {
    $child = app(ChildSignup::class)->create(['name' => 'Zara', 'standard' => 4, 'pin' => '2468', 'guardian_email' => 'mum@example.com']);
    Mail::fake();

    $this->post(route('student.forgot.store'), ['login' => ChildSignup::usernameOf($child)])
        ->assertRedirect(route('student.forgot'));
    $this->get(route('student.forgot'))->assertSeeText("We've asked your grown-up", false)->assertDontSee('mum@example.com');

    Mail::assertSent(ChildForgotCode::class, fn ($mail) => $mail->hasTo('mum@example.com')
        && str_contains($mail->actionUrl, '/family/confirm/') && str_contains($mail->actionUrl, 'signature='));
})->group('scenario:CS-17');

it('emails a confirmed child\'s parent a link to their children page', function () {
    $parent = User::factory()->create(['role' => 'guardian', 'email' => 'dad@example.com', 'email_verified_at' => now()]);
    User::factory()->create(['role' => 'student', 'email' => 'kemar12@smoothseas.org', 'parent_id' => $parent->id]);

    $this->post(route('student.forgot.store'), ['login' => 'Kemar12'])->assertRedirect(route('student.forgot'));

    Mail::assertSent(ChildForgotCode::class, fn ($mail) => $mail->hasTo('dad@example.com') && $mail->actionUrl === route('guardian.children'));
})->group('scenario:CS-17');

it('says the same thing for an unknown login, and keeps to the CS-12 email limit', function () {
    $this->post(route('student.forgot.store'), ['login' => 'nobody99'])->assertRedirect(route('student.forgot'));
    Mail::assertNothingSent();
    $this->get(route('student.forgot'))->assertSeeText("We've asked your grown-up", false);

    $child = app(ChildSignup::class)->create(['name' => 'Zara', 'standard' => 4, 'pin' => '2468', 'guardian_email' => 'mum@example.com']);
    Mail::fake();
    foreach (range(1, ChildSignup::EMAILS_PER_ADDRESS + 2) as $i) {
        $this->post(route('student.forgot.store'), ['login' => ChildSignup::usernameOf($child)]);
    }
    Mail::assertSent(ChildForgotCode::class, ChildSignup::EMAILS_PER_ADDRESS);
})->group('scenario:CS-17');

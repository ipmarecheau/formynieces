<?php

use App\Livewire\VerifyAccount;
use App\Models\User;
use App\Notifications\VerifyEmailWithCode;
use App\Services\Verification\StubPhoneVerifier;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\RateLimiter;
use Livewire\Livewire;

use function Pest\Laravel\post;

uses(RefreshDatabase::class);

it('allows registration without a phone number (now optional, deferred to the wizard)', function () {
    post(route('register'), [
        'name' => 'No Phone',
        'email' => 'nophone@example.com',
        'password' => 'password123!',
        'password_confirmation' => 'password123!',
        'age_attestation' => '1',
        'terms' => '1',
    ])->assertSessionHasNoErrors()
        ->assertRedirect(route('parent.onboard', ['step' => 'name']));
})->group('scenario:GO-12');

it('rejects a non international phone number', function () {
    post(route('register'), [
        'name' => 'Bad Phone',
        'email' => 'badphone@example.com',
        'phone' => '8685551234', // no +country code
        'password' => 'password123!',
        'password_confirmation' => 'password123!',
        'age_attestation' => '1',
        'terms' => '1',
    ])->assertSessionHasErrors('phone');
})->group('scenario:GO-12');

it('rejects registration when the configured Turnstile token fails', function () {
    config()->set('services.turnstile.secret_key', 'test-secret');
    Http::fake([
        'challenges.cloudflare.com/*' => Http::response(['success' => false], 200),
    ]);

    post(route('register'), [
        'name' => 'Bot',
        'email' => 'bot@example.com',
        'phone' => '+18685551234',
        'password' => 'password123!',
        'password_confirmation' => 'password123!',
        'age_attestation' => '1',
        'terms' => '1',
        'cf-turnstile-response' => 'bad-token',
    ])->assertSessionHasErrors('cf-turnstile-response');
})->group('scenario:GO-12');

it('starts phone verification WhatsApp-first on registration', function () {
    config()->set('services.phone_verification.enabled', true);

    post(route('register'), [
        'name' => 'Reg',
        'email' => 'reg@example.com',
        'phone' => '+18685551234',
        'password' => 'password123!',
        'password_confirmation' => 'password123!',
        'age_attestation' => '1',
        'terms' => '1',
    ])->assertRedirect(route('verification.notice'));

    expect(app(StubPhoneVerifier::class)->lastChannel('+18685551234'))->toBe('whatsapp');
})->group('scenario:GO-13');

it('verifies the email with the 6-digit code as well as the link', function () {
    $user = User::factory()->create(['role' => 'guardian', 'email_verified_at' => null, 'phone' => null]);
    $code = $user->generateEmailVerificationCode();

    Livewire::actingAs($user)
        ->test(VerifyAccount::class)
        ->set('emailCode', $code)
        ->call('submitEmailCode');

    expect($user->fresh()->hasVerifiedEmail())->toBeTrue();
})->group('scenario:GO-14');

it('rejects a wrong email code', function () {
    $user = User::factory()->create(['role' => 'guardian', 'email_verified_at' => null, 'phone' => null]);
    $user->generateEmailVerificationCode();

    Livewire::actingAs($user)
        ->test(VerifyAccount::class)
        ->set('emailCode', '000000')
        ->call('submitEmailCode')
        ->assertHasErrors('emailCode');

    expect($user->fresh()->hasVerifiedEmail())->toBeFalse();
})->group('scenario:GO-14');

it('verifies the phone with the WhatsApp code and offers an SMS fallback', function () {
    config()->set('services.phone_verification.enabled', true);

    $user = User::factory()->create([
        'role' => 'guardian',
        'email_verified_at' => now(),
        'phone' => '+18685551234',
    ]);

    $page = Livewire::actingAs($user)->test(VerifyAccount::class);

    // Fallback: request the code by SMS instead.
    $page->call('resendPhone', 'sms');
    expect(app(StubPhoneVerifier::class)->lastChannel('+18685551234'))->toBe('sms');

    // Enter the (stub) code.
    $page->set('phoneCode', StubPhoneVerifier::DEV_CODE)->call('submitPhoneCode');

    expect($user->fresh()->hasVerifiedPhone())->toBeTrue();
})->group('scenario:GO-13');

it('sends the fully-verified guardian into onboarding', function () {
    config()->set('services.phone_verification.enabled', true);

    $user = User::factory()->create([
        'role' => 'guardian',
        'email_verified_at' => now(),
        'phone' => '+18685551234',
    ]);

    Livewire::actingAs($user)
        ->test(VerifyAccount::class)
        ->set('phoneCode', StubPhoneVerifier::DEV_CODE)
        ->call('submitPhoneCode')
        ->assertRedirect(route('parent.onboard'));
})->group('scenario:GO-13');

it('auto-sends a fresh email code when an unverified guardian lands on the verify screen', function () {
    Notification::fake();
    RateLimiter::clear('verify-email-autosend:');

    $user = User::factory()->unverified()->create([
        'role' => 'guardian',
        'phone' => null,
        'email_verification_code' => null,
        'email_verification_code_expires_at' => null,
    ]);

    Livewire::actingAs($user)->test(VerifyAccount::class);

    Notification::assertSentTo(
        $user,
        VerifyEmailWithCode::class,
    );
});

it('does not auto-send when the guardian already holds a valid unexpired code', function () {
    $user = User::factory()->unverified()->create([
        'role' => 'guardian',
        'phone' => null,
    ]);
    $user->generateEmailVerificationCode(); // a fresh, valid code (e.g. just registered)

    Notification::fake();

    Livewire::actingAs($user)->test(VerifyAccount::class);

    Notification::assertNothingSent();
});

it('never gates onboarding on phone verification, even if the env var is set', function () {
    // The config is hardcoded off — the PHONE_VERIFICATION_ENABLED env is ignored.
    putenv('PHONE_VERIFICATION_ENABLED=true');
    $_ENV['PHONE_VERIFICATION_ENABLED'] = 'true';

    expect(config('services.phone_verification.enabled'))->toBeFalse();

    $guardian = User::factory()->create([
        'role' => 'guardian',
        'email_verified_at' => now(),
        'phone' => '+18685551234',
        'phone_verified_at' => null,
    ]);

    // A guardian whose phone is unverified is fully verified and not held back.
    expect($guardian->needsPhoneVerification())->toBeFalse();
    expect($guardian->isFullyVerified())->toBeTrue();

    // Logging in takes her straight to child setup, not the verification screen.
    $this->actingAs($guardian)
        ->get(route('child.setup'))
        ->assertOk();

    putenv('PHONE_VERIFICATION_ENABLED');
    unset($_ENV['PHONE_VERIFICATION_ENABLED']);
})->group('scenario:GO-15');

it('at the free launch captures the phone but does not verify it', function () {
    // Feature off (default): registration must not start phone verification…
    post(route('register'), [
        'name' => 'Free Launch',
        'email' => 'free@example.com',
        'phone' => '+18685551234',
        'password' => 'password123!',
        'password_confirmation' => 'password123!',
        'age_attestation' => '1',
        'terms' => '1',
    ])->assertRedirect(route('parent.onboard', ['step' => 'name']));

    expect(app(StubPhoneVerifier::class)->lastChannel('+18685551234'))->toBeNull();

    // …and email verification alone opens onboarding, phone unverified.
    $user = User::where('email', 'free@example.com')->first();
    $code = $user->generateEmailVerificationCode();

    Livewire::actingAs($user)
        ->test(VerifyAccount::class)
        ->set('emailCode', $code)
        ->call('submitEmailCode')
        ->assertRedirect(route('parent.onboard'));

    expect($user->fresh()->hasVerifiedPhone())->toBeFalse();
})->group('scenario:GO-15');

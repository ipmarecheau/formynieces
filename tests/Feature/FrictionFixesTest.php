<?php

use App\Livewire\ChildLoginCard;
use App\Mail\ChildAccountCreated;
use App\Models\AppPairCode;
use App\Models\User;
use App\Services\Auth\AppPairing;
use App\Support\NativeApp;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/** FR-01..14 — sign-up, return and notification friction fixes. */
const FR_KIDS_UA = 'Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148 SmoothSeasKids';
const FR_PARENT_UA = 'Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 Mobile/15E148 SmoothSeasParent';

function frFamily(): array
{
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    $child = User::factory()->create([
        'role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Ava Ali', 'email' => 'aali@smoothseas.org',
        'password' => bcrypt('CoralTide48'), 'onboarding_completed_at' => now(), 'welcomed_at' => now(),
    ]);

    return [$guardian, $child];
}

afterEach(fn () => Carbon::setTestNow());

/* ───── FR-01 scheduler on production, never on staging ───── */

it('runs the scheduler in the production image and schedules nothing on staging', function () {
    expect(file_get_contents(base_path('docker/supervisord.conf')))->toContain('[program:scheduler]')->toContain('artisan schedule:work');
    expect(file_get_contents(base_path('routes/console.php')))->toContain("app()->environment('staging')");
})->group('scenario:FR-01');

/* ───── FR-03 taps open the screen ───── */

it('opens a push notification\'s link when it is tapped in the apps', function () {
    [, $child] = frFamily();

    $this->actingAs($child)->get(route('student.voyage'), ['User-Agent' => FR_KIDS_UA])->assertOk()
        ->assertSee("addListener('pushNotificationActionPerformed'", false);
})->group('scenario:FR-03');

/* ───── FR-04 / FR-09 bare username, remembered ───── */

it('signs a child in with just their username and keeps them signed in on the web', function () {
    frFamily();

    $response = $this->post(route('login'), ['email' => 'AAli', 'password' => 'CoralTide48']);

    $response->assertRedirect();
    $this->assertAuthenticated();
    expect(collect($response->headers->getCookies())->contains(fn ($c) => str_starts_with($c->getName(), 'remember_web_')))->toBeTrue();
})->group('scenario:FR-04', 'scenario:FR-09');

it('does not remember a parent who leaves the box unticked on the web', function () {
    [$guardian] = frFamily();
    $guardian->update(['password' => bcrypt('Parent-pass-1')]);

    $response = $this->post(route('login'), ['email' => $guardian->email, 'password' => 'Parent-pass-1']);

    $this->assertAuthenticatedAs($guardian);
    expect(collect($response->headers->getCookies())->contains(fn ($c) => str_starts_with($c->getName(), 'remember_web_')))->toBeFalse();
})->group('scenario:FR-09');

/* ───── FR-05 pairing codes ───── */

it('gives the parent a 6-digit Kids app code that signs the child in once, and remembers them', function () {
    [$guardian, $child] = frFamily();

    $card = Livewire::actingAs($guardian)->test(ChildLoginCard::class, ['childId' => $child->id])
        ->call('makePairCode')->assertSee('Works once, until');
    $code = $card->get('pairCode');
    expect($code)->toMatch('/^\d{6}$/');

    auth()->logout();
    $response = $this->post(route('student.pair.store'), ['code' => $code], ['User-Agent' => FR_KIDS_UA]);
    $response->assertRedirect();
    $this->assertAuthenticatedAs($child);
    expect(collect($response->headers->getCookies())->contains(fn ($c) => str_starts_with($c->getName(), 'remember_web_')))->toBeTrue();

    auth()->logout();
    $this->post(route('student.pair.store'), ['code' => $code])->assertRedirect(route('student.login'))->assertSessionHasErrors('code', null, 'pair');
    $this->assertGuest();
})->group('scenario:FR-05');

it('rejects an expired code, and a new code replaces the old one', function () {
    [$guardian, $child] = frFamily();
    $pairing = app(AppPairing::class);

    $old = $pairing->issue($child, $guardian)->code;
    $new = $pairing->issue($child, $guardian)->code;
    expect($pairing->redeem($old))->toBeNull()->and(AppPairCode::count())->toBe(1);

    Carbon::setTestNow(now()->addMinutes(AppPairing::MINUTES + 1));
    expect($pairing->redeem($new))->toBeNull();
})->group('scenario:FR-05');

it('only lets a parent make codes for their own child', function () {
    [, $child] = frFamily();
    $stranger = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);

    Livewire::actingAs($stranger)->test(ChildLoginCard::class, ['childId' => $child->id]);
})->throws(ModelNotFoundException::class)->group('scenario:FR-05');

it('hands the code straight to the Kids app on the same phone, and fills it in on arrival', function () {
    [$guardian, $child] = frFamily();

    Livewire::withCookies([NativeApp::DETECTED_COOKIE => NativeApp::PARENT])->actingAs($guardian)
        ->test(ChildLoginCard::class, ['childId' => $child->id])->call('makePairCode')
        ->assertSee('smoothseaskids://pair?code=', false)->assertSee('Open the Kids app on this phone');

    auth()->logout();
    $this->get(route('student.pair', ['code' => '123456']), ['User-Agent' => FR_KIDS_UA])->assertOk()
        ->assertSee('value="123456"', false)->assertSee("getElementById('pair-form').submit()", false);

    $this->get(route('student.login'))->assertOk()->assertSee('or use a code')->assertSee('e.g. aali');
})->group('scenario:FR-05');

it('keeps the Parent app off the code sign-in', function () {
    $this->get(route('student.pair'), ['User-Agent' => FR_PARENT_UA])->assertRedirect();
})->group('scenario:FR-05');

/* ───── FR-06 where to get the Kids app ───── */

it('shows where to get the Kids app on the login card and after adding a child', function () {
    config(['apps.kids.app_store' => 'https://apps.apple.com/app/smoothseas-kids/id1', 'apps.kids.apk' => 'https://example.test/kids.apk']);
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);

    $this->actingAs($guardian)->post(route('child.store'), ['name' => 'Ben Ali', 'target_sea_year' => now()->year + 1])->assertRedirect(route('child.setup'));
    $this->actingAs($guardian)->get(route('child.setup'))->assertOk()
        ->assertSee('Easier: a Kids app code')->assertSee('https://apps.apple.com/app/smoothseas-kids/id1', false);

    $child = $guardian->students()->first();
    Livewire::actingAs($guardian)->test(ChildLoginCard::class, ['childId' => $child->id])
        ->assertSee("Don't have the app yet?", false)->assertSee('https://example.test/kids.apk', false);

    $mail = (new ChildAccountCreated($child, $child->email, route('guardian.children')))->render();
    expect($mail)->toContain('Get the SmoothSeas Kids app')->toContain('https://apps.apple.com/app/smoothseas-kids/id1');
})->group('scenario:FR-06');

/* ───── FR-08 / FR-12 sign-up ───── */

it('takes a new parent straight to adding a child, with one password field, and verifies after', function () {
    $this->get(route('register'))->assertOk()->assertDontSee('password_confirmation', false)->assertSee('id="pw-show"', false);

    $this->post(route('register'), [
        'email' => 'newparent@example.com', 'password' => 'Sturdy-pass-2026', 'age_attestation' => '1', 'terms' => '1',
    ])->assertRedirect(route('parent.onboard', ['step' => 'name']));

    // PW-02: the parent wizard opens before the email is verified, as the child setup does.
    $this->get(route('parent.onboard'))->assertOk();
    $this->get(route('child.setup'))->assertOk();
    $this->post(route('child.store'), ['name' => 'Cal Ali', 'target_sea_year' => now()->year + 1])->assertRedirect(route('child.setup'));
    $this->get(route('child.setup'))->assertOk()->assertSee('Confirm my email');

    $this->get(route('child.setup'))->assertRedirect(route('verification.notice'));
    $this->get(route('dashboard'))->assertRedirect(route('verification.notice'));
})->group('scenario:FR-08', 'scenario:FR-12');

/* ───── FR-14 shared app check ───── */

it('recognises the Kids and Parent app tags when hiding social sign-in', function () {
    config(['services.google.client_id' => 'x', 'services.google.client_secret' => 'y']);

    expect(file_get_contents(resource_path('views/auth/partials/social-buttons.blade.php')))
        ->toContain('SmoothSeas(Kids|Parent|App|DevApp)');
})->group('scenario:FR-14');

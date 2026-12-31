<?php

use App\Models\GuardianProfile;
use App\Models\User;
use App\Services\Push\PushMessage;
use App\Services\Push\Transports\ApnsTransport;
use App\Support\NativeApp;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

const KIDS_UA = 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 SmoothSeasKids';
const PARENT_UA = 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 SmoothSeasParent';
const OLD_APP_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 SmoothSeasApp';

function nativeGuardian(): User
{
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    // PW-02: a settled parent (wizard done), so Home renders rather than sending them to the wizard.
    GuardianProfile::factory()->onboarded()->create(['user_id' => $guardian->id]);

    return $guardian;
}

function nativeChild(?User $guardian = null): User
{
    return User::factory()->create([
        'role' => 'student',
        'parent_id' => ($guardian ?? nativeGuardian())->id,
        'email_verified_at' => now(),
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(),
    ]);
}

function nativeRequest(string $agent, string $path = '/voyage', array $cookies = []): NativeApp
{
    $request = Request::create($path, 'GET', [], $cookies);
    $request->headers->set('User-Agent', $agent);

    return NativeApp::for($request);
}

it('tells the Kids app, the Parent app and a browser apart', function () {
    expect(nativeRequest(KIDS_UA)->kind())->toBe(NativeApp::KIDS)
        ->and(nativeRequest(PARENT_UA)->kind())->toBe(NativeApp::PARENT)
        ->and(nativeRequest('Mozilla/5.0 Safari/605.1.15')->isApp())->toBeFalse()
        ->and(nativeRequest('Mozilla/5.0 Safari/605.1.15')->kind())->toBeNull();
})->group('scenario:NA-01');

it('places an older build by the screen it started on, then by a remembered cookie', function () {
    expect(nativeRequest(OLD_APP_UA, '/go')->kind())->toBe(NativeApp::KIDS)
        ->and(nativeRequest(OLD_APP_UA, '/login')->kind())->toBe(NativeApp::PARENT)
        ->and(nativeRequest(OLD_APP_UA, '/voyage', [NativeApp::COOKIE => 'kids'])->kind())->toBe(NativeApp::KIDS)
        ->and(nativeRequest(OLD_APP_UA, '/voyage')->kind())->toBeNull();

    $this->get('/go', ['User-Agent' => OLD_APP_UA])->assertCookie(NativeApp::COOKIE, 'kids');
})->group('scenario:NA-01');

it('logs a child out of the Kids app to the child sign-in, and a parent to the parent sign-in', function () {
    $this->actingAs(nativeChild())
        ->post(route('logout'), [], ['User-Agent' => KIDS_UA])->assertRedirect(route('student.login'));

    $this->actingAs(nativeGuardian())
        ->post(route('logout'), [], ['User-Agent' => PARENT_UA])->assertRedirect(route('login'));
})->group('scenario:NA-02');

it('still logs a browser out to the homepage', function () {
    $this->actingAs(nativeGuardian())->post(route('logout'))->assertRedirect('/');
})->group('scenario:NA-02');

it('sends website pages inside an app to the app sign-in, or home when signed in', function () {
    $this->get('/', ['User-Agent' => KIDS_UA])->assertRedirect(route('student.login'));
    $this->get('/faq', ['User-Agent' => PARENT_UA])->assertRedirect(route('login'));
    $this->get('/blog', ['User-Agent' => PARENT_UA])->assertRedirect(route('login'));

    $this->actingAs(nativeChild())->get('/', ['User-Agent' => KIDS_UA])->assertRedirect(route('student.voyage'));
})->group('scenario:NA-03');

it('keeps privacy and terms reachable in the apps', function () {
    $this->get('/privacy', ['User-Agent' => KIDS_UA])->assertOk();
    $this->get('/terms', ['User-Agent' => PARENT_UA])->assertOk();
})->group('scenario:NA-03');

it('sends each app away from the other app\'s sign-in', function () {
    $this->get('/login', ['User-Agent' => KIDS_UA])->assertRedirect(route('student.login'));
    $this->get('/register', ['User-Agent' => KIDS_UA])->assertRedirect(route('student.login'));
    $this->get('/go', ['User-Agent' => PARENT_UA])->assertRedirect(route('login'));
})->group('scenario:NA-03');

it('hides the other app\'s sign-in links inside the apps but not in a browser', function () {
    $this->get('/go', ['User-Agent' => KIDS_UA])->assertOk()->assertDontSee('Are you a parent?');
    $this->get('/login', ['User-Agent' => PARENT_UA])->assertOk()->assertDontSee('Are you a student?');
    $this->get('/go')->assertOk()->assertSee('Are you a parent?');
})->group('scenario:NA-03');

it('sends a child who reaches a parent page to the Voyage, in any browser', function () {
    $child = nativeChild();

    $this->actingAs($child)->get('/guardian/dashboard')->assertRedirect(route('student.voyage'));
    $this->actingAs($child)->get('/family')->assertRedirect(route('student.voyage'));
    $this->actingAs($child)->get('/verify-email')->assertRedirect(route('student.voyage'));
})->group('scenario:NA-03');

it('offers no "log in on this device" handoff inside the Parent app', function () {
    $guardian = nativeGuardian();
    $child = nativeChild($guardian);

    $this->actingAs($guardian)
        ->get(route('student.handoff', $child), ['User-Agent' => PARENT_UA])->assertRedirect(route('dashboard'));
})->group('scenario:NA-03');

it('opens the Kids app straight to the Voyage for a signed-in child', function () {
    $this->actingAs(nativeChild())->get('/go', ['User-Agent' => KIDS_UA])->assertRedirect(route('student.voyage'));
})->group('scenario:NA-04');

it('remembers every sign-in made inside an app', function () {
    $child = nativeChild();

    $response = $this->post(route('login'), ['email' => $child->email, 'password' => 'password'], ['User-Agent' => KIDS_UA]);

    $this->assertAuthenticatedAs($child);
    expect(collect($response->headers->getCookies())->contains(
        fn ($cookie) => str_starts_with($cookie->getName(), 'remember_web_')
    ))->toBeTrue();
})->group('scenario:NA-05');

it('does not remember a browser sign-in unless asked', function () {
    $guardian = nativeGuardian();

    $response = $this->post(route('login'), ['email' => $guardian->email, 'password' => 'password']);

    expect(collect($response->headers->getCookies())->contains(
        fn ($cookie) => str_starts_with($cookie->getName(), 'remember_web_')
    ))->toBeFalse();
})->group('scenario:NA-05');

it('signs out someone in the wrong app and says which app to use', function () {
    $this->actingAs(nativeGuardian())
        ->get(route('dashboard'), ['User-Agent' => KIDS_UA])
        ->assertRedirect(route('student.login'))
        ->assertSessionHas('status', fn ($status) => str_contains($status, 'Parent app'));

    $this->assertGuest();
})->group('scenario:NA-05');

it('tells the waking app whether the session is alive and which version is live', function () {
    $this->getJson(route('app.ping'))->assertOk()->assertJson(['signed_in' => false])->assertJsonStructure(['version']);
    $this->actingAs(nativeChild())->getJson(route('app.ping'))->assertJson(['signed_in' => true]);
})->group('scenario:NA-06');

it('adds the wake-up handling to every app page, and never to a browser page', function () {
    $this->get('/go', ['User-Agent' => KIDS_UA])->assertOk()
        ->assertSee('id="ss-native"', false)
        ->assertSee('visibilitychange', false)
        ->assertSee('e.status === 419', false);

    $this->actingAs(nativeGuardian())->get(route('guardian.dashboard'), ['User-Agent' => PARENT_UA])->assertOk()
        ->assertSee('id="ss-native"', false);

    $this->get('/go')->assertOk()->assertDontSee('id="ss-native"', false);
})->group('scenario:NA-06');

it('adds the offline screen with Retry to app pages', function () {
    $this->get('/login', ['User-Agent' => PARENT_UA])
        ->assertSee("You're offline", false)->assertSee('data-ss-retry', false);
})->group('scenario:NA-07');

it('adds a Back button and Android back handling to app pages', function () {
    $this->get('/go', ['User-Agent' => KIDS_UA])
        ->assertSee('id="ss-back"', false)->assertSee("addListener('backButton'", false);
})->group('scenario:NA-08');

it('registers the push token from the app once notifications are allowed', function () {
    $this->actingAs(nativeGuardian())->get(route('guardian.dashboard'), ['User-Agent' => PARENT_UA])
        ->assertSee('data-push="'.route('push.token').'"', false)
        ->assertSee('Push.register()', false);
})->group('scenario:NA-09');

it('explains notifications before the phone asks', function () {
    $this->actingAs(nativeGuardian())->get(route('guardian.dashboard'), ['User-Agent' => PARENT_UA])
        ->assertSee('Can we tell you about classes, homework', false)
        ->assertSee('data-ss-allow', false);
})->group('scenario:NA-10');

it('clears on-device reminders an older build scheduled, now that local reminders are retired', function () {
    $this->actingAs(nativeGuardian())->get(route('guardian.dashboard'), ['User-Agent' => PARENT_UA])
        ->assertSee('Local.getPending()', false)
        ->assertSee('Local.cancel(', false)
        ->assertDontSee('Local.requestPermissions()', false);
});

it('recognises a build that shipped with no tag once the page has detected the app', function () {
    $this->withUnencryptedCookie(NativeApp::DETECTED_COOKIE, 'kids')
        ->get('/', ['User-Agent' => 'Mozilla/5.0 (iPad) AppleWebKit/605.1.15'])
        ->assertRedirect(route('student.login'));
})->group('scenario:NA-01');

it('gives every browser page the tiny app detector', function () {
    $this->get('/go')->assertSee('ss_native_tried', false)->assertDontSee('id="ss-native"', false);
})->group('scenario:NA-01');

it('sends a child\'s push to the Kids app bundle and a parent\'s to the Parent app bundle', function () {
    $key = openssl_pkey_new(['private_key_type' => OPENSSL_KEYTYPE_EC, 'curve_name' => 'prime256v1']);
    openssl_pkey_export($key, $pem);
    config(['services.apns' => array_merge(config('services.apns'), ['key_id' => 'K', 'team_id' => 'T', 'private_key' => $pem])]);
    Http::fake(['*' => Http::response('', 200)]);

    $guardian = nativeGuardian();
    $child = nativeChild($guardian);
    $transport = app(ApnsTransport::class);

    $transport->send('child-token', PushMessage::standard($child->id, 'test', 'Hi', 'There'));
    $transport->send('parent-token', PushMessage::standard($guardian->id, 'test', 'Hi', 'There'));

    Http::assertSent(fn ($r) => str_ends_with($r->url(), 'child-token') && $r->header('apns-topic')[0] === 'org.smoothseas.child');
    Http::assertSent(fn ($r) => str_ends_with($r->url(), 'parent-token') && $r->header('apns-topic')[0] === 'org.smoothseas.app');
})->group('scenario:NA-09');

it('only registers push on platforms the server can send to', function () {
    config(['services.apns.key_id' => null, 'services.fcm.project_id' => null]);

    $this->actingAs(nativeGuardian())->get(route('guardian.dashboard'), ['User-Agent' => PARENT_UA])
        ->assertSee('data-push-platforms=""', false);
})->group('scenario:NA-09');

it('hides the Parents/Students switch and the logo link home from the first paint inside an app', function () {
    // A build the server cannot recognise yet still hides them on the device itself.
    $this->get('/go')->assertOk()
        ->assertSee('class="auth-switch ss-web-only"', false)
        ->assertSee('.ss-in-app .ss-web-only { display: none !important; }', false)
        ->assertSee("classList.add('ss-in-app')", false);

    // A recognised app gets neither the switch nor a link to the website.
    $this->get('/go', ['User-Agent' => KIDS_UA])->assertOk()
        ->assertDontSee('aria-label="Parent or student"', false)
        ->assertDontSee('class="auth-brand" href=', false);
})->group('scenario:NA-03');

<?php

use App\Livewire\ChildLoginCard;
use App\Livewire\VerifyAccount;
use App\Mail\ChildAccountCreated;
use App\Mail\ChildSignupConfirmation;
use App\Models\OnboardingCall;
use App\Models\User;
use App\Services\Auth\SocialProviders;
use App\Services\Onboarding\ChildSignup;
use App\Services\Onboarding\SeaYears;
use App\Support\AppLinks;
use Carbon\CarbonImmutable;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\URL;
use Livewire\Livewire;

/*
 * Audit round 2 — new-visitor funnel simulation (2026-12-14) fixes.
 */

const IPHONE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';

const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';

function funnelNoSocial(): void
{
    foreach (['google', 'microsoft', 'facebook'] as $key) {
        config()->set("services.{$key}.client_id", null);
        config()->set("services.{$key}.client_secret", null);
    }
}

function funnelGuardian(array $attributes = []): User
{
    return User::factory()->create(['role' => 'guardian', 'email_verified_at' => now(), ...$attributes]);
}

// #1 — the landing page only promises sign-in providers that are switched on.
it('promises only email sign-up when no social provider is configured', function () {
    funnelNoSocial();

    expect(SocialProviders::signUpChoices())->toBe('email');

    $this->get('/')->assertOk()
        ->assertSee('Just an email and password')
        ->assertSee('Sign up with your email address and a password.')
        ->assertDontSee('Google, Facebook')
        ->assertDontSee('Microsoft or your email');

    $this->get(route('register'))->assertOk()
        ->assertSee('Create your parent account with your email address.')
        ->assertDontSee('The quickest way in is an account you already have')
        ->assertDontSee('id="email-toggle"', false)
        ->assertDontSee('class="email-form" hidden', false);
})->group('audit-r2-funnel');

it('names exactly the configured providers when some are on', function () {
    funnelNoSocial();
    config()->set('services.google.client_id', 'id');
    config()->set('services.google.client_secret', 'secret');
    config()->set('services.facebook.client_id', 'id');
    config()->set('services.facebook.client_secret', 'secret');

    expect(SocialProviders::signUpChoices())->toBe('Google, Facebook or email');

    $this->get('/')->assertOk()
        ->assertSee('Google, Facebook or email')
        ->assertSee('Sign up with Google, Facebook or your email.')
        ->assertDontSee('Microsoft');
})->group('audit-r2-funnel');

// #16 — no dead "Continue with Apple" (coming-soon providers are not shown).
it('shows no greyed-out coming-soon provider on sign-up', function () {
    config()->set('services.google.client_id', 'id');
    config()->set('services.google.client_secret', 'secret');

    $this->get(route('register'))->assertOk()
        ->assertSee('Continue with Google')
        ->assertDontSee('Continue with Apple')
        ->assertDontSee('Coming soon!');
})->group('audit-r2-funnel');

// #2 — the desktop hero places text, showcase and the study-loop strip explicitly.
it('keeps the study-loop strip out of the hero text column on desktop', function () {
    $this->get('/')->assertOk()
        ->assertSee('.showcase { margin-top: 0; grid-column: 2; grid-row: 1;', false)
        ->assertSee('.loop { grid-column: 1 / -1; grid-row: 2;', false);
})->group('audit-r2-funnel');

// #3 — iPhone families: TestFlight beta, else the web app; their own platform first.
it('routes iPhone to the App Store, then TestFlight, then the web app — never a dead link', function () {
    config()->set('apps.kids.app_store', null);
    config()->set('apps.kids.testflight', null);
    config()->set('apps.kids.play_store', null);
    config()->set('apps.kids.apk', 'https://apps.example.test/kids.apk');

    $links = new AppLinks(IPHONE_UA);
    expect($links->ios('kids'))->toMatchArray(['kind' => 'web', 'url' => route('student.login')])
        ->and($links->ios('parent')['url'])->toBe(route('login'))
        ->and(array_column($links->for('kids'), 'platform'))->toBe(['ios', 'android'])
        ->and(array_column((new AppLinks(ANDROID_UA))->for('kids'), 'platform'))->toBe(['android', 'ios']);

    config()->set('apps.kids.testflight', 'https://testflight.apple.com/join/KIDS');
    expect($links->ios('kids'))->toMatchArray(['kind' => 'beta', 'url' => 'https://testflight.apple.com/join/KIDS']);

    config()->set('apps.kids.app_store', 'https://apps.apple.com/app/kids');
    expect($links->ios('kids'))->toMatchArray(['kind' => 'store', 'url' => 'https://apps.apple.com/app/kids']);
})->group('audit-r2-funnel');

it('leads the landing badges with iPhone for an iPhone visitor and offers the web app', function () {
    config()->set('apps.parent.app_store', null);
    config()->set('apps.parent.testflight', null);

    $html = $this->withHeader('User-Agent', IPHONE_UA)->get('/')->assertOk()->getContent();
    $hero = substr($html, strpos($html, 'data-hero-cta'), 4000);
    expect(strpos($hero, 'Use web app'))->toBeLessThan(strpos($hero, 'Download for'));

    $html = $this->withHeader('User-Agent', ANDROID_UA)->get('/')->assertOk()->getContent();
    $hero = substr($html, strpos($html, 'data-hero-cta'), 4000);
    expect(strpos($hero, 'Download for'))->toBeLessThan(strpos($hero, 'Use web app'));
})->group('audit-r2-funnel');

it('shows the TestFlight beta on the landing page once its link is set', function () {
    config()->set('apps.parent.app_store', null);
    config()->set('apps.parent.testflight', 'https://testflight.apple.com/join/PARENT');

    $this->get('/')->assertOk()
        ->assertSee('href="https://testflight.apple.com/join/PARENT"', false)
        ->assertSee('TestFlight');
})->group('audit-r2-funnel');

it('gives an iPhone route for the Kids app on the credentials page, the login card and the email', function () {
    config()->set('apps.kids.app_store', null);
    config()->set('apps.kids.testflight', null);
    config()->set('apps.kids.play_store', null);
    config()->set('apps.kids.apk', 'https://apps.example.test/kids.apk');

    $guardian = funnelGuardian();
    $this->actingAs($guardian)
        ->post(route('child.store'), ['name' => 'Ana Funn', 'target_sea_year' => SeaYears::firstSittable()])
        ->assertRedirect(route('child.setup'));

    $page = $this->withHeader('User-Agent', IPHONE_UA)->get(route('child.setup'))->assertOk()->getContent();
    expect($page)->toContain('iPhone / iPad: use the web app')
        ->toContain('href="'.route('student.login').'"')
        ->toContain('class="pair-qr"')                                  // #12: QR for a desktop parent
        ->toContain('data:image/svg+xml;base64')
        ->and(strpos($page, 'iPhone / iPad: use the web app'))->toBeLessThan(strpos($page, '>Android</a>'));

    $child = $guardian->students()->firstOrFail();
    Livewire::test(ChildLoginCard::class, ['childId' => $child->id])
        ->assertSee('iPhone / iPad: use the web app')
        ->assertSee('https://apps.example.test/kids.apk')
        ->call('makePairCode')
        ->assertSee('class="pair-qr"', false);

    $mail = (new ChildAccountCreated($child, $child->email, route('guardian.children')))->render();
    expect($mail)->toContain('iPhone / iPad: use the web app')->toContain('Android');
})->group('audit-r2-funnel');

// #3 — Add to Home Screen gets a real icon and a manifest.
it('serves a web app manifest and home-screen icons, linked from every public head', function () {
    $this->get('/manifest.webmanifest')->assertOk()
        ->assertHeader('Content-Type', 'application/manifest+json')
        ->assertJsonPath('name', 'SmoothSeas')
        ->assertJsonPath('display', 'standalone')
        ->assertJsonPath('icons.1.sizes', '512x512');

    foreach (['apple-touch-icon.png', 'icon-192.png', 'icon-512.png'] as $file) {
        expect(public_path($file))->toBeFile();
    }

    foreach (['/', route('login'), route('student.login'), route('register'), route('faq')] as $url) {
        $html = $this->get($url)->assertOk()->getContent();
        expect($html)->toContain('rel="apple-touch-icon" href="'.asset('apple-touch-icon.png').'"')
            ->toContain('rel="manifest" href="'.route('manifest').'"')
            ->and(substr_count($html, 'rel="manifest"'))->toBe(1);
    }
})->group('audit-r2-funnel');

it('sends smoothseas.org/apps to the get-the-apps section', function () {
    $this->get('/apps')->assertRedirect('/#get-the-app');
})->group('audit-r2-funnel');

// #5 / handoff #19 — after verifying, a parent with a child goes to the dashboard.
it('sends a verified parent who already added a child to the dashboard, not back to "Add your first child"', function () {
    $guardian = funnelGuardian(['email_verified_at' => null, 'phone' => null]);
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);
    $code = $guardian->generateEmailVerificationCode();

    Livewire::actingAs($guardian)->test(VerifyAccount::class)
        ->assertSee('unlock your dashboard')
        ->set('emailCode', $code)
        ->call('submitEmailCode')
        ->assertRedirect(route('guardian.dashboard'));
})->group('audit-r2-funnel');

it('still sends a verified parent with no child on to adding one', function () {
    $guardian = funnelGuardian(['email_verified_at' => null, 'phone' => null]);
    $code = $guardian->generateEmailVerificationCode();

    Livewire::actingAs($guardian)->test(VerifyAccount::class)
        ->set('emailCode', $code)
        ->call('submitEmailCode')
        ->assertRedirect(route('parent.onboard'));
})->group('audit-r2-funnel');

it('sends the emailed verify link to the dashboard when a child exists', function () {
    $guardian = funnelGuardian(['email_verified_at' => null, 'phone' => null]);
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);

    $link = URL::temporarySignedRoute('verification.verify', now()->addHour(), [
        'id' => $guardian->id, 'hash' => sha1($guardian->getEmailForVerification()),
    ]);

    $this->actingAs($guardian)->get($link)->assertRedirect(route('guardian.dashboard'));
})->group('audit-r2-funnel');

// #6 / handoff #20 — the SEA year pickers start at the next SEA that can still be sat.
it('starts the SEA year at the next sittable exam and names the Standard', function () {
    expect(SeaYears::firstSittable(CarbonImmutable::parse('2026-12-15')))->toBe(2027)
        ->and(SeaYears::firstSittable(CarbonImmutable::parse('2026-02-10')))->toBe(2026)
        ->and(SeaYears::options(CarbonImmutable::parse('2026-12-15')))->toBe([
            2027 => '2027 · Std 5 now', 2028 => '2028 · Std 4 now', 2029 => '2029 · Std 3 now', 2030 => '2030',
        ])
        ->and(SeaYears::options(CarbonImmutable::parse('2026-05-20'))[2027])->toBe('2027 · Std 4 now');
})->group('audit-r2-funnel');

it('never offers a past SEA year on child set-up or the grown-up confirm page', function () {
    $this->travelTo(CarbonImmutable::parse('2026-12-15 10:00'));

    $guardian = funnelGuardian();
    // GO-19: the parent picks a class; each chip names the (sittable) SEA year it means.
    $this->actingAs($guardian)->get(route('child.setup'))->assertOk()
        ->assertDontSee('SEA 2026')
        ->assertSee('SEA 2027');

    $this->actingAs($guardian)
        ->post(route('child.store'), ['name' => 'Past Year', 'target_sea_year' => 2026])
        ->assertSessionHasErrors('target_sea_year');
    auth()->logout();

    Mail::fake();
    $child = app(ChildSignup::class)->create(['name' => 'Kemar', 'standard' => 5, 'pin' => '1357', 'guardian_email' => 'grown@example.com']);
    $this->get(URL::temporarySignedRoute('family.confirm', now()->addDay(), ['child' => $child->id]))->assertOk()
        ->assertDontSee('<option value="2026"', false)
        ->assertSee('2027 · Std 5 now');
})->group('audit-r2-funnel');

// #17 — one consent tick on the grown-up confirm page covers every path.
it('asks the confirming grown-up for consent once, and that one tick is enough', function () {
    Mail::fake();
    $child = app(ChildSignup::class)->create(['name' => 'Kemar', 'standard' => 5, 'pin' => '1357', 'guardian_email' => 'grown@example.com']);
    $html = $this->get(URL::temporarySignedRoute('family.confirm', now()->addDay(), ['child' => $child->id]))->assertOk()->getContent();

    expect(substr_count($html, '<input type="checkbox"'))->toBe(1)
        ->and($html)->not->toContain('free parent account');

    $this->post(route('family.confirm.store'), [
        'password' => 'password123!', 'password_confirmation' => 'password123!',
        'target_sea_year' => SeaYears::firstSittable(), 'consent' => '1',
    ])->assertRedirect(route('dashboard'));

    expect($child->fresh()->parent_id)->not->toBeNull()
        ->and(User::where('email', 'grown@example.com')->value('name'))->toBe('Grown');
})->group('audit-r2-funnel');

it('refuses the grown-up confirm without the consent tick', function () {
    Mail::fake();
    $child = app(ChildSignup::class)->create(['name' => 'Kemar', 'standard' => 5, 'pin' => '1357', 'guardian_email' => 'grown@example.com']);
    $this->get(URL::temporarySignedRoute('family.confirm', now()->addDay(), ['child' => $child->id]));

    $this->post(route('family.confirm.store'), [
        'password' => 'password123!', 'password_confirmation' => 'password123!',
        'target_sea_year' => SeaYears::firstSittable(),
    ])->assertSessionHasErrors('age_attestation');
})->group('audit-r2-funnel');

// Handoff #21 — one reminder the day before the grace period ends; no PIN in any email.
it('reminds the grown-up once, the day before a self-signed-up child is held', function () {
    Mail::fake();
    $signup = app(ChildSignup::class);
    $dueTomorrow = $signup->create(['name' => 'Ana', 'standard' => 5, 'pin' => '1111', 'guardian_email' => 'ana-mum@example.com']);
    $fresh = $signup->create(['name' => 'Ben', 'standard' => 4, 'pin' => '2222', 'guardian_email' => 'ben-mum@example.com']);
    $held = $signup->create(['name' => 'Cal', 'standard' => 3, 'pin' => '3333', 'guardian_email' => 'cal-mum@example.com']);
    $dueTomorrow->forceFill(['pending_since' => now()->subDays(User::PENDING_GRACE_DAYS - 1)->subHours(3)])->save();
    $fresh->forceFill(['pending_since' => now()->subHours(20)])->save();
    $held->forceFill(['pending_since' => now()->subDays(User::PENDING_GRACE_DAYS)->subHour()])->save();
    Mail::fake();

    $this->artisan('children:remind-unconfirmed')->assertSuccessful();

    Mail::assertSent(ChildSignupConfirmation::class, 1);
    Mail::assertSent(ChildSignupConfirmation::class, fn (ChildSignupConfirmation $mail): bool => $mail->hasTo('ana-mum@example.com') && $mail->isReminder);

    $html = (new ChildSignupConfirmation($dueTomorrow, 'https://example.test/c', 'https://example.test/n', true))->render();
    expect($html)->toContain('pauses tomorrow')->not->toContain('1111');
})->group('audit-r2-funnel');

it('schedules the confirmation reminder daily', function () {
    $events = collect(app(Schedule::class)->events())
        ->filter(fn ($event): bool => str_contains((string) $event->command, 'children:remind-unconfirmed'));

    expect($events)->toHaveCount(1);
})->group('audit-r2-funnel');

// #15 / handoff #22 — book-a-call: only times inside the hours, and "requested" not "booked".
it('only accepts call requests inside the published hours', function () {
    $sunday = now()->next(CarbonImmutable::SUNDAY)->toDateString();
    $monday = now()->next(CarbonImmutable::MONDAY)->toDateString();
    $base = ['parent_name' => 'Ria', 'email' => 'ria@example.com'];

    $this->post(route('book.store'), [...$base, 'call_date' => $sunday, 'call_time' => '10:00'])->assertSessionHasErrors('call_date');
    $this->post(route('book.store'), [...$base, 'call_date' => $monday, 'call_time' => '03:00'])->assertSessionHasErrors('call_time');
    $this->post(route('book.store'), [...$base, 'call_date' => $monday, 'call_time' => '20:30'])->assertSessionHasErrors('call_time');

    expect(OnboardingCall::count())->toBe(0);

    $this->post(route('book.store'), [...$base, 'call_date' => $monday, 'call_time' => '18:00'])->assertRedirect(route('book.call'));
    $this->get(route('book.call'))->assertOk()
        ->assertSee('Request received!')
        ->assertSee("It isn't booked yet", false)
        ->assertDontSee('You are on the calendar!');
})->group('audit-r2-funnel');

// #13 — a readable stand-in name instead of "funnel.parent+1797".
it('makes a readable stand-in name from the email at sign-up', function () {
    expect(User::nameFromEmail('funnel.parent+1797@example.com'))->toBe('Funnel Parent')
        ->and(User::nameFromEmail('ky_57@example.com'))->toBe('Ky')
        ->and(User::nameFromEmail('123@example.com'))->toBe('123');

    $this->post(route('register'), [
        'email' => 'funnel.parent+1797@example.com', 'password' => 'password123!',
        'age_attestation' => '1', 'terms' => '1',
    ])->assertSessionHasNoErrors();

    $guardian = User::where('email', 'funnel.parent+1797@example.com')->firstOrFail();
    expect($guardian->name)->toBe('Funnel Parent')
        ->and($guardian->hasPlaceholderName())->toBeTrue();
})->group('audit-r2-funnel');

// #14 — one wording for the child's sign-in.
it('asks a child for their login and their password or PIN, and shows one login on the credentials card', function () {
    $this->get(route('student.login'))->assertOk()
        ->assertSee('Enter your login, then your password or PIN.')
        ->assertDontSee('Enter your login and PIN.');

    $guardian = funnelGuardian();
    $this->actingAs($guardian)->post(route('child.store'), ['name' => 'Ana Funn', 'target_sea_year' => SeaYears::firstSittable()]);

    $this->actingAs($guardian)->get(route('child.setup'))->assertOk()
        ->assertSee('<span class="k">Login</span>', false)
        ->assertDontSee('Login ID (email)')
        ->assertDontSee('<span class="k">Username</span>', false);
})->group('audit-r2-funnel');

// #11 — the tour poster is a light WebP.
it('ships light WebP tour posters', function () {
    foreach (['child', 'parent'] as $reel) {
        $path = public_path("reels/{$reel}-reel-poster.webp");
        expect($path)->toBeFile()->and(filesize($path))->toBeLessThan(100_000);
    }
})->group('audit-r2-funnel');

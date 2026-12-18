<?php

use App\Models\User;

/** LP-01..16 — the landing page: SEA prep run by a real teacher, supported by the app, from $600 TTD a month. */
it('answers who, what, teacher and price in the hero, with one tap to sign up and the apps beside it', function () {
    $this->get('/')
        ->assertOk()
        ->assertSeeText('Standards 3, 4 & 5')
        ->assertSee('Live classes with a real teacher, a smart daily tutor app')
        ->assertSee('From $600 TTD a month')
        ->assertSeeInOrder(['Sign up now', 'or get the app', 'Download for', 'Android'])
        ->assertSee('href="'.route('signup.start').'"', false);
})->group('scenario:LP-01');

it('offers a signed-in visitor their dashboard instead of the sales pitch', function () {
    $this->actingAs(User::factory()->create(['role' => 'guardian']))
        ->get('/')
        ->assertOk()
        ->assertSee('Go to your dashboard')
        ->assertSee(route('dashboard'))
        ->assertDontSee('href="'.route('register').'"', false)   // no sign-up CTAs
        ->assertDontSee('class="cta-bar"', false);
})->group('scenario:LP-02');

it('states everything the one plan includes', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('Everything aboard in one plan')
        ->assertSee('3 live classes a week')
        ->assertSee('Smart tutor app')
        ->assertSee('Free past-paper booklets')
        ->assertSee('A path built for your child');
})->group('scenario:LP-03');

it('keeps the teacher in the loop and the AI as an assistant', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('a real SEA teacher')
        ->assertSee('its tutor marks their daily writing')
        ->assertSee('marks homework and decides what comes next')
        ->assertDontSee('personally grades every piece of creative writing')
        ->assertSee('The app assists.')
        ->assertSee('The teacher teaches.')
        ->assertDontSee('replaces the teacher');
})->group('scenario:LP-04');

it('shows a price per class for all three subjects and no free tier or trial', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('All-Inclusive Pass')
        ->assertSeeInOrder(['Standards 3 &amp; 4', '$600 TTD', 'Standard 5 — Accelerated', '$800 TTD'], false)
        ->assertDontSee('$500')
        ->assertSee('All 3 SEA subjects covered')
        ->assertDontSee('Free forever')
        ->assertDontSee('Sign up free')
        ->assertDontSee('free trial')
        ->assertDontSee('free month')
        ->assertDontSee('money-back');
})->group('scenario:LP-05');

it('charts a clear route with an accelerated Standard 5 track', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('clear route to SEA day')
        ->assertSee('live classes each week, daily practice in the app, and teacher feedback you can see')
        ->assertSee('accelerated track for Standard 5');
})->group('scenario:LP-06');

it('promises SEA coverage', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('Math')
        ->assertSee('ELA')
        ->assertSee('Writing')
        ->assertSee('SEA');
})->group('scenario:LP-07');

it('offers sign-up from the hero to the close, a phone action bar, and a quieter call option', function () {
    $html = $this->get('/')->assertOk()->getContent();

    expect(substr_count($html, 'href="'.route('register').'"'))->toBeGreaterThanOrEqual(3) // step 1, plan (+ bar)
        ->and(substr_count($html, 'href="'.route('signup.start').'"'))->toBeGreaterThanOrEqual(3) // nav, hero, close
        ->and($html)->toContain('data-cta-bar')
        ->and($html)->toContain("Set your child's course for SEA.")
        ->and($html)->toContain('Prefer to talk first?')
        ->and($html)->toContain('href="'.route('book.call').'"');
})->group('scenario:LP-08');

it('offers one sign-up button that opens the student-or-parent wizard', function () {
    $html = $this->get('/')->assertOk()
        ->assertSee(route('login'))
        ->assertSee(route('student.login'))
        ->assertDontSeeText("I'm a parent: create your account", false)
        ->assertDontSeeText("I'm a student: start free for", false)
        ->assertDontSeeText('with the login their parent sets up')
        ->getContent();

    // The hero and the close each have one "Sign up now" button into the wizard; no direct student door.
    expect(substr_count($html, 'href="'.route('signup.start').'">Sign up now'))->toBe(2)
        ->and($html)->not->toContain('href="'.route('student.onboard').'"')
        ->and($html)->toContain('href="'.route('signup.start').'">Sign up');

    // The wizard it opens asks who is signing up.
    $this->get(route('signup.start'))->assertOk()->assertSeeText('student', false);
})->group('scenario:LP-09');

it('carries the same SmoothSeas navigation across the public site', function (string $path) {
    $this->get($path)
        ->assertOk()
        ->assertSee('ss-nav', false)
        ->assertSee(route('book.call'));
})->with(['/', '/about', '/faq', '/contact'])->group('scenario:LP-10');

it('never autoplays video and stills motion for reduced-motion visitors', function () {
    $this->get('/')
        ->assertOk()
        ->assertDontSee('autoplay', false)
        ->assertSee('prefers-reduced-motion', false);
})->group('scenario:LP-11');

it('speaks to parents of both boys and girls', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('SmoothSeas')
        ->assertSee('your child')
        ->assertDontSee('daughter')
        ->assertDontSee(' girls');
}); // gender-neutral copy guard — no scenario of its own; left untagged

it('shows a two-tab showcase: the app on phone, tablet and laptop, and live classes', function () {
    $html = $this->get('/')->assertOk()->getContent();

    expect($html)
        ->toContain('role="tablist"')
        ->toContain('aria-controls="slide-app"')
        ->toContain('aria-controls="slide-live"')
        ->toContain('SmoothSeas on a laptop, a tablet and a phone')
        ->toContain('A teacher leading a live class')
        ->toContain('scroll-snap-type: x mandatory')   // swipe between the two tabs
        ->toContain('ArrowRight');                     // and switch by keyboard
})->group('scenario:LP-12');

it('offers a short video tour of a child\'s day and the parent view, played on tap', function () {
    $html = $this->get('/')->assertOk()->getContent();

    expect($html)
        ->toContain(asset('reels/child-reel.mp4'))
        ->toContain(asset('reels/parent-reel.mp4'))
        ->toContain('preload="none"')
        ->toContain('data-lazy-poster="'.asset('reels/child-reel-poster.webp').'"')   // audit-r2: light WebP, loaded near view
        ->not->toContain('autoplay');
})->group('scenario:LP-13');

it('shows three numbered steps to start, the first starting sign-up', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('Up and running in 3 steps')
        ->assertSeeInOrder(['Create your account', '2 min', route('register'), 'Add your child', 'Get the apps'], false);
})->group('scenario:LP-14');

it('explains how to get both apps on Android and iPhone, marking unreleased stores as coming soon', function () {
    config()->set('apps.parent.app_store', null);
    config()->set('apps.kids.app_store', null);
    config()->set('apps.parent.play_store', null);
    config()->set('apps.parent.apk', 'https://apps.example.test/parent.apk');
    config()->set('apps.kids.play_store', 'https://play.example.test/kids');

    $html = $this->get('/')->assertOk()->getContent();

    expect($html)
        ->toContain('SmoothSeas Parent')->toContain('SmoothSeas Kids')
        ->toContain('Android')->toContain('iPhone')
        ->toContain('href="https://apps.example.test/parent.apk"')
        ->toContain('href="https://play.example.test/kids"')
        ->toContain('Use web app')                      // App Store not live yet: no dead link, the web app instead
        ->toContain('Add to Home Screen')
        ->toContain('any device can use SmoothSeas in the web browser');
})->group('scenario:LP-15');

it('links the App Store once a listing exists', function () {
    config()->set('apps.parent.app_store', 'https://apps.apple.example.test/parent');

    $this->get('/')
        ->assertOk()
        ->assertSee('href="https://apps.apple.example.test/parent"', false);
})->group('scenario:LP-15');

it('shows the live class timetable on the landing page and in the FAQ', function (string $path) {
    $this->get($path)
        ->assertOk()
        ->assertSeeInOrder(['Standards 3 &amp; 4', 'Sitting SEA in 2028 or later', '5:15–6:15', 'Monday', 'Wednesday', 'Friday'], false)
        ->assertSeeInOrder(['Standard 5 — Accelerated', 'Sitting SEA in 2027', '6:30–8:00', 'Monday', 'Wednesday', 'Friday'], false)
        ->assertSee('Trinidad &amp; Tobago time', false);
})->with(['/', '/faq'])->group('scenario:LP-16');

it('renders the timetable from config, so a time change is a one-line edit', function () {
    config()->set('classes.groups.foundation.start', '16:45');
    config()->set('classes.groups.foundation.end', '17:45');

    $this->get('/')->assertOk()->assertSee('4:45–5:45');
})->group('scenario:LP-16');

it('leads phones and tablets with the voyage map, a short promise, one sign-up button and a tour link', function () {
    $html = $this->get('/')->assertOk()->getContent();

    expect($html)
        ->toContain('class="hero-map"')
        ->toContain(asset('images/landing/hero-map.webp'))
        ->toContain('SEA prep your child will want to do.')
        ->toContain('href="'.route('signup.start').'">Sign up now')
        ->toContain('href="#tour" data-tour-link')
        ->toContain('@media (max-width: 959px)')
        ->not->toContain('autoplay');
})->group('scenario:LP-17');

it('plays the tour full screen on phones and tablets, only when tapped', function () {
    $html = $this->get('/')->assertOk()->getContent();

    expect($html)
        ->toContain("window.matchMedia('(max-width: 959px)')")
        ->toContain('requestFullscreen')
        ->toContain('webkitEnterFullscreen')
        ->toContain("video.removeAttribute('playsinline')")
        ->toContain('data-mobile-mp4="'.asset('reels/child-reel-mobile.mp4').'"')
        ->toContain('data-mobile-poster="'.asset('reels/child-reel-mobile-poster.webp').'"')
        ->not->toContain('autoplay');
})->group('scenario:LP-17');

it('keeps the phone map hero out of a signed-in visitor\'s way', function () {
    $this->actingAs(User::factory()->create())
        ->get('/')
        ->assertOk()
        ->assertDontSee('Sign up now');
})->group('scenario:LP-17');

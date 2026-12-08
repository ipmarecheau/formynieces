<?php

use App\Models\User;

/** LP-01..11 — the landing page: SEA prep run by a real teacher, supported by the app, $500 TTD a month. */
it('answers who, what, teacher and price in the hero, with one call to book', function () {
    $this->get('/')
        ->assertOk()
        ->assertSeeText('Standards 3, 4 & 5')
        ->assertSee('Live classes with a real teacher, a smart daily tutor app')
        ->assertSee('$500 TTD')
        ->assertSee('Book a free placement call')
        ->assertSee(route('book.call'));
})->group('scenario:LP-01');

it('offers a signed-in visitor their dashboard instead of the sales pitch', function () {
    $this->actingAs(User::factory()->create(['role' => 'guardian']))
        ->get('/')
        ->assertOk()
        ->assertSee('Go to your dashboard')
        ->assertSee(route('dashboard'))
        ->assertDontSee('Book a free placement call')
        ->assertDontSee('Reserve a place');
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
        ->assertSee('A real SEA teacher')
        ->assertSee('personally grades every piece of creative writing')
        ->assertSee('The app assists.')
        ->assertSee('The teacher teaches.')
        ->assertDontSee('replaces the teacher');
})->group('scenario:LP-04');

it('shows one price for all three subjects and no free tier or trial', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('All-Inclusive Pass')
        ->assertSee('$500 TTD')
        ->assertSee('All 3 SEA subjects covered')
        ->assertDontSee('Free forever')
        ->assertDontSee('Sign up free')
        ->assertDontSee('free trial')
        ->assertDontSee('free month')
        ->assertDontSee('money-back');
})->group('scenario:LP-05');

it('charts a 12-month route with an accelerated Standard 5 track', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('From today to SEA day')
        ->assertSee('A free call &amp; baseline placement', false)
        ->assertSee('3 live classes + daily smart practice')
        ->assertSee('Weekly feedback you can actually see')
        ->assertSee('Calm, rehearsed, and SEA-ready')
        ->assertSee('Accelerated track for Standard 5');
})->group('scenario:LP-06');

it('promises SEA coverage', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('Math')
        ->assertSee('ELA')
        ->assertSee('Writing')
        ->assertSee('SEA');
})->group('scenario:LP-07');

it('offers the booking call from the hero and the close, with a quieter reserve option', function () {
    $html = $this->get('/')->assertOk()->getContent();

    expect(substr_count($html, 'href="'.route('book.call').'"'))->toBeGreaterThanOrEqual(2)
        ->and($html)->toContain("Set your child's course for SEA.")
        ->and($html)->toContain('href="'.route('register').'"');
})->group('scenario:LP-08');

it('gives parents and children separate, obvious doors', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee(route('login'))
        ->assertSee(route('student.login'))
        ->assertSee('Parent sign in')
        ->assertSee('Student sign in')
        ->assertSee('Children sign in through Student sign in');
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

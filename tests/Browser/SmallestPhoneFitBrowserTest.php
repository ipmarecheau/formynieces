<?php

// tests/Browser/SmallestPhoneFitBrowserTest.php — CS-23: sign-up fits the smallest phone (320 × 568).

/** The checks one screen must pass: no sideways scroll, readable text, a hint while there is more below. */
function spfCheck($page, string $screen): void
{
    $page->wait(0.4); // let the step settle and the hint re-check after the resize
    $m = $page->script(<<<'JS'
        (() => {
            const doc = document.documentElement;
            const hint = document.querySelector('.ss-scroll-hint');
            const tall = doc.scrollHeight - innerHeight > 24;
            const small = [...document.querySelectorAll('p, label, button, a, li, h1, input, span')]
                .filter(el => el.offsetParent !== null && el.textContent.trim() !== '' && !el.closest('[aria-hidden="true"], .ss-scroll-hint'))
                .map(el => parseFloat(getComputedStyle(el).fontSize))
                .filter(size => size < 12).length;
            const before = hint ? !hint.hidden : false;
            scrollTo(0, doc.scrollHeight);
            return { wide: doc.scrollWidth, tall, before, small };
        })()
    JS);
    $page->wait(0.3);
    $after = $page->script("!document.querySelector('.ss-scroll-hint')?.hidden");

    expect($m['wide'])->toBeLessThanOrEqual(320, "{$screen}: scrolls sideways")
        ->and($m['small'])->toBe(0, "{$screen}: text under 12px")
        ->and($m['before'])->toBe($m['tall'], "{$screen}: scroll hint should show only when there is more below")
        ->and($after)->toBeFalse("{$screen}: scroll hint still showing at the end");
}

it('fits the chooser, sign-in and parent sign-up screens on a 320 by 568 phone', function () {
    foreach (['/start' => 'chooser', '/go' => 'student sign-in', '/go/forgot' => 'forgot my code', '/register' => 'parent sign-up', '/login' => 'parent sign-in'] as $url => $screen) {
        $page = visit($url)->resize(320, 568);
        spfCheck($page, $screen);
    }
})->group('scenario:CS-23');

it('fits every step of the child sign-up on a 320 by 568 phone, with no button covering the boat choices', function () {
    $page = visit('/onboard')->resize(320, 568);
    spfCheck($page, 'name');
    $page->type('#ov-name', 'Tia')->click('.ov-form button[type=submit]');
    $page->assertSee('Which class are you in');
    spfCheck($page, 'class');
    $page->click('.wz-tile:nth-child(2)')->assertSee('Every sailor needs a boat');
    spfCheck($page, 'boat');

    // Nothing pinned over the colours or the name box.
    $covered = $page->script(<<<'JS'
        (() => {
            const btn = [...document.querySelectorAll('.ov-btn')].find(b => b.offsetParent !== null);
            return getComputedStyle(btn).position;
        })()
    JS);
    expect($covered)->not->toBe('sticky')->not->toBe('fixed');

    $page->type('#ov-boat', 'Gull')->click('.ov-form button[type=submit]')->assertSee('secret 4-number code');
    spfCheck($page, 'code');
    foreach (['1', '3', '5', '7', '1', '3', '5', '7'] as $digit) {
        $page->click('[aria-label="Number '.$digit.'"]');
    }
    $page->assertSee('Your grown-up');
    spfCheck($page, 'grown-up email');
    $page->click('.wz-later')->assertSee('BOARDING PASS');
    spfCheck($page, 'boarding pass');
})->group('scenario:CS-23');

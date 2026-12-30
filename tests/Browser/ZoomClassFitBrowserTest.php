<?php

// tests/Browser/ZoomClassFitBrowserTest.php — ZM-08 live audit: the whole Zoom view (both tiles + the
// Mute / Video / Leave bar) must fit above the fold. Runs resources/js/class-room-fit.js in a real browser
// against a simulated Zoom speaker view: drawn height = chrome + 2 × tile height, as measured live.

/** Runs the fit loop against the simulated Zoom and returns where it settled. */
function zoomFitRun(array $start, int $room, int $maxWidth, int $chrome = 96, int $tiles = 2): array
{
    $source = str_replace('export function', 'function', file_get_contents(resource_path('js/class-room-fit.js')));
    $args = json_encode(compact('start', 'room', 'maxWidth', 'chrome', 'tiles'));

    return visit('/')->script(<<<JS
        (() => {
            {$source}
            const { start, room, maxWidth, chrome, tiles } = {$args};
            const draw = (s) => chrome + tiles * s.height;
            let size = start, previous = null, steps = 0;
            for (; steps < 5; steps++) {
                const next = nextVideoSize(size, draw(size), room, maxWidth, previous);
                if (!next) { break; }
                previous = { height: size.height, drawn: draw(size) };
                size = next;
            }
            return { size, drawn: draw(size), steps };
        })()
    JS);
}

it('shrinks the laptop view until both tiles and the controls bar fit above the fold', function () {
    // Laptop 1280×800 as audited: stage 864 wide, 704 px of room, Zoom drew 1068 px.
    $fit = zoomFitRun(['width' => 864, 'height' => 486], room: 704, maxWidth: 864);

    expect($fit['drawn'])->toBeLessThanOrEqual(706)
        ->and($fit['drawn'])->toBeGreaterThan(704 - 24)
        ->and($fit['steps'])->toBeLessThanOrEqual(3)
        ->and(abs($fit['size']['width'] * 9 / 16 - $fit['size']['height']))->toBeLessThan(1.5);
})->group('scenario:ZM-08');

it('fits the small phone above the Class | Activity tab bar', function () {
    // 320×568: stage 272 wide; room above the tab bar ≈ 568 − 126 header − 68 tabs − 12 − 12.
    $fit = zoomFitRun(['width' => 272, 'height' => 153], room: 350, maxWidth: 272);

    expect($fit['drawn'])->toBeLessThanOrEqual(352);
})->group('scenario:ZM-08');

it('leaves an upright phone alone when the view already fits at full width', function () {
    $fit = zoomFitRun(['width' => 342, 'height' => 192], room: 600, maxWidth: 342);

    expect($fit['steps'])->toBe(0)
        ->and($fit['size'])->toBe(['width' => 342, 'height' => 192]);
})->group('scenario:ZM-08');

it('shrinks the width when the stage gets narrower, as on a rotate', function () {
    $fit = zoomFitRun(['width' => 864, 'height' => 486], room: 2000, maxWidth: 500);

    expect($fit['size']['width'])->toBeLessThanOrEqual(500)
        ->and($fit['drawn'])->toBeLessThanOrEqual(2002);
})->group('scenario:ZM-08');

it('keeps a usable tile even in phone landscape where little height is left', function () {
    // 844×390 phone landscape: 72 px header, tabs 68 → about 226 px of room.
    $fit = zoomFitRun(['width' => 796, 'height' => 448], room: 226, maxWidth: 796);

    expect($fit['size']['height'])->toBeGreaterThanOrEqual(60)
        ->and($fit['drawn'])->toBeLessThanOrEqual(228);
})->group('scenario:ZM-08');

it('ignores a measurement taken before Zoom redrew, instead of shrinking the view to nothing', function () {
    $source = str_replace('export function', 'function', file_get_contents(resource_path('js/class-room-fit.js')));

    // Zoom still showed the old 1068 px view after we asked for a 320 px tile: the pair says nothing.
    $next = visit('/')->script("(() => { {$source} return nextVideoSize({ width: 569, height: 320 }, 1068, 704, 864, { height: 486, drawn: 1068 }); })()");

    expect($next['height'])->toBeGreaterThan(150);
})->group('scenario:ZM-08');

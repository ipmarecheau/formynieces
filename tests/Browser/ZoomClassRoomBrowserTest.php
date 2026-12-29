<?php

// tests/Browser/ZoomClassRoomBrowserTest.php — ZM-08/09/10: the class page on every screen size.

use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use App\Services\Classes\LiveQuiz;
use App\Services\Push\PushSender;
use Illuminate\Support\Carbon;
use Tests\Support\RecordingPushSender;

/**
 * Loads /class at phone, tablet and laptop sizes with a live question in the panel and checks the
 * layout: nothing scrolls sideways, laptops see class + activity side by side, phones get the
 * Class | Activity tabs and the meeting keeps running (off-screen, not removed) on the Activity tab.
 * Set ZM_AUDIT_OUT to a file path to also write the measurements as JSON.
 */
const ZMB_SCREENS = [
    ['Small phone', 320, 568],
    ['Android phone', 360, 800],
    ['iPhone 14', 390, 844],
    ['iPhone Pro Max', 430, 932],
    ['Phone landscape', 844, 390],
    ['iPad portrait', 768, 1024],
    ['iPad landscape', 1024, 768],
    ['Laptop', 1280, 800],
    ['Desktop', 1440, 900],
    ['Full HD', 1920, 1080],
];

const ZMB_MEASURE = <<<'JS'
    (() => {
        const W = innerWidth, H = innerHeight, doc = document.documentElement;
        const box = (sel) => {
            const el = document.querySelector(sel);
            if (!el) { return null; }
            const b = el.getBoundingClientRect(), cs = getComputedStyle(el);
            const shown = cs.display !== 'none' && cs.visibility !== 'hidden' && b.width > 0 && b.height > 0;
            return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height),
                     onScreen: shown && b.right > 0 && b.left < W && b.bottom > 0 && b.top < H, inDom: true };
        };
        const visible = (el) => { const b = el.getBoundingClientRect(); return el.offsetParent !== null && b.right > 0 && b.left < W && b.width > 0; };
        const smallText = [...document.querySelectorAll('.cr-top *, .cr-tabs *, .cr-side *, .cr-status')]
            .filter(el => visible(el) && el.children.length === 0 && el.textContent.trim() !== '')
            .map(el => ({ t: el.textContent.trim().slice(0, 30), px: parseFloat(getComputedStyle(el).fontSize) }))
            .filter(x => x.px < 12);
        const smallTaps = [...document.querySelectorAll('.cr-top a, .cr-tabs button, .cr-side button, .cr-side a')]
            .filter(visible)
            .map(el => { const b = el.getBoundingClientRect(); return { t: el.textContent.trim().slice(0, 24), w: Math.round(b.width), h: Math.round(b.height) }; })
            .filter(x => x.h < 40 || x.w < 40);
        const nav = performance.getEntriesByType('navigation')[0] || {};
        const res = performance.getEntriesByType('resource');
        const kb = (list) => Math.round(list.reduce((s, r) => s + (r.encodedBodySize || r.transferSize || 0), 0) / 1024);
        const ours = res.filter(r => r.name.startsWith(location.origin));
        const sdk = ours.filter(r => /component-view|meetingsdk/i.test(r.name));
        const zoomCdn = res.filter(r => !r.name.startsWith(location.origin) && /zoom/i.test(r.name));
        const top = box('.cr-top');
        return {
            viewport: { w: W, h: H },
            sideways: doc.scrollWidth > W,
            pageScrollsDown: doc.scrollHeight - H > 2,
            header: top, headerWraps: top ? top.h > 72 : null,
            stage: box('.cr-stage'), panel: box('.cr-side'), tabs: box('.cr-tabs'),
            question: box('[data-activity^="q-"]'),
            status: document.querySelector('[data-class-status]')?.textContent.trim() || null,
            fallbackShown: !document.querySelector('[data-class-fallback]')?.hidden,
            zoomDialog: (() => { const d = [...document.querySelectorAll('#zoom-root [role="dialog"], #zoom-root .zmwebsdk-MuiDialog-paper, #zoom-root [class*="Dialog"] [class*="paper"]')].find(e => e.getBoundingClientRect().width > 0); if (!d) { return null; } const b = d.getBoundingClientRect(); return { x: Math.round(b.x), w: Math.round(b.width), clipped: b.left < 0 || b.right > W }; })(),
            covers: Object.fromEntries([['activityTab', '[data-class-tab="activity"]'], ['fallbackButton', '[data-class-fallback] .cr-btn'], ['fallbackText', '[data-class-fallback] p']].map(([k, sel]) => {
                const el = document.querySelector(sel); if (!el || !el.offsetParent) { return [k, null]; }
                const b = el.getBoundingClientRect(); const cx = b.left + b.width / 2, cy = Math.min(b.top + b.height / 2, H - 1);
                if (cy < 0 || cx < 0 || cx > W) { return [k, 'off-screen']; }
                const top = document.elementFromPoint(cx, cy);
                return [k, !top || el.contains(top) ? 'ok' : (top.id || top.className?.toString().slice(0, 60) || top.tagName)];
            })),
            smallText, smallTaps,
            perf: {
                ttfbMs: Math.round(nav.responseStart - nav.requestStart),
                domReadyMs: Math.round(nav.domContentLoadedEventEnd),
                loadMs: Math.round(nav.loadEventEnd),
                htmlKb: Math.round((nav.encodedBodySize || 0) / 1024),
                appKb: kb(ours.filter(r => !/component-view|meetingsdk/i.test(r.name))),
                sdkKb: kb(sdk), sdkMs: sdk.length ? Math.round(Math.max(...sdk.map(r => r.responseEnd)) - Math.min(...sdk.map(r => r.startTime))) : null,
                zoomCdnKb: kb(zoomCdn), zoomCdnFiles: zoomCdn.length,
                requests: res.length,
                cls: Math.round((window.__zmbCls || 0) * 1000) / 1000,
            },
        };
    })()
JS;

beforeEach(function () {
    app()->instance(PushSender::class, new RecordingPushSender);
    config(['services.zoom.sdk_client_id' => 'zmTestClientId123', 'services.zoom.sdk_client_secret' => 'zmTestClientSecretThirtyTwoChars']);
});

afterEach(function () {
    Carbon::setTestNow();
});

it('lays the class page out on every screen size, from a small phone to a full HD screen', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-14 21:20:00', 'UTC')->setTimezone(config('app.timezone')));
    $timetable = app(ClassTimetable::class);
    $timetable->setMeetingUrl('foundation', 'https://us05web.zoom.us/j/84512345678');
    $timetable->setMeetingPasscode('foundation', 'ship42');

    $mia = User::factory()->create([
        'role' => 'student', 'name' => 'Mia Mohammed', 'target_sea_year' => 2028, 'onboarding_completed_at' => now(),
        'parent_id' => User::factory()->create(['role' => 'guardian'])->id,
    ]);
    $session = $timetable->sessionOn('foundation');
    app(LiveClassroom::class)->join($mia, $session);
    app(LiveQuiz::class)->launchQuick($session, 'What is 3 × 4?', ['7', '12', '34'], 1);
    $this->actingAs($mia);

    $report = [];
    $audit = getenv('ZM_AUDIT_OUT');
    foreach (ZMB_SCREENS as [$name, $width, $height]) {
        $page = visit('/class')->resize($width, $height);
        $page->script("new PerformanceObserver(l => { for (const e of l.getEntries()) { if (!e.hadRecentInput) { window.__zmbCls = (window.__zmbCls || 0) + e.value; } } }).observe({ type: 'layout-shift', buffered: true })");
        $early = $page->script(ZMB_MEASURE);
        $page->wait(4); // the Zoom SDK loads, then gives up on the test meeting and shows Open in Zoom
        $m = $page->script(ZMB_MEASURE);
        $m['name'] = $name;
        $m['statusAtLoad'] = $early['status'];
        $shot = 'zm-audit-'.$width.'x'.$height;
        if ($audit) {
            $page->screenshot(false, $shot.'-class');
        }

        expect($m['sideways'])->toBeFalse("{$name}: scrolls sideways")
            ->and($m['smallText'])->toBe([], "{$name}: text under 12px")
            ->and($m['smallTaps'])->toBe([], "{$name}: buttons smaller than a finger")
            ->and($m['stage']['onScreen'])->toBeTrue("{$name}: class area not on screen")
            ->and($m['fallbackShown'])->toBeTrue("{$name}: no Open in Zoom fallback after the test meeting failed")
            ->and($m['covers']['fallbackButton'])->toBe('ok', "{$name}: Open in Zoom is covered")
            ->and($m['pageScrollsDown'])->toBeFalse("{$name}: the page scrolls under the tab bar");

        if ($width >= 900) {
            expect($m['panel']['onScreen'])->toBeTrue("{$name}: activity panel not beside the class")
                ->and($m['tabs']['onScreen'])->toBeFalse("{$name}: tabs should be hidden")
                ->and($m['panel']['x'])->toBeGreaterThanOrEqual($m['stage']['x'] + $m['stage']['w'] - 1, "{$name}: panel overlaps the class")
                ->and($m['question']['onScreen'])->toBeTrue("{$name}: live question not visible");
        } else {
            expect($m['tabs']['onScreen'])->toBeTrue("{$name}: no Class | Activity tabs")
                ->and($m['covers']['activityTab'])->toBe('ok', "{$name}: the Activity tab is covered")
                ->and($m['panel']['onScreen'])->toBeFalse("{$name}: panel should wait behind the Activity tab");

            $page->click('[data-class-tab="activity"]')->wait(0.4);
            $a = $page->script(ZMB_MEASURE);
            if ($audit) {
                $page->screenshot(false, $shot.'-activity');
            }
            expect($a['panel']['onScreen'])->toBeTrue("{$name}: Activity tab does not show the panel")
                ->and($a['question']['onScreen'])->toBeTrue("{$name}: live question not visible on the Activity tab")
                ->and($a['stage']['onScreen'])->toBeFalse("{$name}: class should step aside on the Activity tab")
                ->and($a['stage']['inDom'])->toBeTrue("{$name}: meeting removed — sound would stop")
                ->and($a['sideways'])->toBeFalse("{$name}: Activity tab scrolls sideways");
            $m['activityTab'] = $a;
        }

        $page->assertNoJavascriptErrors();
        $report[] = $m;
    }

    if ($audit) {
        file_put_contents($audit, json_encode($report, JSON_PRETTY_PRINT));
    }
})->group('scenario:ZM-08', 'scenario:ZM-09', 'scenario:ZM-10');

{{-- resources/views/voyage/overworld.blade.php --}}
{{-- The Voyage overworld (tier 1): the 13 painted islands of the sea map, each a
     stop on the dashed trail. Curriculum is chunked across the islands in order;
     markers and the trail live in the map image's own coordinate space, so they
     scale together at any size. Mastery-gated, always kind — islands show a
     conquered COUNT, never a pace percentage. [AM] --}}
@php
    $mapW = 2752;
    $mapH = 1536;

    // Island centres in the map's pixel space (for the SVG trail).
    $points = array_map(fn ($i) => [
        'x' => round($i['x'] / 100 * $mapW, 1),
        'y' => round($i['y'] / 100 * $mapH, 1),
    ], $islands);

    // The bright trail runs from the start up to the current island; the rest
    // stays faded and dashed ahead of the boat.
    $currentIndex = collect($islands)->search(fn ($i) => $i['current']);
    $currentIndex = $currentIndex === false ? 0 : $currentIndex;

    $travelled = collect($points)->take($currentIndex + 1)
        ->map(fn ($p) => "{$p['x']},{$p['y']}")->implode(' ');
    $ahead = collect($points)->slice($currentIndex)
        ->map(fn ($p) => "{$p['x']},{$p['y']}")->implode(' ');
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Voyage — SmoothSeas</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
            font-family: 'Nunito', sans-serif;
            min-height: 100vh;
            /* CO-16: nothing may widen the page past the phone — a wider layout viewport pushed the
               orders sheet's buttons and its tab off-screen. */
            overflow-x: clip;
            color: #e6f2fb;
            background: linear-gradient(180deg, #1b2a6b 0%, #223a8c 30%, #1f5fa8 70%, #1a7fb0 100%);
        }

        .vy-nav {
            display: flex; align-items: center; justify-content: space-between;
            padding: 14px 20px;
            background: rgba(12, 20, 50, 0.55);
            backdrop-filter: blur(8px);
            position: sticky; top: 0; z-index: 10;
        }
        .vy-brand { font-family: 'Fredoka One', cursive; font-size: 1.3rem; color: #e6f2fb; }
        .vy-nav-right { display: flex; align-items: center; gap: 10px; }
        .vy-switch, .vy-logout {
            font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.82rem;
            padding: 8px 16px; border-radius: 999px; cursor: pointer; text-decoration: none;
            border: 1.5px solid rgba(255,255,255,0.35); color: #e6f2fb;
            background: rgba(255,255,255,0.08);
        }
        @media (hover: hover) { .vy-switch:hover, .vy-logout:hover { background: rgba(255,255,255,0.18); } }
        .vy-logout { border: none; }
        .vy-orders-chip {
            font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.82rem; cursor: pointer;
            padding: 8px 14px; border-radius: 999px; color: #2d1f0c; border: 1.5px solid #5a3d21;
            background: linear-gradient(160deg, #f4e8c8, #e3cf9c);
        }
        .vy-streak {
            font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.82rem;
            padding: 8px 16px; border-radius: 999px; color: #fff7ed;
            background: linear-gradient(135deg, rgba(249,115,22,0.85), rgba(246,183,30,0.85));
            box-shadow: 0 4px 12px rgba(246,183,30,0.35);
        }
        /* SH-02: this week's islands shimmer with a gold ring + banner. */
        .vy-island.is-thisweek .vy-badge { box-shadow: 0 0 0 4px rgba(253,224,71,0.9), 0 0 22px rgba(253,224,71,0.75); }
        .vy-thisweek {
            position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
            font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.66rem; white-space: nowrap;
            background: #fde047; color: #78350f; padding: 2px 10px; border-radius: 999px;
            box-shadow: 0 2px 8px rgba(120,53,15,0.35);
        }

        .vy-wrap {
            max-width: min(94vw, 2200px); margin: 0 auto; padding: 14px 16px 18px;
            min-height: calc(100vh - 58px);   /* fill below the sticky nav */
            display: flex; flex-direction: column;
        }
        .vy-title {
            font-family: 'Fredoka One', cursive; font-size: 1.9rem; text-align: center;
            margin-bottom: 6px; text-shadow: 0 2px 12px rgba(0,0,0,0.35);
        }
        .vy-sub { text-align: center; color: rgba(243,232,255,0.85); font-size: 0.95rem; margin-bottom: 22px; }

        /* VC-01..03: the companion panel — a warm greeting over honest data. */
        .vy-continue { display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px; max-width: 760px; margin: 0 auto 12px;
            padding: 12px 16px; min-height: 56px; border-radius: 16px; text-decoration: none; color: #0b2540;
            background: linear-gradient(135deg, #fde68a, #f6b71e); box-shadow: 0 10px 24px -14px rgba(0,0,0,.6); }
        .vy-continue-kicker { grid-column: 1; font-size: 0.875rem; font-weight: 800; color: #5c3d0c; } /* Orders re-audit 2: sentence case, 14px */
        .vy-continue-topic { grid-column: 1; font-family: 'Fredoka One', 'Fredoka', cursive; font-size: 1.1rem; line-height: 1.2; }
        .vy-continue-go { grid-column: 2; grid-row: 1 / span 2; font-size: 1.5rem; font-weight: 900; }
        .vy-companion {
            display: flex; align-items: center; gap: 14px;
            max-width: 720px; margin: 0 auto 22px;
            padding: 16px 20px; border-radius: 20px;
            background: rgba(12, 20, 50, 0.55);
            backdrop-filter: blur(8px);
            border: 1.5px solid rgba(147, 197, 253, 0.28);
            box-shadow: 0 12px 30px rgba(0,0,0,0.3);
        }
        .vy-companion-avatar {
            flex: 0 0 auto;
            height: clamp(78px, 17vw, 116px); width: auto;
            filter: drop-shadow(0 4px 8px rgba(0,0,0,0.45));
        }
        .vy-companion-body { min-width: 0; }
        .vy-companion-greeting {
            font-family: 'Fredoka One', cursive;
            font-size: clamp(1.1rem, 3vw, 1.5rem); color: #f8fafc;
            text-shadow: 0 2px 10px rgba(0,0,0,0.35);
        }
        .vy-companion-line { font-size: 0.92rem; font-weight: 700; margin-top: 4px; line-height: 1.35; }
        .vy-companion-streak { color: #fde68a; }
        .vy-companion-plan { color: #bfe6ff; }

        /* The map: a fixed-aspect stage. The image, the SVG trail, and every
           island marker share this box, so they scale as one. */
        .vy-map {
            position: relative;
            width: 100%;
            aspect-ratio: 2752 / 1536;
            margin: 0 auto;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 18px 50px rgba(0,0,0,0.45);
            background:
                url('/images/voyage/overworld.webp') center / cover no-repeat,
                linear-gradient(180deg, #1b2a6b, #1a7fb0);
        }

        .vy-trail { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        .vy-trail-ahead {
            fill: none; stroke: rgba(255,255,255,0.5);
            stroke-width: 7; stroke-linecap: round; stroke-dasharray: 3 26;
        }
        .vy-trail-done {
            fill: none; stroke: #fde68a;
            stroke-width: 10; stroke-linecap: round; stroke-linejoin: round;
            filter: drop-shadow(0 0 6px rgba(253,230,138,0.7));
        }

        .vy-island {
            position: absolute; transform: translate(-50%, -50%);
            display: flex; flex-direction: column; align-items: center; gap: 4px;
            text-decoration: none; color: inherit; cursor: pointer;
            transition: transform 0.16s;
        }
        @media (hover: hover) { .vy-island:hover { transform: translate(-50%, -50%) scale(1.08); } }
        .vy-island.is-locked { cursor: not-allowed; }

        .vy-badge {
            width: min(6.5cqw, 52px); height: min(6.5cqw, 52px);
            display: grid; place-items: center;
            font-size: min(3.6cqw, 28px); line-height: 1;
            border-radius: 50%;
            background: rgba(20, 30, 66, 0.72);
            border: 2.5px solid rgba(147, 197, 253, 0.6);
            box-shadow: 0 6px 16px rgba(0,0,0,0.4);
        }
        .is-mastered .vy-badge { border-color: #34d399; box-shadow: 0 0 16px rgba(52,211,153,0.7); }
        .is-current .vy-badge { border-color: #fde68a; box-shadow: 0 0 20px rgba(253,230,138,0.9); animation: vy-pulse 1.8s ease-in-out infinite; }
        .is-locked .vy-badge { filter: grayscale(0.7) brightness(0.7); border-color: rgba(255,255,255,0.25); }

        /* IR-01..04: the island progress ring sits just outside the badge and scales with it (no
           hover needed, readable on a phone). Gold pennant on a conquered island; a small wave when
           a level is due a polish. Decorative only — the legend carries the plain count. */
        .vy-badge { position: relative; }
        .vy-ring { position: absolute; inset: -7px; pointer-events: none; }
        .vy-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
        .vy-ring circle { fill: none; stroke-width: 3.5; }
        .vy-ring-track { stroke: rgba(255,255,255,0.22); }
        .vy-ring-fill { stroke: #5eead4; stroke-linecap: round; }
        .vy-ring.is-full .vy-ring-fill { stroke: #fbbf24; }
        .vy-pennant { position: absolute; top: -42%; right: -22%; width: 46%; height: 58%; pointer-events: none; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.6)); }
        .vy-pennant svg { width: 100%; height: 100%; }
        .vy-pennant-pole { stroke: #fef3c7; stroke-width: 1.6; stroke-linecap: round; }
        .vy-pennant-flag { fill: #fbbf24; }
        .vy-wave { position: absolute; bottom: -18%; left: -26%; width: 50%; height: 26%; min-width: 14px; min-height: 8px; pointer-events: none;
            border-radius: 999px; background: rgba(9, 14, 34, 0.85); display: grid; place-items: center; }
        .vy-wave svg { width: 80%; height: 80%; }
        .vy-wave path { fill: none; stroke: #7dd3fc; stroke-width: 2.4; stroke-linecap: round; }

        @keyframes vy-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }

        /* AM-08: a compact number chip under each island badge, keyed to the legend. */
        .vy-num {
            font-family: 'Fredoka One', cursive;
            font-size: min(2.6cqw, 15px); line-height: 1; color: #f8fafc;
            padding: 0.4cqw 1.4cqw; border-radius: 999px;
            background: rgba(9, 14, 34, 0.82);
            box-shadow: 0 2px 8px rgba(0,0,0,0.5);
        }
        .is-locked .vy-num { opacity: 0.6; }
        .vy-count-done { background: rgba(52, 211, 153, 0.35); color: #bbf7d0; }
        .is-locked .vy-label, .is-locked .vy-count { opacity: 0.6; }

        /* IR UX fix: the boat moors just off the island's upper-left, so the progress ring, the pennant
           (upper-right) and the wave (lower-left) on the island she is sailing stay readable. */
        .vy-boat {
            position: absolute; transform: translate(-155%, -85%);
            font-size: 5cqw;
            filter: drop-shadow(0 3px 6px rgba(0,0,0,0.5));
            pointer-events: none;
        }
        /* U-2: near the map's left edge the boat moors on the island's lower-right instead, so it is
           never clipped and still clears the ring, the pennant (upper-right) and the wave (lower-left). */
        .vy-boat.is-flipped { transform: translate(55%, -10%); }
        /* U-1: on an island in this week's plan the chip sits on top, so the gold pennant moves below-right of
           the badge where it stays in view. */
        .vy-island.is-thisweek .vy-pennant { top: auto; bottom: -34%; right: -30%; }
        /* PU-12: on a conquered current-week island the gold flag sits against the gold chip — a navy
           outline (and a darker pole) keeps it readable there. */
        .vy-island.is-thisweek .vy-pennant-flag { stroke: #0c2440; stroke-width: 1.4; stroke-linejoin: round; paint-order: stroke; }
        .vy-island.is-thisweek .vy-pennant-pole { stroke: #0c2440; stroke-width: 2.2; }
        /* SH-02 this-week banner scales with the map too — Orders re-audit 2: never below 12px on a
           phone, and it sits above the neighbouring island's number. */
        .vy-thisweek { font-size: max(12px, 2cqw); z-index: 2; }
        .vy-thisweek.is-edge-left { left: 0; transform: none; }
        .vy-thisweek.is-edge-right { left: auto; right: 0; transform: none; }
        .vy-num { font-size: max(12px, min(2.6cqw, 15px)); }

        /* AM-10: map on one side, messaging + legend on the other. Fills the
           viewport height; only the legend list scrolls (the greeting stays put).
           Stacks on narrow screens (map on top, panel below). */
        .vy-stage { display: flex; flex-direction: column; gap: 16px; flex: 1 1 auto; min-height: 0; }
        /* Mobile (stacked): the container hugs the map's own aspect ratio — no wasted padding. */
        .vy-map-col { aspect-ratio: 2752 / 1536; }
        .vy-map-col .mv-viewport { min-height: 0; }
        .vy-panel { display: flex; flex-direction: column; gap: 14px; min-height: 0; }
        .vy-panel .vy-companion { max-width: none; margin: 0; flex: 0 0 auto; }
        .vy-panel .vy-legend { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
        .vy-legend-head { flex: 0 0 auto; }
        .vy-legend-list { overflow-y: auto; min-height: 0; max-height: 45vh; }
        @media (min-width: 900px) {
            /* Definite height (not min-height) so the flex-grow + height:100% chain
               below resolves and the map window fills the column. */
            .vy-wrap { height: calc(100vh - 58px); justify-content: center; }
            /* The map keeps its own aspect ratio (no letterbox); the row hugs it and centres
               vertically, so big screens make the map bigger instead of padding it. */
            .vy-stage { flex: 0 1 auto; flex-direction: row; align-items: stretch; }
            .vy-map-col { flex: 1 1 70%; min-width: 0; aspect-ratio: 2752 / 1536; }
            .vy-panel { flex: 1 1 30%; min-width: 0; }
            .vy-legend-list { max-height: none; }
        }

        .vy-legend {
            background: rgba(12, 20, 50, 0.55);
            backdrop-filter: blur(8px);
            border: 1.5px solid rgba(147, 197, 253, 0.28);
            border-radius: 18px; padding: 14px 16px;
            box-shadow: 0 12px 30px rgba(0,0,0,0.3);
        }
        .vy-legend-head { font-family: 'Fredoka One', cursive; font-size: 0.9rem; color: #cfe6fb; margin-bottom: 10px; }
        .vy-legend-list { list-style: none; display: flex; flex-direction: column; gap: 7px; }
        .vy-legend-row {
            display: grid; grid-template-columns: 26px minmax(0,1fr) auto auto; align-items: center; gap: 9px;
            padding: 6px 8px; border-radius: 12px; background: rgba(255,255,255,0.04);
        }
        .vy-legend-num {
            font-family: 'Fredoka One', cursive; font-size: 0.82rem; text-align: center; color: #e6f2fb;
            background: rgba(9,14,34,0.7); border-radius: 999px; padding: 2px 0;
        }
        .vy-legend-name { font-size: 0.82rem; font-weight: 700; color: #e6f2fb; line-height: 1.2; }
        .vy-legend-count { font-size: 0.75rem; font-weight: 800; color: #bfe6ff; white-space: nowrap; }
        /* CO-16: the status pill wraps (and its copy is short), so a long one can't widen the page. */
        .vy-legend-status {
            font-size: 0.75rem; font-weight: 800;
            padding: 2px 8px; border-radius: 999px; white-space: normal; max-width: 8.5em; text-align: center; line-height: 1.2;
            background: rgba(148,163,184,0.25); color: #cbd5e1;
        }
        .vy-legend-row.is-mastered .vy-legend-status { background: rgba(52,211,153,0.22); color: #6ee7b7; }
        .vy-legend-row.is-current .vy-legend-status { background: rgba(253,230,138,0.24); color: #fde68a; }
        .vy-legend-row.is-thisweek { outline: 2px solid rgba(253,224,71,0.8); }
        .vy-legend-row.is-thisweek .vy-legend-status { background: #fde047; color: #78350f; }
        .vy-legend-row.is-locked { opacity: 0.6; }
        .vy-legend-row { position: relative; }
        /* The whole row opens the stop, not just the marker on the map. */
        .vy-legend-go { color: inherit; text-decoration: none; }
        .vy-legend-go::after { content: ""; position: absolute; inset: 0; border-radius: 12px; }
        .vy-legend-row:has(.vy-legend-go):active { background: rgba(255,255,255,0.14); }
        @media (max-width: 640px) {
            .vy-nav { gap: 8px; padding: 8px 12px; }
            .vy-brand { font-size: clamp(1rem, 4.8vw, 1.2rem); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .vy-nav-right { gap: 6px; flex: none; }
            .vy-wide { display: none; }
            /* Orders re-audit 2: drop "Your" on a narrow phone rather than cutting the name to "Your Voy…". */
            @media (max-width: 420px) { .vy-your { display: none; } }
            .vy-logout, .vy-streak { min-height: 44px; padding: 0 13px; white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; font-size: 0.88rem; }
            .vy-wrap { max-width: none; padding: 10px 12px calc(96px + env(safe-area-inset-bottom)); }
            /* A tall window, so the map opens zoomed in with stops big enough to tap. */
            .vy-map-col { aspect-ratio: auto; height: clamp(290px, 46vh, 440px); height: clamp(290px, 46dvh, 440px); }
            /* The page scrolls, not a small list inside it. */
            .vy-legend-list { max-height: none; overflow: visible; gap: 8px; }
            .vy-legend { padding: 14px 12px; }
            .vy-legend-head { font-size: 1rem; }
            .vy-legend-row { min-height: 52px; padding: 8px 10px; }
            .vy-legend-name { font-size: 0.95rem; line-height: 1.3; }
            .vy-legend-num { font-size: 0.9rem; }
            .vy-legend-count { font-size: 0.82rem; }
            .vy-legend-status { font-size: 0.8rem; }
            .vy-orders-chip { min-height: 44px; padding: 0 12px; display: inline-flex; align-items: center; gap: 4px; font-size: 0.88rem; white-space: nowrap; }
        }
        /* Orders re-audit 2 (N5): on a wide screen the orders panel (and its rolled-up tab) is pinned to the
           left; the page makes room for it, so it never covers the grown-up banner or the map. */
        @media (min-width: 641px) {
            body:has(.co-panel) .vy-wrap { max-width: none; margin-left: 0; padding-left: 344px; }
            body:has(.co-rail) .vy-wrap { padding-left: 92px; }
        }
        /* A phone on its side: keep the map within one screen so the page can still be scrolled. */
        @media (max-height: 480px) and (max-width: 899px) {
            .vy-map-col { aspect-ratio: auto; height: 72vh; height: 72dvh; }
        }
        /* Smallest phone (320×453): slimmer bars, headings and padding; reading text, 44px taps and map markers keep their size. */
        @media (max-width: 360px) {
            .vy-nav { padding: 4px 8px; gap: 6px; }
            .vy-brand { font-size: 0.95rem; }
            .vy-orders-chip { padding: 6px 10px; font-size: 0.8rem; }
            .vy-wrap { padding-left: 8px; padding-right: 8px; padding-top: 6px; }
            .vy-continue { padding: 8px 14px; margin-bottom: 8px; }
            .vy-continue-kicker { font-size: 0.78rem; }
            .vy-continue-topic { font-size: 1rem; }
            .vy-continue-go { font-size: 1.25rem; }
            .vy-sub { font-size: 0.85rem; margin-bottom: 6px; line-height: 1.35; }
            .vy-companion-avatar { width: 56px; height: 56px; }
            .vy-companion-greeting { font-size: 1.05rem; }
            .vy-companion-line { font-size: 0.85rem; }
        }
    </style>
    <x-mobile-base />
</head>
<body>
    @include('partials.voyage-flash')
    <nav class="vy-nav">
        <span class="vy-brand">⛵ <span class="vy-your">Your</span> Voyage</span>
        <div class="vy-nav-right">
            {{-- SH-04 / child-day audit: ONE headline streak — the Voyage streak. The rest live in Ship's Log. --}}
            {{-- CO-16: the orders are always one tap away, even with the sheet rolled up. --}}
            @if (($ordersTotal ?? 0) > 0)
                <button type="button" class="vy-orders-chip" data-testid="orders-chip" onclick="window.Livewire && Livewire.dispatch('open-orders')"
                        aria-label="Open Captain's Orders, {{ $ordersDone }} of {{ $ordersTotal }} done">
                    <span aria-hidden="true">Orders {{ $ordersDone }}/{{ $ordersTotal }}</span>
                </button>
            @endif
            @if(($streaks['voyage'] ?? 0) > 0)
                <span class="vy-streak" title="Voyage streak">🔥 {{ $streaks['voyage'] }}<span class="vy-wide"> day streak</span></span>
            @endif
            <x-student-profile-menu />
        </div>
    </nav>

    <div class="vy-wrap">
        {{-- CS-05: a self-signed-up child, still waiting on their grown-up's yes. --}}
        @if (auth()->user()?->isPendingConfirmation())
            @php($daysLeft = max(1, \App\Models\User::PENDING_GRACE_DAYS - (int) floor(auth()->user()->pending_since->diffInDays(now()))))
            <div class="vy-pending" role="status" style="display:flex;gap:10px;align-items:center;background:#fdf3d8;color:#6b4e12;border-radius:16px;padding:10px 14px;margin:0 0 12px;font-weight:700;">
                <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="40" height="40" style="flex:none;">
                <span>Ask your grown-up to check their email and say yes. {{ $daysLeft }} {{ \Illuminate\Support\Str::plural('day', $daysLeft) }} left to sail free!</span>
            </div>
        @endif
        @if (session('status'))
            <div role="status" style="background:#e6f7f5;color:#0f766e;border-radius:14px;padding:10px 14px;margin:0 0 12px;font-weight:700;">{{ session('status') }}</div>
        @endif
        {{-- CS-20: Smooth asks for the grown-up's email (twice a day, first two days) — a pop-up above
             everything else on the map, so it isn't buried under the orders or the welcome. --}}
        @if ($grownUpAsk ?? false)
            <div data-grownup-ask class="ga-backdrop">
                <div class="ga-card" role="dialog" aria-modal="true" aria-labelledby="ga-title">
                    <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="72" height="72" class="ga-smooth">
                    <p id="ga-title" class="ga-title">Who's your grown-up?</p>
                    <p class="ga-sub">Add their email so they can say yes. Ask them to type it for you.</p>
                    <form method="POST" action="{{ route('student.grownup.store') }}" class="ga-form">
                        @csrf
                        <label for="ga-email">Your grown-up's email</label>
                        <input id="ga-email" type="email" name="guardian_email" required autocapitalize="none" spellcheck="false" placeholder="mum@example.com">
                        <button type="submit" class="ga-send">Send it →</button>
                    </form>
                    <button type="button" class="ga-later" onclick="this.closest('[data-grownup-ask]').remove()">Later</button>
                </div>
            </div>
            <style>
                .ga-backdrop { position: fixed; inset: 0; z-index: 2147483640; /* above Smooth's briefing: answer or "Later" first */ display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(4, 18, 34, .72); }
                .ga-card { width: 100%; max-width: 360px; max-height: calc(100dvh - 32px); overflow-y: auto; background: #fff; color: #0f3d5e; border-radius: 22px; padding: 18px 16px; text-align: center; box-shadow: 0 24px 60px rgba(0,0,0,.45); }
                .ga-smooth { display: block; margin: 0 auto 4px; }
                .ga-title { margin: 0; font-family: 'Fredoka One', cursive; font-size: 1.35rem; }
                .ga-sub { margin: 6px 0 12px; font-weight: 600; font-size: .95rem; line-height: 1.4; color: #3d5a73; }
                .ga-form { display: flex; flex-direction: column; gap: 8px; text-align: left; }
                .ga-form label { font-weight: 800; font-size: .9rem; }
                .ga-form input { min-height: 50px; border: 2px solid #9cc9e3; border-radius: 14px; padding: 10px 12px; font-size: 16px; font-weight: 700; color: #0f3d5e; }
                .ga-send { min-height: 50px; border: 0; border-radius: 999px; background: linear-gradient(135deg, #f97316, #f6b71e); color: #241a0a; font-weight: 900; font-size: 1rem; cursor: pointer; }
                .ga-form input, .ga-send, .ga-later { font-family: inherit; }
                .ga-later { margin-top: 6px; min-height: 44px; padding: 0 16px; background: none; border: 0; color: #0f3d5e; font-weight: 800; text-decoration: underline; cursor: pointer; }
            </style>
        @endif
        {{-- CL-02: the live class — next class, then a big Join class button from 10 minutes before. --}}
        {{-- CO-13: the class card lives in Captain's Orders; the map only shows live class moments. --}}
        <livewire:class-bar placement="live" wire:key="class-bar" />
        <livewire:captains-orders wire:key="captains-orders" />
        <livewire:smooth-guide guide="voyage" wire:key="guide-voyage" />
        <livewire:treasure-chest wire:key="treasure-chest" />
        <livewire:smooth-briefing wire:key="smooth-briefing" />
        {{-- CO-15: light up Captain's Orders every 30 minutes (counted across pages), and right
             after Smooth's briefing points the child there. --}}
        <script>
            (() => {
                const EVERY = {{ \App\Livewire\SmoothBriefing::ATTENTION_MINUTES }} * 60 * 1000, KEY = 'ss-orders-attn-at';
                // CO-20: never glow under a pop-up she is reading — wait until it has gone.
                const OVERLAYS = '.sb-overlay, .tc-overlay, .ce-overlay, .sg-overlay, .sg-offer';
                const glow = (tries = 0) => {
                    if (document.querySelector(OVERLAYS) && tries < 120) { setTimeout(() => glow(tries + 1), 1000); return; }
                    document.querySelectorAll('[data-orders-attention]').forEach((el) => {
                        el.classList.remove('co-attn'); void el.offsetWidth; el.classList.add('co-attn');
                        setTimeout(() => el.classList.remove('co-attn'), 5200);
                    });
                    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
                };
                window.ssOrdersGlow = glow;
                window.addEventListener('orders-attention', () => setTimeout(() => glow(), 900));
                let last = 0; try { last = Number(localStorage.getItem(KEY)) || 0; } catch (e) {}
                if (! last) { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} last = Date.now(); }
                const wait = Math.max(1000, EVERY - (Date.now() - last));
                setTimeout(() => { glow(); setInterval(() => glow(), EVERY); }, wait);
            })();
        </script>

        {{-- Journey audit: one tap back into the level she is on, instead of four. --}}
        @if ($continueLevel)
            <a class="vy-continue" data-testid="continue-level" href="{{ route('practice.enter', $continueLevel['id']) }}">
                {{-- CO-18: the same "next" as Captain's Orders and Smooth's briefing. --}}
                <span class="vy-continue-kicker">{{ ($continueStarted ?? true) ? 'Continue' : 'Start' }}@if ($continueLevel['island']) · {{ $continueLevel['island'] }}@endif</span>
                <span class="vy-continue-topic">{{ $continueLevel['title'] ?? \Illuminate\Support\Str::after($continueLevel['topic'], ': ') }}</span>
                <span class="vy-continue-go" aria-hidden="true">→</span>
            </a>
        @endif

        <div class="vy-stage">
            <div class="vy-map-col">
                <x-map-viewport :fx="$islands[$currentIndex]['x'] ?? 50" :fy="$islands[$currentIndex]['y'] ?? 50">
                    <div class="vy-map">
                        <svg class="vy-trail" viewBox="0 0 {{ $mapW }} {{ $mapH }}" preserveAspectRatio="none" aria-hidden="true">
                            <polyline class="vy-trail-ahead" points="{{ $ahead }}" />
                            <polyline class="vy-trail-done" points="{{ $travelled }}" />
                        </svg>

                        @foreach($islands as $island)
                            {{-- AM-08 pattern: a numbered marker on the map; the name + status
                                 live in the legend beside it, so labels never overlap. --}}
                            <a @if ($island['state'] === 'locked') aria-disabled="true" @else href="{{ route('student.voyage.island', $island['slug']) }}" @endif
                               class="vy-island is-{{ $island['state'] }} {{ $island['current'] ? 'is-current' : '' }} {{ ($island['this_week'] ?? false) ? 'is-thisweek' : '' }}"
                               style="left: {{ $island['x'] }}%; top: {{ $island['y'] }}%;"
                               data-island-slug="{{ $island['slug'] }}"
                               title="{{ $loop->iteration }}. {{ $island['name'] }}">
                                {{-- IR-01..04: earned-progress ring, gold pennant when conquered, a wave for a polish due. No numbers. --}}
                                <span class="vy-badge">
                                    {{ $island['state'] === 'locked' ? '🔒' : $island['icon'] }}
                                    @if ($island['ring'] ?? null)
                                        <span class="vy-ring{{ $island['ring']['full'] ? ' is-full' : '' }}" data-ring="{{ $island['ring']['done'] }}/{{ $island['ring']['total'] }}" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="vy-ring-track" cx="20" cy="20" r="18" /><circle class="vy-ring-fill" cx="20" cy="20" r="18" pathLength="100" stroke-dasharray="{{ round($island['ring']['fraction'] * 100, 1) }} 100" /></svg></span>
                                        @if ($island['ring']['full'])
                                            <span class="vy-pennant" aria-hidden="true"><svg viewBox="0 0 16 20"><path class="vy-pennant-pole" d="M2 1v18" /><path class="vy-pennant-flag" d="M3 2l11 4.5L3 11z" /></svg></span>
                                        @endif
                                        @if ($island['ring']['wave'])
                                            <span class="vy-wave" aria-hidden="true"><svg viewBox="0 0 24 12"><path d="M1 8c3-5 5-5 8 0s5 5 8 0 4-4 6-2" /></svg></span>
                                        @endif
                                    @endif
                                </span>
                                <span class="vy-num">{{ $loop->iteration }}</span>
                                @if($island['this_week'] ?? false)
                                    {{-- Near the map's edge the ribbon hangs inward so it is never clipped. --}}
                                    <span class="vy-thisweek{{ $island['x'] < 18 ? ' is-edge-left' : ($island['x'] > 82 ? ' is-edge-right' : '') }}">This week</span>
                                @endif
                            </a>
                        @endforeach

                        @if(isset($points[$currentIndex]))
                            <x-my-boat class="vy-boat{{ $islands[$currentIndex]['x'] < 12 ? ' is-flipped' : '' }}" style="left: {{ $islands[$currentIndex]['x'] }}%; top: {{ $islands[$currentIndex]['y'] }}%;" />
                        @endif
                    </div>
                </x-map-viewport>
            </div>

            <aside class="vy-panel">
                {{-- VC-01..03: the companion — a warm voice over honest data. --}}
                <div class="vy-companion">
                    <img class="vy-companion-avatar" src="{{ $companion['avatarUrl'] }}"
                         alt="Smooth the turtle, your guide">
                    <div class="vy-companion-body">
                        <p class="vy-companion-greeting">{{ $companion['greeting'] }}</p>
                        @if($companion['streak'])
                            <p class="vy-companion-line vy-companion-streak">{{ $companion['streak'] }}</p>
                        @endif
                        @if($companion['plan'])
                            <p class="vy-companion-line vy-companion-plan">🗺️ {{ $companion['plan'] }}</p>
                        @endif
                    </div>
                </div>

                {{-- AM-10: the legend — every island by name + status, beside the map. --}}
                <div class="vy-legend" aria-label="Islands on your Voyage">
                    <p class="vy-legend-head">Islands</p>
                    <ol class="vy-legend-list">
                        @foreach($islands as $island)
                            <li class="vy-legend-row is-{{ $island['state'] }} {{ $island['current'] ? 'is-current' : '' }} {{ ($island['this_week'] ?? false) ? 'is-thisweek' : '' }}">
                                <span class="vy-legend-num">{{ $loop->iteration }}</span>
                                <span class="vy-legend-name">@if ($island['state'] === 'locked')🔒 {{ $island['name'] }}@else<a class="vy-legend-go" href="{{ route('student.voyage.island', $island['slug']) }}">{{ $island['icon'] }} {{ $island['name'] }}</a>@endif</span>
                                <span class="vy-legend-count">
                                    @if ($island['state'] === 'locked')
                                        {{-- AM-12: a locked island never shows a bare conquered count
                                             beside its lock; any already-mastered levels are framed as
                                             skills she brings, not progress waiting. --}}
                                        @if ($island['conquered'] > 0){{ $island['conquered'] }} done already @endif
                                    @else
                                        {{ $island['conquered'] }} / {{ $island['total'] }}
                                    @endif
                                </span>
                                <span class="vy-legend-status">
                                    @if($island['this_week'] ?? false) This week
                                    @elseif($island['current']) Sailing here
                                    @elseif($island['state'] === 'mastered') Mastered
                                    @elseif($island['state'] === 'locked') {{ $loop->first ? 'Locked' : 'After '.$islands[$loop->index - 1]['name'] }}
                                    @else Ready @endif
                                </span>
                            </li>
                        @endforeach
                    </ol>
                </div>
            </aside>
        </div>
    </div>

    @if (!empty($streakMilestone))
        {{-- CE-04: a streak-milestone celebration, named warmly and never as a metric. --}}
        <x-celebration
            title="{{ $streakMilestone }}-day voyage streak! 🎉"
            sub="You've sailed {{ $streakMilestone }} days in a row, Captain. What a run!" />
    @endif
    {{-- CO-32: one floating helper on the map (Smooth); the support "?" sits at the end of the page. --}}
    @include('partials.help-button', ['placement' => 'docked'])
</body>
</html>

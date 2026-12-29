{{-- ZM-01..11 — the class inside the app. The Zoom meeting (Meeting SDK, component view)
     runs in #zoom-root; the activity panel (live question, nudge, sent practice) sits beside it
     on a wide screen and behind a Class | Activity tab bar on a phone. The meeting is never torn
     down by switching tabs: the hidden side is moved off-screen, not removed, so she still hears
     the class. The page script is resources/js/class-room.js. --}}
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ $className }} — SmoothSeas class</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/app.js', 'resources/js/class-room.js'])

    <style>
        *, *::before, *::after { box-sizing: border-box; }
        html, body { margin: 0; height: 100%; }
        body.cr { background: #06182e; color: #e6f2fb; font-family: 'Nunito', system-ui, sans-serif; display: flex; flex-direction: column; min-height: 100dvh; }

        .cr-top { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 10px 14px; background: #0c2440; border-bottom: 1px solid rgba(34,211,238,.25); }
        .cr-title { flex: 1 1 160px; min-width: 0; }
        .cr-title strong { display: block; font-family: 'Fredoka One', 'Nunito', sans-serif; font-weight: 400; font-size: 18px; }
        .cr-title span { font-size: 13px; color: #93b2cc; }
        .cr-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 16px; border-radius: 12px; border: 0; font: inherit; font-weight: 800; text-decoration: none; cursor: pointer; }
        .cr-btn.is-leave { background: #e5484d; color: #fff; }
        .cr-btn.is-zoom { background: rgba(255,255,255,.12); color: #e6f2fb; }

        .cr-main { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); min-height: 0; }
        .cr-stage { position: relative; padding: 12px; min-width: 0; }
        #zoom-root { width: 100%; min-height: 240px; }
        .cr-status, .cr-fallback { margin: 12px 0 0; padding: 14px 16px; border-radius: 16px; background: #0c2440; }
        .cr-fallback p { margin: 0 0 10px; }
        .cr-side { padding: 12px; overflow-y: auto; min-width: 0; }

        /* ZM-08: wide screens — the class and the activity panel side by side. */
        /* ZM-05: once our Open in Zoom fallback shows, Zoom's own full-page error layer must not cover it. */
        body[data-fallback] > .zoom-MuiModal-root, body[data-fallback] > .zoom-MuiPopover-root { display: none !important; }
        body[data-fallback] #zoom-root { display: none !important; }
        @media (min-width: 900px) {
            .cr-main { grid-template-columns: minmax(0, 1fr) 380px; }
            .cr-side { border-left: 1px solid rgba(34,211,238,.2); max-height: calc(100dvh - 66px); }
            .cr-tabs { display: none !important; }
        }

        /* ZM-09: phones — Class | Activity tabs. The hidden side moves off-screen (never
           display:none on the meeting), so the class keeps playing while she answers. */
        @media (max-width: 899.98px) {
            body.cr { padding-bottom: 72px; }
            body[data-tab="class"] .cr-side { display: none; }
            body[data-tab="activity"] .cr-stage { position: fixed; left: -200vw; top: 0; width: 100vw; }
        }
        .cr-tabs { position: fixed; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 8px 10px calc(8px + env(safe-area-inset-bottom)); background: #0c2440; border-top: 1px solid rgba(34,211,238,.25); z-index: 50; }
        .cr-tab { position: relative; min-height: 52px; border-radius: 14px; border: 0; background: transparent; color: #93b2cc; font: inherit; font-size: 17px; font-weight: 800; cursor: pointer; }
        .cr-tab[aria-selected="true"] { background: #0d8796; color: #fff; }
        .cr-badge { position: absolute; top: 6px; right: 14px; min-width: 12px; height: 12px; border-radius: 999px; background: #f5b301; box-shadow: 0 0 0 3px #0c2440; }
        .cr-badge[hidden] { display: none; }
    </style>
    @livewireStyles
    <x-mobile-base />
</head>
<body class="cr" data-tab="class">
    <header class="cr-top">
        <div class="cr-title">
            <strong>{{ $className }}</strong>
            <span>Class ends at {{ $endsAt }}</span>
        </div>
        <a class="cr-btn is-zoom" href="{{ route('class.join', ['via' => 'zoom']) }}">Open in Zoom</a>
        <a class="cr-btn is-leave" href="{{ $zoom['leave-url'] }}" data-class-leave>Leave class</a>
    </header>

    <main class="cr-main">
        <section class="cr-stage" data-class-panel="class" aria-label="Class video">
            <div id="zoom-root"
                @foreach ($zoom as $key => $value) data-zoom-{{ $key }}="{{ $value }}" @endforeach
            ></div>
            <div class="cr-status" data-class-status role="status">Joining your class…</div>
            {{-- ZM-05: shown when the meeting can't start here (old browser, blocked mic, SDK failed). --}}
            <div class="cr-fallback" data-class-fallback hidden>
                <p>Your class couldn't open here on this device. You can still join it in the Zoom app — your activities stay on this page.</p>
                <a class="cr-btn is-zoom" href="{{ route('class.join', ['via' => 'zoom']) }}">Open in Zoom</a>
            </div>
        </section>

        <aside class="cr-side" data-class-panel="activity" aria-label="Activities">
            <livewire:class-bar placement="room" wire:key="class-bar-room" />
        </aside>
    </main>

    {{-- ZM-09/10: phone tabs. The badge lights when a new activity arrives on the Class tab. --}}
    <nav class="cr-tabs" role="tablist" aria-label="Class or activities">
        <button type="button" class="cr-tab" role="tab" data-class-tab="class" aria-selected="true">Class</button>
        <button type="button" class="cr-tab" role="tab" data-class-tab="activity" aria-selected="false">Activity<span class="cr-badge" data-class-badge hidden></span></button>
    </nav>

    @livewireScripts
</body>
</html>

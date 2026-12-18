<div>
<style>
    .dw-wrap {
        min-height: 100vh;
        display: flex; flex-direction: column; align-items: center;
        padding: clamp(14px, 4vw, 32px) clamp(14px, 4vw, 20px) 48px;
    }

    /* ── ISLAND BANNER ── */
    .dw-island {
        display: inline-flex; flex-direction: column; align-items: center;
        gap: 2px; margin-bottom: clamp(6px, 2.5vw, 22px);
    }
    .dw-island-name {
        font-family: 'Fredoka One', cursive; font-size: 20px;
        display: inline-flex; align-items: center; gap: 8px;
        color: #e6f2fb;
    }
    .dw-island-strand {
        font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
        text-transform: uppercase; color: rgba(196,181,253,0.7);
    }

    /* ── VOYAGE TRAIL ── */
    .dw-trail {
        position: relative; width: 100%; max-width: 460px;
        height: 40px; margin-bottom: clamp(8px, 3vw, 32px);
    }
    .dw-trail-line {
        position: absolute; top: 50%; left: 0; right: 0; height: 3px;
        transform: translateY(-50%);
        background: repeating-linear-gradient(
            to right,
            rgba(34,211,238,0.4) 0, rgba(34,211,238,0.4) 6px,
            transparent 6px, transparent 12px
        );
    }
    .dw-trail-fill {
        position: absolute; top: 50%; left: 0; height: 3px;
        transform: translateY(-50%);
        background: linear-gradient(90deg, #67e8f9, #fcd34d);
        border-radius: 999px;
        transition: width 0.5s ease;
    }
    .dw-boat {
        position: absolute; top: 50%; font-size: 24px;
        transform: translate(-50%, -55%);
        transition: left 0.5s ease;
        filter: drop-shadow(0 0 8px rgba(244,114,182,0.6));
    }

    /* ── QUESTION CARD ── */
    .dw-card {
        background: #0c2440; border: 1.5px solid rgba(34,211,238,0.35);
        border-radius: 24px; padding: clamp(20px, 5.2vw, 36px) clamp(16px, 4.6vw, 30px);
        width: 100%; max-width: 600px;
        animation: dwFade 0.4s ease both;
    }
    @keyframes dwFade {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
    }
    .dw-prompt {
        font-family: 'Fredoka One', cursive; font-size: clamp(19px, 5.2vw, 23px);
        line-height: 1.4; margin-bottom: clamp(16px, 4.5vw, 26px); text-align: center;
        color: #e6f2fb;
    }
    /* Accessible "unknown number" box, CSS-drawn so it always renders. */
    .dw-unknown { display:inline-block; width:0.95em; height:0.95em; border:2.5px solid currentColor; border-radius:5px; vertical-align:-0.12em; margin:0 0.08em; }
    .dw-checking { text-align:center; font-size:13px; font-weight:800; color:#67e8f9; margin:12px 0 0; }
    .dw-progress-text { text-align:center; font-size:13.5px; font-weight:700; color:#a9c5dc; margin:4px 0 2px; line-height:1.5; }
    .dw-reassure-text { text-align:center; font-size:13.5px; font-weight:700; color:#67e8f9; margin:0 0 12px; }
    .dw-options { display: flex; flex-direction: column; gap: clamp(10px, 2.8vw, 14px); }
    .dw-option {
        background: rgba(255,255,255,0.05);
        border: 2px solid rgba(34,211,238,0.3);
        border-radius: 16px; padding: 18px 22px;
        font-size: 17px; font-weight: 600; color: #e6f2fb;
        cursor: pointer; text-align: left; width: 100%;
        font-family: 'Nunito', sans-serif;
        transition: border-color 0.15s, background 0.15s, transform 0.1s, box-shadow 0.15s;
    }
    /* Never on touch: a phone keeps :hover where she last tapped, so the NEXT question would
       open with one answer already lit up — a nudge the placement must not give. */
    @media (hover: hover) {
        .dw-option:hover {
            border-color: rgba(192,132,252,0.8);
            background: rgba(34,211,238,0.14);
        }
    }
    .dw-option:active {
        transform: scale(0.985);
        box-shadow: 0 0 20px rgba(244,114,182,0.4);
        border-color: #fcd34d;
    }
    .dw-option:focus-visible {
        outline: 3px solid #67e8f9; outline-offset: 2px;
    }

    /* ── INTERSTITIAL + COMPLETION ── */
    .dw-cheer {
        font-family: 'Fredoka One', cursive; font-size: 22px;
        text-align: center; color: #e6f2fb; margin-bottom: 24px;
    }
    .dw-done {
        font-family: 'Fredoka One', cursive; font-size: 24px;
        text-align: center; color: #67e8f9;
    }
    .dw-continue {
        display: block; margin: 0 auto;
        background: linear-gradient(135deg, #0e7490, #f6b71e);
        border: none; border-radius: 999px; padding: 14px 34px;
        color: white; font-family: 'Fredoka One', cursive; font-size: 16px;
        cursor: pointer;
    }

    .dw-route { display: flex; flex-direction: column; align-items: stretch; gap: 12px; }
    .dw-route .dw-cheer, .dw-route .dw-done { margin-bottom: 0; }
    .dw-route-tag { align-self: center; background: rgba(246,183,30,0.18); color: #fde68a; font-weight: 800; font-size: 12px; border-radius: 999px; padding: 4px 12px; }
    .dw-route-sub { text-align: center; color: #bfe6ff; font-size: 15px; }
    .dw-route-smooth { display: flex; align-items: center; gap: 10px; }
    .dw-route-smooth img { width: 76px; height: 76px; object-fit: contain; flex: none; animation: dw-bob 2.6s ease-in-out infinite; }
    .dw-route-smooth span { background: #fff; color: #0f3d5e; font-weight: 700; font-size: 14px; border-radius: 14px; padding: 10px 12px; text-align: left; }
    @keyframes dw-bob { 0%, 100% { transform: none; } 50% { transform: translateY(-5px); } }

    /* ── SMALL SCREENS: phones, and short landscape/split-screen views ──
       Tighter type and boxes so the question and all four answers fit with less scrolling;
       the scroll-more pill covers whatever still sits below the fold. */
    .dw-progress-short { display: none; }
    @media (max-width: 480px), (max-height: 640px) {
        .dw-wrap { padding: 10px 10px 64px; }
        .dw-island { margin-bottom: 2px; }
        .dw-island-name { font-size: 17px; gap: 6px; }
        .dw-island-strand { font-size: 10.5px; }
        .dw-trail { height: 26px; margin-bottom: 4px; }
        .dw-boat { font-size: 18px; }
        .dw-progress-text { font-size: 12px; margin: 0 0 2px; line-height: 1.4; }
        .dw-progress-long { display: none; }
        .dw-progress-short { display: inline; }
        .dw-reassure-text { font-size: 12px; margin: 0 0 8px; line-height: 1.4; }
        .dw-card { padding: 14px 12px; border-radius: 18px; }
        .dw-prompt { font-size: 17px; line-height: 1.35; margin-bottom: 12px; }
        .dw-options { gap: 8px; }
        .dw-option { padding: 11px 14px; font-size: 15.5px; border-radius: 12px; }
        .dw-checking { font-size: 12px; margin-top: 8px; }
        .dw-route { gap: 8px; }
        .dw-cheer { font-size: 19px; }
        .dw-done { font-size: 20px; }
        .dw-route-sub { font-size: 14px; }
        /* The chart's max-width is inline (component prop), so it needs !important to shrink. */
        .dw-route .ov-chart { max-width: min(200px, 32vh) !important; }
        .dw-route-smooth img { width: 54px; height: 54px; }
        .dw-route-smooth span { font-size: 13px; padding: 8px 10px; }
        .dw-continue { padding: 12px 28px; font-size: 15px; }
    }
    /* Very short phones (e.g. 320×453 with browser chrome): drop the strand label and the
       reassurance line, flatten the trail, so the prompt and all four answers fit one screen. */
    @media (max-height: 520px) {
        .dw-wrap { padding-top: 4px; }
        .dw-island-name { font-size: 15px; }
        .dw-island-strand, .dw-reassure-text { display: none; }
        .dw-trail { height: 16px; margin-bottom: 2px; }
        .dw-boat { font-size: 15px; }
        .dw-progress-text { font-size: 11.5px; margin-bottom: 6px; }
        .dw-card { padding: 10px 10px; }
        .dw-prompt { font-size: 15.5px; margin-bottom: 8px; }
        .dw-options { gap: 6px; }
        .dw-option { padding: 8px 12px; font-size: 15px; }
        .dw-route .ov-chart { max-width: min(150px, 28vh) !important; }
        .dw-route-smooth img { width: 44px; height: 44px; }
        .smh-pill { padding: 6px 12px; font-size: 12.5px; bottom: 8px; }
    }

    @media (prefers-reduced-motion: reduce) {
        .dw-trail-fill, .dw-boat, .dw-card, .dw-route-smooth img { transition: none; animation: none; }
    }
</style>

<div class="dw-wrap">
    @if ($showInterstitial && $question !== null)
        {{-- OV-04/05 — a route break: Smooth inks the next route; unreached islands stay "?". --}}
        <div class="dw-card dw-route" wire:key="route-break-{{ $routeBreak }}">
            <p class="dw-route-tag">Break {{ $routeBreak }} of {{ \App\Support\VoyageChart::ROUTES }}</p>
            <p class="dw-cheer">Route {{ $routeBreak }} drawn!</p>
            <p class="dw-route-sub">You found <b>{{ \App\Support\VoyageChart::islandName($routeBreak) }}</b>. {{ $questionsLeft }} {{ \Illuminate\Support\Str::plural('question', $questionsLeft) }} to go.</p>
            <x-voyage-chart :drawn="$routesDrawn" :animate="$routeBreak" :width="240" />
            <div class="dw-route-smooth">
                <img src="{{ asset('images/voyage/companion/smooth-chart.webp') }}" alt="Smooth drawing the route">
                <span>Inking the route to {{ \App\Support\VoyageChart::islandName($routeBreak) }}…</span>
            </div>
            <button type="button" class="dw-continue"
                wire:click="continueFromInterstitial">Keep sailing →</button>
            <x-scroll-more-hint label="Scroll to keep sailing" />
        </div>

    @elseif ($question === null && $awaitingGuardian)
    {{-- Completion while a guardian decision is pending. The component issues a
         hard redirect to the waiting page; this renders only as a fallback if
         that redirect did not fire, and links there manually. [RR-11] --}}
    <div class="dw-card">
        <p class="dw-done">All done! 🎉</p>
        <p style="text-align:center; color:rgba(196,181,253,0.8); font-size:15px; line-height:1.6; margin:14px 0 24px;">
            Amazing work exploring every island. Ask your grown-up to finish
            setting up your map — they've got one quick thing to check.
        </p>
        <a href="{{ route('student.awaiting-guardian') }}" class="dw-continue" style="text-decoration:none; text-align:center;">
            Continue →
        </a>
    </div>

    @elseif ($question === null)
    <div class="dw-card dw-route">
        {{-- OV-04/06 — break 4: the last route reaches Crystal Peak, then the world reveal. --}}
        <p class="dw-route-tag">Break {{ \App\Support\VoyageChart::ROUTES }} of {{ \App\Support\VoyageChart::ROUTES }}</p>
        <p class="dw-done">Your route is complete! 🎉</p>
        <x-voyage-chart :drawn="\App\Support\VoyageChart::ROUTES" :animate="\App\Support\VoyageChart::ROUTES" :width="240" />
        <p style="text-align:center; color:rgba(196,181,253,0.9); font-size:15px; line-height:1.6; margin:14px 0 14px;">
            That wasn't a test — it just showed me where to start. 🌟
        </p>

        {{-- #1 Result summary: warm + non-quantitative — strengths + where the map begins. --}}
        <div style="background:rgba(34,211,238,0.08); border:1.5px solid rgba(34,211,238,0.3); border-radius:16px; padding:16px 18px; margin:0 0 22px; text-align:left;">
            <p style="font-family:'Fredoka One',cursive; color:#67e8f9; font-size:15px; margin:0 0 10px;">Here's what I found 🗺️</p>
            @if (! empty($resultSummary['strengths']))
                <p style="color:#e6f2fb; font-size:14.5px; line-height:1.6; margin:0 0 8px;">
                    💪 You're already strong in <b>{!! implode('</b> and <b>', array_map('e', $resultSummary['strengths'])) !!}</b>.
                </p>
            @endif
            @if (! empty($resultSummary['startWith']))
                <p style="color:#e6f2fb; font-size:14.5px; line-height:1.6; margin:0;">
                    🧭 We'll begin your voyage with <b>{{ $resultSummary['startWith'] }}</b> — one stop at a time.
                </p>
            @else
                <p style="color:#e6f2fb; font-size:14.5px; line-height:1.6; margin:0;">Your map is ready — let's set sail! 🌊</p>
            @endif
        </div>
        <a href="{{ route('student.world') }}" class="dw-continue" style="text-decoration:none; text-align:center;">
            See my world →
        </a>
        <x-scroll-more-hint label="Scroll to see your world" />
    </div>

    @else
        {{-- Island banner --}}
        <div class="dw-island">
            <span class="dw-island-name">{{ $islandIcon }} {{ $islandName }}</span>
            <span class="dw-island-strand">{{ $strand }}</span>
        </div>

        {{-- Voyage trail --}}
        @php
            $pct = $planTotal > 0 ? max(0, min(100, (($itemNumber - 1) / $planTotal) * 100)) : 0;
        @endphp
        <div class="dw-trail" aria-hidden="true">
            <div class="dw-trail-line"></div>
            <div class="dw-trail-fill" style="width: {{ $pct }}%;"></div>
            <div class="dw-boat" style="left: {{ $pct }}%;">⛵</div>
        </div>
        @php($minsLeft = max(1, (int) ceil(($planTotal - $itemNumber + 1) * 0.4)))
        <p class="dw-progress-text" aria-live="polite">
            Question {{ $itemNumber }} of {{ $planTotal }} · about {{ $minsLeft }} min left ·
            <span class="dw-progress-long">you can stop and come back anytime — your progress is saved 🐢</span>
            <span class="dw-progress-short">progress saved 🐢</span>
        </p>
        <p class="dw-reassure-text">This isn't a test — I'm just finding the right place to start your map. 🌊</p>

        {{-- Question card --}}
        <div class="dw-card" wire:key="item-{{ $itemNumber }}">
            <p class="dw-prompt">{!! \App\Support\MathGlyphs::render($prompt) !!}</p>
            <div class="dw-options">
                @foreach ($options as $index => $optionText)
                    <button
                        type="button"
                        class="dw-option"
                        wire:click="choose({{ $index }})"
                        wire:loading.attr="disabled"
                    >{!! \App\Support\MathGlyphs::render((string) $optionText) !!}</button>
                @endforeach
            </div>
            <p class="dw-checking" wire:loading wire:target="choose">Checking your answer… 🐢</p>
            <x-scroll-more-hint label="More answers below" />
        </div>
    @endif
</div>
</div>
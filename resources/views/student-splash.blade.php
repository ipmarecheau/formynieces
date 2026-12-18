<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{{ $isFirstDay ? 'Welcome aboard!' : 'Welcome back aboard!' }} ⛵ {{ config('app.name', 'SmoothSeas') }}</title>
    <x-brand.head />
    <style>
        body { display: flex; flex-direction: column; align-items: center; justify-content: center; justify-content: safe center; padding: 1rem; min-height: 100vh; min-height: 100dvh; }
        .splash { position: relative; z-index: 2; max-width: 560px; width: 100%; text-align: center; }
        .splash-flags { font-size: 1.8rem; letter-spacing: 8px; margin-bottom: 0.6rem; }

        .splash-hero {
            background: linear-gradient(135deg, #0e7490 0%, #0d9488 55%, #0e4d6e 100%);
            border: 1.5px solid var(--ss-border);
            border-radius: 26px; padding: 2rem 1.75rem; color: var(--ss-foam);
            position: relative; overflow: hidden;
            box-shadow: 0 18px 44px rgba(0,0,0,0.4);
        }
        .splash-hero::before { content: '⚓'; position: absolute; left: 1.1rem; top: 0.5rem; font-size: 2.4rem; opacity: 0.16; }
        .splash-hero::after  { content: '🧭'; position: absolute; right: 1.1rem; bottom: 0.6rem; font-size: 3.2rem; opacity: 0.16; }
        .splash-title { font-family: var(--ss-font-head); font-size: 2rem; margin: 0 0 0.4rem; line-height: 1.15; }
        .splash-name { color: var(--ss-gold); }
        .splash-sub { font-size: 0.98rem; opacity: 0.94; margin: 0; }

        .splash-streaks { display: flex; flex-direction: column; gap: 12px; margin: 1.5rem 0 2rem; }
        .streak {
            display: flex; align-items: center; justify-content: center; gap: 10px;
            background: var(--ss-card); border: 1.5px solid var(--ss-border);
            border-radius: 999px; padding: 12px 22px; backdrop-filter: blur(8px);
            font-weight: 800; font-size: 1rem; color: var(--ss-gold);
        }
        .streak-emoji { font-size: 1.3rem; }
        .streak-login   { color: var(--ss-cyan); }
        .streak-mastery { color: var(--ss-gold); }
        .streak-pace    { color: #6ee7b7; }

        .splash-hint { display: block; margin-top: 0.9rem; font-size: 0.9rem; color: var(--ss-muted); font-weight: 700; }
        /* Week-sim audit W9: the one button stays in reach on a short phone, pinned to the bottom. */
        .splash-cta { position: sticky; bottom: 0; z-index: 3; padding: 12px 0 calc(10px + env(safe-area-inset-bottom));
            background: linear-gradient(rgba(6,24,46,0), rgba(6,24,46,0.92) 35%); }
        .splash-cta .ss-btn { min-height: 52px; }
        @media (max-height: 700px) {
            .splash-flags { display: none; }
            .splash-hero { padding: 1.1rem 1.1rem; border-radius: 20px; }
            .splash-title { font-size: 1.55rem; }
            .splash-streaks { margin: 1rem 0; }
            .splash .wc { margin: .6rem 0 .8rem; }
            .splash .wc-chest { width: 140px; height: 118px; }
        }
    </style>
    <x-mobile-base />
</head>
<body class="ss-body">

<x-brand.sea />

<main class="splash">

    <div class="splash-flags">🎉 ⛵ 🌊 ⛵ 🎉</div>

    <div class="splash-hero">
        <h1 class="splash-title">
            {{ $isFirstDay ? 'Welcome aboard' : 'Welcome back aboard' }}, <span class="splash-name">{{ explode(' ', $user->name)[0] }}</span>! ⛵
        </h1>
        @if ($isFirstVisit)
        <p class="splash-sub" data-testid="first-stop">Your voyage starts today{{ $firstStop ? ' — first stop: '.$firstStop['island'].', '.$firstStop['topic'] : '' }}! 🧭</p>
        @else
        <p class="splash-sub">Fair winds and a following sea{{ \App\Livewire\WelcomeChest::hasPrizesFor($user->id) ? " — you've got treasure waiting!" : '!' }} 🧭</p>
        @endif
    </div>

    {{-- Child-day audit: ONE streak (the Voyage streak), then a closed chest of everything earned. --}}
    @if ($voyageStreak > 0)
        <div class="splash-streaks">
            <span class="streak"><span class="streak-emoji">🔥</span> {{ $voyageStreak }} day Voyage streak</span>
        </div>
    @endif

    @if ($isFirstVisit)
        <div class="splash-cta">
            <a href="{{ route('student.voyage') }}" class="ss-btn">Start my voyage ⛵</a>
            <span class="splash-hint">Finish a lesson to fill your first treasure chest! 🌟</span>
        </div>
    @else
        <livewire:welcome-chest />

        <div class="splash-cta">
            <a href="{{ route('student.voyage') }}" class="ss-btn">Continue to my voyage ⛵</a>
            <span class="splash-hint">{{ $voyageStreak > 0 ? 'Keep your Voyage streak alive today! 🌟' : "Finish today's orders to start a Voyage streak! 🌟" }}</span>
        </div>
    @endif

</main>
@include('partials.help-button', ['placement' => 'docked']) {{-- W9: never floats over the pinned button --}}
</body>
</html>

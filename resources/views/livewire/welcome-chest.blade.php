<div class="wc">
    <style>
        .wc { display: flex; flex-direction: column; align-items: center; gap: 10px; margin: 1rem 0 1.6rem; width: 100%; max-width: 380px; }
        .wc-xp { display: flex; align-items: baseline; gap: 8px; background: rgba(12,36,64,0.85); border: 1.5px solid rgba(246,183,30,0.5);
            border-radius: 999px; padding: 8px 20px; color: #fde68a; font-family: 'Fredoka One', 'Fredoka', cursive; }
        .wc-xp-num { font-size: 2rem; line-height: 1; min-width: 3ch; text-align: right; font-variant-numeric: tabular-nums; }
        .wc-xp-label { font-size: 1rem; color: #f6d77a; }
        .wc-xp.is-growing { animation: wcGlow 1.6s ease both; }
        .wc-chest { background: none; border: none; padding: 0; cursor: pointer; width: 190px; height: 160px; }
        .wc-chest svg { width: 100%; height: 100%; overflow: visible; }
        .wc-chest:not([disabled]) svg { animation: wcWiggle 1.8s ease-in-out infinite; transform-origin: 50% 90%; }
        .wc-lid { transform-origin: 30px 70px; transition: transform .6s cubic-bezier(.3,1.4,.5,1); }
        .wc-chest.is-open .wc-lid { transform: rotate(-38deg) translate(-6px, -10px); }
        .wc-glow { opacity: 0; transition: opacity .5s .2s; }
        .wc-chest.is-open .wc-glow { opacity: 1; }
        .wc-tap { color: #cfe3f3; font-weight: 800; margin: 0; }
        .wc-prizes { list-style: none; padding: 0; margin: 0; width: 100%; display: flex; flex-direction: column; gap: 8px; }
        .wc-prizes li { display: flex; justify-content: space-between; gap: 10px; background: #12335a; border-radius: 14px; padding: 10px 14px;
            font-weight: 800; color: #e6f2fb; opacity: 0; animation: wcRise .45s cubic-bezier(.3,1.4,.5,1) forwards; }
        .wc-prizes li span:last-child { color: #fde68a; white-space: nowrap; }
        .wc-steady { color: #cfe3f3; font-weight: 700; text-align: center; margin: 0; }
        @keyframes wcWiggle { 0%, 100% { transform: rotate(0); } 8% { transform: rotate(-6deg); } 16% { transform: rotate(6deg); } 24% { transform: rotate(0); } }
        @keyframes wcRise { from { opacity: 0; transform: translateY(14px) scale(.9); } to { opacity: 1; transform: none; } }
        @keyframes wcGlow { 0% { box-shadow: 0 0 0 rgba(246,183,30,0); } 40% { box-shadow: 0 0 28px rgba(246,183,30,.75); transform: scale(1.08); } 100% { box-shadow: 0 0 0 rgba(246,183,30,0); transform: none; } }
        @media (prefers-reduced-motion: reduce) { .wc-chest svg, .wc-prizes li, .wc-xp.is-growing { animation: none; opacity: 1; } .wc-lid { transition: none; } }
    </style>

    {{-- The XP counter. An isolated Alpine element (nothing with wire:click inside it) that counts
         from the old total to the new one once the chest is open. --}}
    <div class="wc-xp {{ $opened && $xpAfter > $xpBefore ? 'is-growing' : '' }}" wire:key="wc-xp-{{ $opened ? 'open' : 'shut' }}"
         data-testid="xp-counter"
         x-data="{ n: {{ $xpBefore }}, to: {{ $xpAfter }} }"
         x-init="if (to > n) { const from = n, start = performance.now() + 500, dur = 1400;
                  const step = (t) => { const p = Math.min(1, Math.max(0, (t - start) / dur)); n = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
                  requestAnimationFrame(step); }">
        <span class="wc-xp-num" x-text="n.toLocaleString()">{{ number_format($opened ? $xpAfter : $xpBefore) }}</span>
        <span class="wc-xp-label">XP</span>
    </div>

    <button type="button" class="wc-chest {{ $opened ? 'is-open' : '' }}" wire:click="open" @disabled($opened)
            aria-label="{{ $opened ? 'Your opened treasure chest' : 'Tap to open your treasure chest' }}" data-testid="welcome-chest">
        <svg viewBox="0 0 200 160" aria-hidden="true">
            <g class="wc-glow">
                <circle cx="100" cy="72" r="58" fill="#fde68a" opacity=".35"/>
                <text x="70" y="40" font-size="20">✨</text><text x="118" y="30" font-size="16">⭐</text><text x="138" y="58" font-size="14">✨</text>
            </g>
            <rect x="30" y="78" width="140" height="70" rx="10" fill="#8a4b1f"/>
            <rect x="30" y="78" width="140" height="14" fill="#6b3712"/>
            <rect x="92" y="74" width="16" height="74" fill="#f6b71e"/>
            <rect x="30" y="118" width="140" height="8" fill="#6b3712"/>
            <g class="wc-lid">
                <path d="M30 78 Q30 40 100 40 Q170 40 170 78 Z" fill="#a85d27"/>
                <rect x="92" y="40" width="16" height="38" fill="#f6b71e"/>
                <rect x="94" y="70" width="12" height="14" rx="3" fill="#fde68a"/>
            </g>
        </svg>
    </button>

    @if (! $opened)
        <p class="wc-tap">Tap the chest to see your prizes!</p>
    @elseif ($prizes === [])
        <p class="wc-steady" data-testid="chest-empty">No new treasure since last time — your XP is holding steady. Finish a lesson or some practice to fill the next chest! 🐢</p>
    @else
        <ul class="wc-prizes" data-testid="chest-prizes">
            @foreach ($prizes as $i => $prize)
                <li style="animation-delay: {{ 0.15 + $i * 0.18 }}s">
                    <span>{{ $prize['reason'] }}{{ $prize['count'] > 1 ? ' ×'.$prize['count'] : '' }}</span>
                    <span>+{{ number_format($prize['points']) }} XP</span>
                </li>
            @endforeach
        </ul>
    @endif
</div>

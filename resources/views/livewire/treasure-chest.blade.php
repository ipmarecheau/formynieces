<div>
@if ($rewards !== [] && ! $closed)
    <style>
        .tc-overlay { position: fixed; inset: 0; z-index: 75; background: rgba(4,14,30,0.7); display: flex; align-items: center; justify-content: center; padding: 20px; animation: tcFade 0.25s ease both; }
        .tc-card { position: relative; width: 100%; max-width: 360px; max-height: 85vh; max-height: 85dvh; overflow-y: auto; overscroll-behavior: contain; background: #0c2440; border: 2px solid rgba(246,183,30,0.6); border-radius: 24px; padding: 22px 18px; text-align: center; color: #e6f2fb; font-family: 'Nunito', sans-serif; animation: tcPop 0.45s cubic-bezier(.3,1.5,.5,1) both; }
        .tc-title { font-family: 'Fredoka One', cursive; font-weight: 400; color: #fde68a; font-size: 1.4rem; margin: 0 0 6px; }
        .tc-chest { display: block; margin: 8px auto; background: none; border: none; font-size: 96px; line-height: 1; cursor: pointer; animation: tcWiggle 1.6s ease-in-out infinite; }
        .tc-note { color: #93b2cc; font-size: 0.95rem; margin: 0; }
        .tc-xp { font-family: 'Fredoka One', cursive; font-size: 2.4rem; color: #fde68a; margin: 4px 0 10px; animation: tcPop 0.5s cubic-bezier(.3,1.5,.5,1) both; }
        .tc-list { list-style: none; padding: 0; margin: 0 0 16px; display: flex; flex-direction: column; gap: 6px; text-align: left; }
        .tc-list li { display: flex; justify-content: space-between; gap: 10px; background: #12335a; border-radius: 12px; padding: 9px 12px; font-weight: 700; font-size: 0.95rem; }
        .tc-list span:last-child { color: #fde68a; white-space: nowrap; }
        .tc-x { position: absolute; top: 6px; right: 6px; width: 44px; height: 44px; border: none; border-radius: 50%; background: rgba(255,255,255,0.08); color: #cfe3f3; font-size: 24px; line-height: 1; cursor: pointer; }
        .tc-x:focus-visible, .tc-chest:focus-visible, .tc-btn:focus-visible { outline: 3px solid #fde68a; outline-offset: 3px; }
        .tc-btn { min-height: 50px; border: none; border-radius: 999px; padding: 0 32px; background: linear-gradient(135deg,#f97316,#f6b71e); color: #fff; font-family: 'Fredoka One', cursive; font-size: 1.05rem; cursor: pointer; }
        @keyframes tcFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes tcPop { from { opacity: 0; transform: scale(0.7); } to { opacity: 1; transform: none; } }
        @keyframes tcWiggle { 0%, 100% { transform: rotate(0); } 10% { transform: rotate(-8deg); } 20% { transform: rotate(8deg); } 30% { transform: rotate(0); } }
        @media (prefers-reduced-motion: reduce) { .tc-overlay, .tc-card, .tc-chest, .tc-xp { animation: none; } }
        /* Smallest phone (320×453): slimmer bars, headings and padding; reading text, 44px taps and map markers keep their size. */
        @media (max-width: 360px) {
            .tc-card { padding: 14px; border-radius: 18px; }
            .tc-title { font-size: 1.1rem; }
            .tc-chest { font-size: 68px; }
        }
    </style>
    {{-- Week-sim audit W9: focus moves onto the chest's button; ✕ or Escape closes it (unopened
         rewards wait for the next chest). An isolated, empty Alpine element does this, so no x-data
         wraps the wire:click buttons (see the Alpine-wrapper note in the project memory). --}}
    <div hidden x-data wire:key="tc-focus-{{ $opened ? 'open' : 'shut' }}"
         x-init="$nextTick(() => document.querySelector('.tc-card [data-tc-focus]')?.focus())"
         @keydown.escape.window="$wire.close()"></div>
    <div class="tc-overlay" role="dialog" aria-modal="true" aria-label="A treasure chest">
        <div class="tc-card">
            <button type="button" class="tc-x" wire:click="close" aria-label="Close the treasure chest">✕</button>
            @if (! $opened)
                <h2 class="tc-title">You earned a treasure chest!</h2>
                <button type="button" class="tc-chest" wire:click="open" aria-label="Open the treasure chest" data-tc-focus><x-chest-art :size="120" /></button>
                <p class="tc-note">Tap the chest to open it.</p>
            @else
                <h2 class="tc-title">Treasure! 🎉</h2>
                <p class="tc-xp">+{{ $total }} XP</p>
                <ul class="tc-list">
                    @foreach ($this->grouped() as $reward)
                        <li><span>{{ $reward['reason'] }}{{ $reward['count'] > 1 ? ' ×'.$reward['count'] : '' }}</span><span>+{{ $reward['points'] }} XP</span></li>
                    @endforeach
                </ul>
                <button type="button" class="tc-btn" wire:click="close" data-tc-focus>Yay! ⛵</button>
            @endif
        </div>
    </div>
@endif
</div>

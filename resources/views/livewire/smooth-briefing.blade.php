<div>
@if ($show)
    @php($today = $this->todayTasks())
    @php($week = $this->week())
    {{-- Week topics already listed as today's jobs aren't repeated. --}}
    @php($week['topics'] = array_values(array_filter($week['topics'], fn ($topic) => ! in_array('Sail the map: '.$topic, $today, true))))
    <style>
        .sb-overlay { position: fixed; inset: 0; z-index: 2147483600; /* above the Help button */ background: rgba(4,14,30,0.72); display: flex; align-items: center; justify-content: center; padding: 16px; overflow: hidden; animation: sbFade 0.3s ease both; }
        .sb-stage { position: relative; width: 100%; max-width: 440px; max-height: calc(100vh - 32px); max-height: min(calc(100dvh - 32px), 85dvh); display: flex; flex-direction: column; align-items: center; }
        .sb-smooth { width: min(190px, 40vw); flex: none; height: auto; filter: drop-shadow(0 14px 22px rgba(0,0,0,0.5)); animation: sbSailIn 1.4s cubic-bezier(.2,.9,.3,1.05) both, sbBob 2.6s ease-in-out 1.4s infinite; position: relative; z-index: 2; margin-bottom: -18px; }
        .sb-card { width: 100%; flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; background: #fff; color: #0b1b24; border-radius: 22px; padding: 20px 16px 14px; box-shadow: 0 24px 50px -16px rgba(0,0,0,0.7); animation: sbCard 0.5s ease 1s both; font-family: 'Nunito', system-ui, sans-serif; }
        .sb-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
        /* A fade pinned to the bottom of the list while there is more below (week-sim audit W9). */
        .sb-scroll::after { content: ''; position: sticky; bottom: 0; display: block; height: 26px; background: linear-gradient(rgba(255,255,255,0), #fff); pointer-events: none; }
        .sb-hi { font-family: 'Fredoka One', cursive; font-weight: 400; font-size: 1.45rem; color: #0e7490; margin: 0 0 10px; text-align: center; }
        .sb-h { font-weight: 900; font-size: 1rem; color: #6b4e12; margin: 12px 0 6px; }
        .sb-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .sb-list li { display: flex; gap: 8px; align-items: flex-start; background: #f2f8fb; border-radius: 12px; padding: 9px 11px; font-weight: 800; font-size: 0.98rem; line-height: 1.3; }
        .sb-list li span { flex: none; }
        .sb-week { background: #fff7e6; border-radius: 12px; padding: 10px 12px; font-weight: 800; }
        .sb-week small { display: block; font-weight: 700; color: #5b4a22; margin-top: 3px; }
        .sb-find { display: flex; gap: 10px; align-items: center; background: #0c2440; color: #fde68a; border-radius: 14px; padding: 10px 12px; margin: 10px 0; font-weight: 800; line-height: 1.3; }
        .sb-find span { font-size: 1.5rem; flex: none; }
        .sb-go { flex: none; margin-top: 10px; display: block; width: 100%; min-height: 54px; border: none; border-radius: 999px; background: linear-gradient(135deg,#f97316,#f6b71e); color: #fff; font-family: 'Fredoka One', cursive; font-size: 1.15rem; cursor: pointer; }
        .sb-leaving .sb-smooth { animation: sbSailOut 0.7s ease-in both; }
        .sb-leaving .sb-card { animation: sbCardOut 0.4s ease-in both; }
        @keyframes sbFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes sbSailIn { 0% { transform: translateX(-120vw) rotate(-12deg); } 70% { transform: translateX(16px) rotate(5deg); } 100% { transform: none; } }
        @keyframes sbBob { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-8px) rotate(-2deg); } }
        @keyframes sbCard { from { opacity: 0; transform: translateY(24px) scale(0.96); } to { opacity: 1; transform: none; } }
        @keyframes sbSailOut { to { transform: translate(-40vw, 60vh) scale(0.2); opacity: 0; } }
        @keyframes sbCardOut { to { opacity: 0; transform: translateY(30px); } }
        /* Week-sim audit W9: on phones the briefing is a bottom sheet — the turtle shrinks, the list
           scrolls inside the card and the one button stays pinned at the bottom. */
        @media (max-width: 600px) {
            .sb-overlay { align-items: flex-end; padding: 0; }
            .sb-stage { max-width: none; max-height: 85vh; max-height: 85dvh; }
            .sb-card { border-radius: 22px 22px 0 0; padding-bottom: calc(14px + env(safe-area-inset-bottom)); }
        }
        @media (max-height: 700px) { .sb-smooth { width: min(104px, 28vw); margin-bottom: -12px; } .sb-find { padding: 8px 10px; font-size: .92rem; } }
        @media (max-height: 560px) { .sb-smooth { display: none; } }
        @media (prefers-reduced-motion: reduce) { .sb-overlay, .sb-smooth, .sb-card, .sb-leaving .sb-smooth, .sb-leaving .sb-card { animation: none !important; } }
    </style>
    {{-- The sail-off runs in an isolated Alpine island with no wire:click inside it, then hands
         over to Livewire (see the Alpine-wrapper note in the project memory). --}}
    {{-- CO-32: focus stays inside the briefing (x-trap) and starts on its one button. --}}
    <div class="sb-overlay" role="dialog" aria-modal="true" aria-label="Smooth's orders for today" x-data="{ leaving: false }" :class="leaving && 'sb-leaving'"
         x-trap.noscroll="! leaving" x-init="$nextTick(() => $refs.go && $refs.go.focus())">
        <div class="sb-stage">
            <img class="sb-smooth" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="Smooth the turtle, cheering">
            <div class="sb-card">
                <div class="sb-scroll">
                <h2 class="sb-hi">Ahoy, {{ auth()->user()->displayName() }}!</h2>

                <h3 class="sb-h">Today's orders</h3>
                @if ($today === [])
                    <p class="sb-week">Nothing left for today. You're a star! 🎉</p>
                @else
                    <ul class="sb-list">
                        @foreach ($today as $task)
                            <li><x-orders-icon name="anchor" />{{ $task }}</li>
                        @endforeach
                    </ul>
                @endif

                @if ($week['goal'] > 0)
                    <h3 class="sb-h">This week</h3>
                    <div class="sb-week">
                        {{ $week['done'] }} of {{ $week['goal'] }} {{ $week['goal'] === 1 ? 'level' : 'levels' }} done
                        @if ($week['topics'] !== [])
                            <small>Still to sail: {{ implode(' · ', $week['topics']) }}</small>
                        @endif
                    </div>
                @endif

                <div class="sb-find"><x-orders-icon name="scroll" :size="26" />You can always find me in Captain's Orders. I'll wave from there to remind you!</div>
                </div> {{-- end sb-scroll --}}
                <button type="button" class="sb-go" x-ref="go" @click="leaving = true; setTimeout(() => $wire.dismiss(), 650)">Aye aye, Smooth! ⛵</button>
            </div>
        </div>
    </div>
@endif
</div>

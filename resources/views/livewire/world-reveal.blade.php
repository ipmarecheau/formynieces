<div>
    @include('livewire.partials.ov-styles')
    <style>
        /* OV-06 — the world reveal: clouds part, the sun rises, islands pop up, then the title.
           Plays once. Every element's base style is its finished frame (OV-07). */
        .wr-stage { position: relative; width: 100%; max-width: 380px; height: 420px; height: min(420px, 58vh); height: min(420px, 58dvh); min-height: 260px; margin: 0 auto; border-radius: 24px; overflow: hidden;
                    background: linear-gradient(180deg, #ffb46b 0%, #ffd9a0 38%, #7dd3e8 56%, #1b7fa6 100%); }
        .wr-sun { position: absolute; left: 50%; top: 150px; width: 110px; height: 110px; margin-left: -55px; border-radius: 999px;
                  background: radial-gradient(circle, #fff7d1 0%, #ffe08a 60%, rgba(255,224,138,0) 72%); animation: wr-sun 1.6s ease-out 0.4s both; }
        .wr-isle { position: absolute; bottom: var(--b); left: var(--l); width: var(--w); height: calc(var(--w) * 0.34); border-radius: 50% 50% 46% 46%;
                   background: #3f9e57; box-shadow: inset 0 -6px 0 #2f7d43; animation: wr-pop 0.55s cubic-bezier(.3,1.6,.5,1) var(--d) both; }
        .wr-isle::after { content: ''; position: absolute; left: 10%; right: 10%; bottom: -6px; height: 8px; border-radius: 50%; background: #ecd28c; }
        .wr-cloud { position: absolute; top: 0; bottom: 0; width: 62%; background: radial-gradient(circle at 70% 40%, #ffffff 0 38%, #f1f5f9 60%, #e2e8f0 100%);
                    opacity: 0; pointer-events: none; }
        .wr-cloud-l { left: -10%; border-radius: 0 60% 60% 0 / 0 50% 50% 0; animation: wr-cloud-l 1.3s ease-in both; }
        .wr-cloud-r { right: -10%; border-radius: 60% 0 0 60% / 50% 0 0 50%; animation: wr-cloud-r 1.3s ease-in both; }
        .wr-spark { position: absolute; font-size: 18px; opacity: 0; animation: wr-spark 1.4s ease-out var(--d) both; }
        .wr-title { position: absolute; left: 0; right: 0; top: 22px; color: #3b1d06; animation: wr-rise 0.7s ease-out 2.4s both; }
        .wr-title small { display: block; font-weight: 800; font-size: 0.95rem; }
        .wr-title strong { font-family: 'Fredoka One', cursive; font-size: 2rem; display: block; }
        .wr-smooth { position: absolute; left: 50%; bottom: 8px; width: 124px; margin-left: -62px; animation: wr-rise 0.7s ease-out 2.8s both; }
        .wr-go { animation: wr-rise 0.6s ease-out 3.2s both; }
        @keyframes wr-cloud-l { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateX(-90%); } }
        @keyframes wr-cloud-r { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateX(90%); } }
        @keyframes wr-sun { from { transform: translateY(70px) scale(0.8); opacity: 0.3; } to { transform: none; opacity: 1; } }
        @keyframes wr-pop { from { transform: scale(0) translateY(20px); opacity: 0; } to { transform: none; opacity: 1; } }
        @keyframes wr-spark { 0% { opacity: 0; transform: scale(0.4); } 40% { opacity: 1; } 100% { opacity: 0; transform: scale(1.3) translateY(-12px); } }
        @keyframes wr-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
            .wr-sun, .wr-isle, .wr-cloud, .wr-spark, .wr-title, .wr-smooth, .wr-go { animation: none !important; }
        }

        .wr-notif { display: flex; gap: 10px; align-items: flex-start; text-align: left; background: rgba(255,255,255,0.95); color: #0f3d5e; border-radius: 16px; padding: 12px 14px; max-width: 340px; box-shadow: 0 10px 24px rgba(0,0,0,0.3); }
        .wr-notif img { width: 36px; height: 36px; border-radius: 10px; background: #073047; }
        .wr-notif b { display: block; font-size: 0.85rem; }
        .wr-notif span { font-size: 0.92rem; font-weight: 600; }
        .wr-times { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; max-width: 340px; }
        .wr-skip { min-height: 44px; min-width: 44px; padding: 0 16px; background: none; border: none; color: #93b2cc; font-weight: 700; text-decoration: underline; cursor: pointer; }
        .wr-chest { font-size: 88px; line-height: 1; background: none; border: none; cursor: pointer; }
        .wr-xp { font-family: 'Fredoka One', cursive; font-size: 2.4rem; color: #fde68a; animation: wr-rise 0.5s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .wr-xp { animation: none !important; } }
    </style>

    <div class="ov-wrap">
        @if ($step === 0)
            <div class="ov-card" wire:key="wr-reveal">
                <div class="wr-stage" role="img" aria-label="The Smooth Seas: islands rising from the sea at sunrise">
                    <div class="wr-sun"></div>
                    @foreach ([['8%', '30%', 78, '1.4s'], ['62%', '34%', 70, '1.6s'], ['30%', '24%', 96, '1.8s'], ['70%', '18%', 64, '2.0s'], ['14%', '14%', 60, '2.2s']] as [$left, $bottom, $w, $delay])
                        <div class="wr-isle" style="--l: {{ $left }}; --b: {{ $bottom }}; --w: {{ $w }}px; --d: {{ $delay }}"></div>
                    @endforeach
                    @foreach ([['20%', '40%', '1.5s'], ['76%', '46%', '1.9s'], ['48%', '30%', '2.2s']] as [$left, $top, $delay])
                        <span class="wr-spark" style="left: {{ $left }}; top: {{ $top }}; --d: {{ $delay }}">✨</span>
                    @endforeach
                    <div class="wr-title"><small>{{ $this->displayName() }}, welcome to</small><strong>The Smooth Seas</strong></div>
                    <img class="wr-smooth" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="Smooth cheering">
                    <div class="wr-cloud wr-cloud-l"></div>
                    <div class="wr-cloud wr-cloud-r"></div>
                </div>
                <button type="button" class="ov-btn wr-go" wire:click="showMap">Explore my world →</button>
            </div>

        @elseif ($step === 1)
            <div class="ov-card" wire:key="wr-map">
                <h1 class="ov-title">Your voyage, {{ $this->displayName() }}</h1>
                <x-voyage-chart :drawn="4" :named="true" :boat-name="auth()->user()->boat_name ?? 'Your boat'" :boat-colour="auth()->user()->boat_colour" />
                <div class="ov-bubble">{{ auth()->user()->boat_name ?? 'Your boat' }} is moored at {{ \App\Support\VoyageChart::islandName(0) }}. Every island holds a few levels, and Crystal Peak is SEA day!</div>
                <button type="button" class="ov-btn" wire:click="toReminder">Next →</button>
            </div>

        @elseif ($step === 2)
            <div class="ov-card" wire:key="wr-reminder">
                <img class="ov-smooth ov-smooth-sm" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="">
                <h1 class="ov-title">When should I call you aboard?</h1>
                <p class="ov-note">Each day I'll send a little nudge like this:</p>
                <div class="wr-notif" aria-label="A sample reminder">
                    <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="">
                    <div><b>SmoothSeas</b><span>Ahoy {{ $this->displayName() }}! Your next island is waiting. 🐢</span></div>
                </div>
                <div class="wr-times">
                    @foreach (\App\Livewire\WorldReveal::REMINDER_TIMES as $value => $label)
                        <button type="button" class="ov-choice" wire:click="chooseReminder('{{ $value }}')">{{ $label }}</button>
                    @endforeach
                </div>
                <button type="button" class="wr-skip" wire:click="skipReminder">Not now</button>
            </div>

        @else
            <div class="ov-card" wire:key="wr-chest">
                @if (! $chestOpened)
                    <h1 class="ov-title">A treasure chest for your first day!</h1>
                    <button type="button" class="wr-chest" wire:click="openChest" aria-label="Open the treasure chest"><x-chest-art :size="120" /></button>
                    <p class="ov-note">Tap the chest to open it.</p>
                @else
                    <h1 class="ov-title">Treasure!</h1>
                    <p class="wr-xp">+50 XP</p>
                    <div class="ov-bubble">That's your first treasure, {{ $this->displayName() }}. Let's sail to your first island!</div>
                    {{-- OV-09: straight onto the Voyage map. --}}
                    <a href="{{ route('student.voyage') }}" class="ov-btn">Set sail →</a>
                @endif
            </div>
        @endif
    </div>
</div>

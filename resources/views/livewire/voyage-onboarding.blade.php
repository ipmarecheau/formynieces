<div>
    @include('livewire.partials.ov-styles')
    <style>
        /* The wizard's progress: a little boat sailing across the top. */
        .wz-sea { position: relative; height: 34px; margin: 0 auto 14px; max-width: 340px; width: calc(100% - 24px); }
        .wz-sea::before { content: ''; position: absolute; left: 0; right: 0; top: 23px; height: 2px; background: rgba(191,230,255,0.25); }
        .wz-stop { position: absolute; top: 18px; width: 12px; height: 12px; margin-left: -6px; border-radius: 999px; background: #0c2440; border: 2px solid rgba(191,230,255,0.5); }
        .wz-stop.is-done { background: #fde68a; border-color: #fde68a; }
        .wz-boat { position: absolute; top: 0; font-size: 24px; transform: translateX(-50%); transition: left 0.6s cubic-bezier(.3,1.4,.5,1); animation: wz-bob 2.4s ease-in-out infinite; }
        .wz-top { display: flex; justify-content: space-between; align-items: center; max-width: 360px; margin: 0 auto 4px; min-height: 28px; }
        .wz-later { min-height: 44px; background: none; border: none; color: #bfe6ff; font-weight: 800; font-size: 1rem; text-decoration: underline; cursor: pointer; padding: 6px 12px; }
        a.wz-back { display: inline-flex; align-items: center; text-decoration: none; }
        .wz-back { min-height: 44px; min-width: 64px; margin-left: -10px; background: none; border: none; color: #93b2cc; font-weight: 800; cursor: pointer; padding: 0 10px; font-size: 1rem; text-align: left; }
        .wz-signin { display: inline-flex; align-items: center; min-height: 44px; padding: 0 8px; color: #fde68a; font-weight: 800; }
        .wz-step { color: #93b2cc; font-weight: 700; font-size: 0.85rem; }
        .wz-say { display: flex; align-items: flex-end; gap: 10px; text-align: left; width: 100%; max-width: 380px; }
        .wz-say img { width: 84px; height: 84px; object-fit: contain; flex: none; animation: wz-bob 2.8s ease-in-out infinite; }
        .wz-say .ov-bubble { position: relative; flex: 1; }
        .wz-say .ov-bubble::before { content: ''; position: absolute; left: -8px; bottom: 16px; border: 8px solid transparent; border-right-color: #fff; border-left: 0; }
        .wz-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 100%; max-width: 340px; }
        .wz-tile { background: #0c2440; border: 2px solid rgba(34,211,238,0.45); color: #fff; border-radius: 18px; padding: 18px 6px; font-size: 1.15rem; font-weight: 900; cursor: pointer; }
        .wz-boatpic { animation: wz-bob 2.2s ease-in-out infinite; }
        .wz-dots { display: flex; gap: 14px; justify-content: center; margin: 4px 0 2px; }
        .wz-dot { width: 18px; height: 18px; border-radius: 999px; border: 2px solid #fde68a; }
        .wz-dot.is-on { background: #fde68a; }
        .wz-shake { animation: wz-shake 0.4s; }
        .wz-keys { display: grid; grid-template-columns: repeat(3, 72px); gap: 12px; justify-content: center; }
        /* Week-sim audit W9: the whole keypad fits a 568px-tall phone without scrolling mid-PIN. */
        @media (max-width: 360px), (max-height: 640px) {
            .wz-say img { width: 52px; height: 52px; }
            .wz-say { gap: 8px; }
            .wz-tile { padding: 14px 4px; font-size: 1.05rem; }
            .wz-boatpic svg { width: 84px; }
            .wz-top { min-height: 0; }
            .wz-pass-top { padding: 10px 12px; font-size: .9rem; }
            .wz-pass-body, .wz-pass-login { padding: 10px 12px; gap: 8px; }
            .wz-pass-body small, .wz-pass-login small { font-size: .8rem; }
        }
        @media (max-height: 700px) {
            .wz-keys { gap: 8px; }
            .wz-key { height: 52px; }
            .wz-say img { width: 60px; height: 60px; }
            .wz-sea { margin-bottom: 6px; }
            .wz-pass-login b { font-size: 1.45rem; }
            .wz-keep li { padding: 7px 10px; font-size: .9rem; }
        }
        .wz-key { height: 64px; border-radius: 18px; border: 2px solid rgba(34,211,238,0.4); background: #0c2440; color: #fff; font-size: 1.6rem; font-weight: 900; cursor: pointer; }
        .wz-key:active { transform: scale(0.94); background: #134063; }
        .wz-key-blank { visibility: hidden; }
        .wz-pass { width: 100%; max-width: 340px; background: #fff7e6; color: #3b2a08; border-radius: 20px; text-align: left; overflow: hidden; box-shadow: 0 14px 30px rgba(0,0,0,0.35); animation: wz-pop 0.6s cubic-bezier(.3,1.5,.5,1) both; }
        .wz-pass-top { background: #f6b71e; padding: 12px 16px; font-weight: 900; letter-spacing: 0.02em; display: flex; justify-content: space-between; }
        .wz-pass-body { padding: 14px 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; border-bottom: 2px dashed #e7cf98; }
        .wz-pass-body small { display: block; font-size: 0.75rem; font-weight: 800; color: #8a6a24; }
        .wz-pass-body span { font-weight: 900; font-size: 1rem; }
        .wz-pass-login { padding: 14px 16px; display: grid; grid-template-columns: 1.4fr 1fr; gap: 10px; text-align: center; }
        .wz-pass-login small { display: block; font-weight: 800; color: #8a6a24; font-size: 0.8rem; }
        .wz-pass-login b { font-size: 1.7rem; letter-spacing: 0.02em; overflow-wrap: anywhere; }
        .wz-pass-login .wz-pin { letter-spacing: 0.18em; }
        .wz-keep { list-style: none; padding: 0; margin: 0; width: 100%; max-width: 340px; display: flex; flex-direction: column; gap: 8px; text-align: left; }
        .wz-keep li { display: flex; gap: 10px; align-items: flex-start; background: rgba(12,36,64,0.85); border: 1.5px solid rgba(191,230,255,0.25); border-radius: 14px; padding: 9px 12px; font-weight: 700; font-size: 0.95rem; line-height: 1.35; }
        .wz-keep span { flex: none; font-size: 1.15rem; }
        @keyframes wz-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .wz-boat { animation-name: wz-boat-bob; }
        @keyframes wz-boat-bob { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-4px); } }
        @keyframes wz-shake { 0%, 100% { transform: none; } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
        @keyframes wz-pop { from { transform: scale(0.6) rotate(-4deg); opacity: 0; } to { transform: none; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) {
            .wz-boat, .wz-say img, .wz-boatpic, .wz-pass, .wz-shake { animation: none !important; transition: none !important; }
        }
    </style>

    @php
        $stages = $this->stages();
        $at = array_search($stage, $stages, true);
        $smooth = asset('images/voyage/companion/smooth.webp');
        $canGoBack = $at > 0 && ! in_array($stage, ['pass', 'chart'], true) && ! ($username !== '' && $stage === 'chart');
    @endphp

    <div class="ov-wrap">
        {{-- CS-23: each new step starts at the top (an isolated Alpine element, nothing clickable inside). --}}
        <span x-data x-init="window.scrollTo(0, 0)" wire:key="wz-top-{{ $stage }}" hidden></span>
        <div class="wz-top">
            @if ($canGoBack)
                <button type="button" class="wz-back" wire:click="back">← Back</button>
            @elseif ($at === 0 && auth()->guest())
                {{-- CS-22: step 1 goes back to "student or parent?" --}}
                <a class="wz-back" href="{{ route('signup.start') }}">← Back</a>
            @else
                <span></span>
            @endif
            <span class="wz-step">Step {{ $at + 1 }} of {{ count($stages) }}</span>
        </div>
        {{-- CS-22: one stop per step; the boat sails from stop to stop. --}}
        <div class="wz-sea" aria-hidden="true">
            @foreach ($stages as $i => $s)
                <span class="wz-stop{{ $i <= $at ? ' is-done' : '' }}" style="left: {{ count($stages) > 1 ? round($i / (count($stages) - 1) * 100, 2) : 0 }}%"></span>
            @endforeach
            <span class="wz-boat" style="left: {{ $this->progress() }}%">⛵</span>
        </div>

        @if ($reaction !== '')
            <p class="ov-reaction" wire:key="reaction-{{ $stage }}">🐢 {{ $reaction }}</p>
        @endif

        @if ($stage === 'name')
            <div class="ov-card" wire:key="wz-name">
                <img class="ov-smooth" src="{{ $smooth }}" alt="Smooth the turtle, waving">
                <div class="ov-bubble">Ahoy! I'm Smooth, your first mate on the Smooth Seas. What should I call you?</div>
                <form wire:submit="saveName" class="ov-form">
                    <label for="ov-name" class="ov-label">My name is</label>
                    <input id="ov-name" type="text" wire:model="preferredName" maxlength="40" class="ov-input" autocomplete="given-name" placeholder="Your first name" autofocus>
                    @error('preferredName') <p class="ov-error">{{ $message }}</p> @enderror
                    <button type="submit" class="ov-btn">That's me →</button>
                </form>
                @guest
                    <p class="ov-note">Already sailing with us? <a href="{{ route('student.login') }}" class="wz-signin">Sign in</a></p>
                @endguest
            </div>

        @elseif ($stage === 'class')
            <div class="ov-card" wire:key="wz-class">
                <div class="wz-say"><img src="{{ $smooth }}" alt=""><div class="ov-bubble">Which class are you in, {{ $preferredName }}?</div></div>
                <div class="wz-tiles">
                    @foreach (\App\Livewire\VoyageOnboarding::CLASSES as $value => $class)
                        <button type="button" class="wz-tile" wire:click="chooseClass({{ $value }})">{{ $class['label'] }}</button>
                    @endforeach
                </div>
            </div>

        @elseif ($stage === 'boat')
            <div class="ov-card" wire:key="wz-boat">
                <div class="wz-say"><img src="{{ $smooth }}" alt=""><div class="ov-bubble">Every sailor needs a boat! What will you call yours, and what colour should it be?</div></div>
                <div class="ov-boat-preview wz-boatpic" aria-hidden="true">
                    <svg viewBox="0 0 60 44" width="110"><path d="M4 28 h52 l-9 12 h-34 z" fill="{{ \App\Support\VoyageChart::boatHex($boatColour) }}" stroke="#e6f2fb" stroke-width="2"/><path d="M30 26 V3 L50 23 Z" fill="#ffffff"/></svg>
                </div>
                <form wire:submit="saveBoat" class="ov-form">
                    <label for="ov-boat" class="ov-label">Boat name</label>
                    <input id="ov-boat" type="text" wire:model="boatName" maxlength="40" placeholder="e.g. Sea Star" class="ov-input" autocomplete="off">
                    @error('boatName') <p class="ov-error">{{ $message }}</p> @enderror
                    <div class="ov-swatches" role="radiogroup" aria-label="Boat colour">
                        @foreach (\App\Support\VoyageChart::BOAT_COLOURS as $key => $hex)
                            <button type="button" role="radio" aria-checked="{{ $boatColour === $key ? 'true' : 'false' }}" aria-label="{{ ucfirst($key) }}"
                                    wire:click="chooseColour('{{ $key }}')" @class(['ov-swatch', 'is-on' => $boatColour === $key]) style="background: {{ $hex }}"></button>
                        @endforeach
                    </div>
                    <button type="submit" class="ov-btn">Launch my boat →</button>
                </form>
            </div>

        @elseif ($stage === 'likes')
            <div class="ov-card" wire:key="wz-likes">
                <div class="wz-say"><img src="{{ $smooth }}" alt=""><div class="ov-bubble">Which do you like more?</div></div>
                <div class="ov-choices">
                    @foreach (\App\Livewire\VoyageOnboarding::LIKES as $key => $choice)
                        <button type="button" class="ov-choice" wire:click="answerLikes('{{ $key }}')">{{ $choice['label'] }}</button>
                    @endforeach
                </div>
            </div>

        @elseif ($stage === 'feel')
            <div class="ov-card" wire:key="wz-feel">
                <div class="wz-say"><img src="{{ $smooth }}" alt=""><div class="ov-bubble">How does maths feel?</div></div>
                <div class="ov-choices">
                    @foreach (\App\Livewire\VoyageOnboarding::MATHS_FEELS as $key => $choice)
                        <button type="button" class="ov-choice" wire:click="answerMathsFeel('{{ $key }}')">{{ $choice['label'] }}</button>
                    @endforeach
                </div>
                <p class="ov-note">There's no wrong answer. It just helps me help you.</p>
            </div>

        @elseif ($stage === 'pin')
            <div class="ov-card" wire:key="wz-pin">
                <div class="wz-say"><img src="{{ $smooth }}" alt=""><div class="ov-bubble">Make a secret 4-number code. It's how you get back on board!</div></div>
                {{-- The keypad lives in its own Alpine island (no wire:click inside it); it hands
                     the code to Livewire only once both entries match. --}}
                <div x-data="{ first: '', code: '', again: false, wrong: false,
                        press(d) { if (this.code.length < 4) { this.code += d; } if (this.code.length === 4) { this.done(); } },
                        del() { this.code = this.code.slice(0, -1); },
                        done() {
                            if (! this.again) { this.first = this.code; this.code = ''; this.again = true; return; }
                            if (this.code === this.first) { $wire.savePin(this.code); return; }
                            this.wrong = true; this.first = ''; this.code = ''; this.again = false;
                            setTimeout(() => this.wrong = false, 450);
                        } }" style="display:flex;flex-direction:column;gap:12px;align-items:center;">
                    <p class="ov-label" style="text-align:center" x-text="wrong ? 'Those did not match. Try again!' : (again ? 'Type it again to check' : 'Tap your 4 numbers')"></p>
                    <div class="wz-dots" :class="wrong && 'wz-shake'" aria-live="polite">
                        <template x-for="i in 4"><span class="wz-dot" :class="code.length >= i && 'is-on'"></span></template>
                    </div>
                    <div class="wz-keys">
                        <template x-for="d in ['1','2','3','4','5','6','7','8','9']"><button type="button" class="wz-key" x-text="d" @click="press(d)" :aria-label="'Number ' + d"></button></template>
                        <span class="wz-key wz-key-blank"></span>
                        <button type="button" class="wz-key" @click="press('0')" aria-label="Number 0">0</button>
                        <button type="button" class="wz-key" @click="del()" aria-label="Delete">⌫</button>
                    </div>
                </div>
                @error('pin') <p class="ov-error">{{ $message }}</p> @enderror
            </div>

        @elseif ($stage === 'email')
            <div class="ov-card" wire:key="wz-email">
                <div class="wz-say"><img src="{{ $smooth }}" alt=""><div class="ov-bubble">Who's your grown-up? I'll send them a message so they can say yes.</div></div>
                <form wire:submit="saveEmail" class="ov-form">
                    <label for="ov-email" class="ov-label">Your grown-up's email</label>
                    <input id="ov-email" type="email" wire:model="guardianEmail" class="ov-input" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="mum@example.com">
                    @error('guardianEmail') <p class="ov-error">{{ $message }}</p> @enderror
                    <p class="ov-note" style="text-align:left">Not sure? Ask them to type it for you.</p>
                    <button type="submit" class="ov-btn" wire:loading.attr="disabled">All aboard! →</button>
                </form>
                {{-- CS-19: no grown-up nearby? Start now; Smooth asks again later. --}}
                <button type="button" class="wz-later" wire:click="skipEmail" wire:loading.attr="disabled">I'll add it later</button>
            </div>

        @elseif ($stage === 'pass')
            <div class="ov-card" wire:key="wz-pass">
                <h1 class="ov-title">Here's your boarding pass!</h1>
                <div class="wz-pass">
                    <div class="wz-pass-top"><span>BOARDING PASS</span><span>⛵ SmoothSeas</span></div>
                    <div class="wz-pass-body">
                        <div><small>Sailor</small><span>{{ $preferredName }}</span></div>
                        <div><small>Boat</small><span>{{ $boatName }}</span></div>
                        <div><small>Class</small><span>{{ \App\Livewire\VoyageOnboarding::CLASSES[$standard]['label'] ?? '' }}</span></div>
                    </div>
                    <div class="wz-pass-login">
                        <div><small>Your login</small><b>{{ $username }}</b></div>
                        <div><small>Secret code</small><b class="wz-pin">{{ $pin }}</b></div>
                    </div>
                </div>
                <ul class="wz-keep">
                    <li><span>✏️</span>Write your login and secret code on paper.</li>
                    <li><span>📸</span>Ask your grown-up to take a photo of this page.</li>
                    @if ($guardianEmail !== '')
                        <li><span>📧</span>Your login went to your grown-up's email. Only you know the code.</li>
                    @else
                        <li><span>📧</span>Add your grown-up's email soon, so they can say yes. I'll remind you.</li>
                    @endif
                    <li><span>🤫</span>When you close this page, your code becomes a secret. Even I won't show it again!</li>
                </ul>
                <button type="button" class="ov-btn" wire:click="next">I've written it down →</button>
            </div>

        @else
            <div class="ov-card" wire:key="wz-chart">
                <h1 class="ov-title">Let's chart your map, {{ $preferredName }}!</h1>
                <div class="ov-bubble">I'll ask you some questions. Every few answers, I'll draw the next route on your sea chart. It's not a test, so no marks!</div>
                <x-voyage-chart :drawn="0" />
                {{-- A full page load: the quiz runs on its own page. --}}
                <a href="{{ route('diagnostic.start') }}" class="ov-btn">Start charting →</a>
            </div>
        @endif
    </div>
</div>

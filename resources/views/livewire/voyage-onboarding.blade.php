<div>
    @include('livewire.partials.ov-styles')

    <div class="ov-wrap">
        <div class="ov-dots" aria-hidden="true">
            @for ($i = 0; $i <= 4; $i++)
                <span @class(['ov-dot', 'is-on' => $i <= $step])></span>
            @endfor
        </div>

        @if ($reaction !== '')
            <p class="ov-reaction" wire:key="reaction-{{ $step }}">🐢 {{ $reaction }}</p>
        @endif

        @if ($step === 0)
            <div class="ov-card" wire:key="ov-hello">
                <img class="ov-smooth" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle, waving">
                <div class="ov-bubble">Hi! I'm Smooth, your first mate on the Smooth Seas. What should I call you?</div>
                <form wire:submit="confirmName" class="ov-form">
                    <label for="ov-name" class="ov-label">My name is</label>
                    <input id="ov-name" type="text" wire:model="preferredName" maxlength="40" class="ov-input" autocomplete="off">
                    @error('preferredName') <p class="ov-error">{{ $message }}</p> @enderror
                    <button type="submit" class="ov-btn">That's me →</button>
                </form>
            </div>

        @elseif ($step === 1)
            <div class="ov-card" wire:key="ov-boat">
                <h1 class="ov-title">Nice to meet you, {{ $preferredName }}!</h1>
                <div class="ov-bubble">Every sailor needs a boat. What will you call yours, and what colour should it be?</div>
                <div class="ov-boat-preview" aria-hidden="true">
                    <svg viewBox="0 0 60 44" width="96"><path d="M4 28 h52 l-9 12 h-34 z" fill="{{ \App\Support\VoyageChart::boatHex($boatColour) }}" stroke="#e6f2fb" stroke-width="2"/><path d="M30 26 V3 L50 23 Z" fill="#ffffff"/></svg>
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

        @elseif ($step === 2)
            <div class="ov-card" wire:key="ov-likes">
                <img class="ov-smooth ov-smooth-sm" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="">
                <h1 class="ov-title">Which do you like more?</h1>
                <div class="ov-choices">
                    @foreach (\App\Livewire\VoyageOnboarding::LIKES as $key => $choice)
                        <button type="button" class="ov-choice" wire:click="answerLikes('{{ $key }}')">{{ $choice['label'] }}</button>
                    @endforeach
                </div>
            </div>

        @elseif ($step === 3)
            <div class="ov-card" wire:key="ov-feel">
                <img class="ov-smooth ov-smooth-sm" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="">
                <h1 class="ov-title">How does maths feel?</h1>
                <div class="ov-choices">
                    @foreach (\App\Livewire\VoyageOnboarding::MATHS_FEELS as $key => $choice)
                        <button type="button" class="ov-choice" wire:click="answerMathsFeel('{{ $key }}')">{{ $choice['label'] }}</button>
                    @endforeach
                </div>
                <p class="ov-note">There's no wrong answer. It just helps me help you.</p>
            </div>

        @else
            <div class="ov-card" wire:key="ov-chart">
                <h1 class="ov-title">Let's chart your map, {{ $preferredName }}!</h1>
                <div class="ov-bubble">I'll ask you some questions. Every few answers, I'll draw the next route on your sea chart. It's not a test, so no marks!</div>
                <x-voyage-chart :drawn="0" />
                {{-- A full page load: the quiz runs on its own page. --}}
                <a href="{{ route('diagnostic.start') }}" class="ov-btn">Start charting →</a>
            </div>
        @endif
    </div>
</div>

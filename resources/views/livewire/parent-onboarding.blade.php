<div class="pw">
    <style>
        /* PW-02..09 — Kids360-style: one big question, picture cards, Smooth on every step. */
        .pw { max-width:460px; margin:0 auto; padding:14px 16px 32px; min-height:100vh; display:flex; flex-direction:column; }
        .pw-top { display:flex; align-items:center; justify-content:space-between; gap:8px; min-height:44px; }
        .pw-back { min-height:44px; min-width:64px; background:none; border:0; color:var(--sea-deep); font-weight:800; font-size:16px; cursor:pointer; text-align:left; }
        .pw-skip { min-height:44px; min-width:48px; background:none; border:0; color:var(--ink-faint); font-weight:800; font-size:15px; text-decoration:underline; cursor:pointer; padding:0 6px; }
        .pw-bar { height:8px; border-radius:999px; background:rgba(11,110,153,.15); overflow:hidden; margin:4px 0 14px; }
        .pw-bar i { display:block; height:100%; border-radius:999px; background:linear-gradient(90deg,var(--sea),#22d3ee); transition:width .4s; }
        .pw-host { display:flex; align-items:flex-end; gap:10px; margin-bottom:14px; }
        .pw-host img { width:92px; height:92px; object-fit:contain; flex:none; animation:pw-bob 2.8s ease-in-out infinite; }
        .pw-say { position:relative; flex:1; background:#fff; border-radius:20px 20px 20px 6px; padding:12px 14px; box-shadow:0 10px 24px rgba(12,36,64,.10); font-size:15px; font-weight:700; color:var(--ink-soft); }
        .pw-q { font-family:'Fredoka',sans-serif; font-weight:600; font-size:clamp(25px,7vw,30px); line-height:1.12; color:var(--ink); margin:0 0 6px; }
        .pw-help { font-size:15px; font-weight:700; color:var(--ink-faint); margin:0 0 16px; }
        .pw-cards { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; margin-bottom:16px; }
        .pw-cards.three { grid-template-columns:repeat(3,minmax(0,1fr)); }
        .pw-cards.one { grid-template-columns:minmax(0,1fr); }
        .pw-card { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; min-height:96px; padding:12px 8px; border-radius:20px; background:#fff; border:3px solid transparent; box-shadow:0 8px 20px rgba(12,36,64,.08); font-family:'Nunito',sans-serif; font-size:15px; font-weight:800; color:var(--ink); cursor:pointer; text-align:center; line-height:1.2; }
        .pw-cards.one .pw-card { flex-direction:row; justify-content:flex-start; min-height:60px; padding:10px 14px; text-align:left; }
        .pw-card .art { width:48px; height:48px; border-radius:16px; display:flex; align-items:center; justify-content:center; flex:none; }
        .pw-cards.one .pw-card .art { width:40px; height:40px; border-radius:12px; }
        .pw-card .art.a0 { background:#fde68a; color:#7a4d00; } .pw-card .art.a1 { background:#bae6fd; color:#075985; } .pw-card .art.a2 { background:#bbf7d0; color:#166534; } .pw-card .art.a3 { background:#fbcfe8; color:#9d174d; }
        .pw-card.is-on { border-color:var(--sea); background:var(--sea-tint); }
        .pw-big { font-family:'Fredoka',sans-serif; font-size:34px; font-weight:600; }
        .pw-field { margin-bottom:12px; }
        .pw-field label { display:block; font-size:14px; font-weight:800; color:var(--ink-soft); margin-bottom:6px; }
        .pw-field input { width:100%; min-height:54px; font-family:'Nunito',sans-serif; font-size:18px; font-weight:700; color:var(--ink); background:#fff; border:2px solid var(--line); border-radius:16px; padding:10px 14px; }
        .pw-field input:focus { outline:none; border-color:var(--sea); }
        .pw-err { color:var(--danger); font-size:14px; font-weight:800; margin:6px 0 0; }
        .pw-go { display:flex; align-items:center; justify-content:center; gap:8px; width:100%; min-height:56px; margin-top:auto; border:0; border-radius:999px; background:var(--sea); color:#fff; font-family:'Nunito',sans-serif; font-weight:800; font-size:18px; cursor:pointer; text-decoration:none; box-shadow:0 10px 20px -8px rgba(11,110,153,.6); }
        .pw-go.gold { background:var(--amber); color:var(--amber-ink); }
        .pw-body { display:flex; flex-direction:column; flex:1; }
        .pw-worry { background:#fff; border-radius:18px; padding:10px 12px; margin-bottom:8px; box-shadow:0 6px 16px rgba(12,36,64,.07); }
        .pw-worry p { font-weight:800; font-size:15px; margin:0 0 8px; }
        .pw-yn { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
        .pw-yn button { min-height:44px; border-radius:12px; border:2px solid var(--line); background:#fff; font-family:'Nunito',sans-serif; font-weight:800; font-size:15px; color:var(--ink-soft); cursor:pointer; }
        .pw-yn button.is-on { border-color:var(--sea); background:var(--sea); color:#fff; }
        .pw-sub { font-family:'Fredoka',sans-serif; font-size:18px; font-weight:600; margin:6px 0 8px; }
        .pw-row { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; }
        .pw-chip { min-height:44px; padding:0 16px; border-radius:999px; border:2px solid var(--line); background:#fff; font-family:'Nunito',sans-serif; font-weight:800; font-size:15px; color:var(--ink); cursor:pointer; display:inline-flex; align-items:center; gap:6px; }
        .pw-chip.is-on { border-color:var(--sea); background:var(--sea); color:#fff; }
        .pw-times { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
        .pw-sea { position:relative; height:150px; border-radius:24px; overflow:hidden; margin-bottom:14px; background:linear-gradient(180deg,#7dd3fc 0%,#38bdf8 45%,#0b6e99 46%,#06456b 100%); }
        .pw-sea svg { position:absolute; left:-20%; bottom:26px; width:90px; animation:pw-sail 6s ease-in-out infinite alternate; }
        .pw-sea .sun { position:absolute; right:22px; top:16px; width:44px; height:44px; border-radius:50%; background:var(--amber); box-shadow:0 0 30px rgba(246,183,30,.8); }
        .pw-plan { background:#fff; border-radius:18px; padding:12px 14px; margin-bottom:8px; box-shadow:0 6px 16px rgba(12,36,64,.07); }
        .pw-plan b { font-family:'Fredoka',sans-serif; font-size:19px; font-weight:600; }
        .pw-plan .chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
        .pw-plan .chips span { font-size:13px; font-weight:800; padding:3px 10px; border-radius:999px; background:var(--sea-tint); color:var(--sea-deep); }
        @keyframes pw-bob { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-5px); } }
        @keyframes pw-sail { from { left:-10%; } to { left:70%; } }
        @media (prefers-reduced-motion: reduce) { .pw-host img, .pw-sea svg { animation:none; } .pw-sea svg { left:30%; } }
        @media (max-height:640px) { .pw-host img { width:64px; height:64px; } .pw-card { min-height:80px; } }
        .pw-sea { display:block; font-size:12px; font-weight:800; color:var(--ink-faint); margin-top:2px; }
</style>

    @php
        $at = (int) array_search($stage, $stages, true);
        $kind = $this->kind();
        $poses = ['smooth.webp', 'smooth-cheer.webp', 'smooth-chart.webp'];
        $smooth = asset('images/voyage/companion/'.$poses[$at % 3]);
        $child = $this->childIndex() !== null ? $this->child() : null;
        $first = $this->childFirst();
        $relIcons = ['mother' => 'heart', 'father' => 'user', 'grandparent' => 'star', 'aunt_uncle' => 'users', 'guardian' => 'home', 'sibling' => 'users', 'tutor' => 'school', 'other' => 'plus'];
        $goalIcons = ['sea_result' => 'school', 'maths' => 'target', 'reading_writing' => 'book-open', 'confidence' => 'heart', 'habit' => 'calendar', 'holidays' => 'sun'];
    @endphp

    {{-- Each new step starts at the top (an isolated Alpine element, nothing clickable inside). --}}
    <span x-data x-init="window.scrollTo(0, 0)" wire:key="pw-top-{{ $stage }}" hidden></span>

    <div class="pw-top">
        @if ($at > 0 && $stage !== 'login')
            <button type="button" class="pw-back" wire:click="back">← Back</button>
        @else
            <span></span>
        @endif
        @if ($this->isSkippable())
            <button type="button" class="pw-skip" wire:click="skip">Skip</button>
        @endif
    </div>
    <div class="pw-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="{{ $this->progress() }}" aria-label="Step {{ $at + 1 }} of {{ count($stages) }}"><i style="width:{{ max(6, $this->progress()) }}%"></i></div>

    <div class="pw-host">
        <img src="{{ $smooth }}" alt="Smooth the turtle">
        <div class="pw-say" wire:key="say-{{ $stage }}">{{ $reaction !== '' ? $reaction : match ($kind) {
            'name' => "Hi! I'm Smooth. I'll help your child sail to SEA.",
            'who' => 'So I know how to talk to you.',
            'count' => 'I can look after brothers and sisters too.',
            'child' => 'Their login is made right here.',
            'goals' => 'Pick up to 3. I will keep them in mind.',
            'worries' => 'Honest answers help us go gently.',
            'rhythm' => 'Short and steady beats long and rare.',
            'updates' => 'Quiet at night, always.',
            'plan' => 'Here is your plan!',
            default => 'Last step — hand over the login.',
        } }}</div>
    </div>

    <div class="pw-body" wire:key="pw-{{ $stage }}">
        @if ($kind === 'name')
            <h1 class="pw-q">What should we call you?</h1>
            <form wire:submit="saveName" class="pw-body">
                <div class="pw-field">
                    <label for="pw-name">First name</label>
                    <input id="pw-name" type="text" wire:model="parentName" maxlength="60" autocomplete="given-name" autofocus>
                    @error('parentName') <p class="pw-err">{{ $message }}</p> @enderror
                </div>
                <div class="pw-field">
                    <label for="pw-salute">How we greet you <span style="font-weight:600;">(optional)</span></label>
                    <input id="pw-salute" type="text" wire:model="salutation" maxlength="60" placeholder="e.g. Ms Thomas">
                </div>
                <button type="submit" class="pw-go">Next</button>
            </form>

        @elseif ($kind === 'who')
            <h1 class="pw-q">Who are you to {{ $catchUp ? $this->childFirst(0) : 'your child' }}?</h1>
            <div class="pw-cards" role="radiogroup" aria-label="Who you are">
                @foreach (\App\Models\GuardianProfile::RELATIONSHIPS as $key => $label)
                    <button type="button" role="radio" aria-checked="{{ $relationship === $key ? 'true' : 'false' }}" @class(['pw-card', 'is-on' => $relationship === $key]) wire:click="chooseRelationship('{{ $key }}')">
                        <span class="art a{{ $loop->index % 4 }}"><x-guardian.icon :name="$relIcons[$key]" :size="24" /></span>{{ $label }}
                    </button>
                @endforeach
            </div>
            @if ($relationship === 'other')
                <div class="pw-field">
                    <label for="pw-other">In a word or two</label>
                    <input id="pw-other" type="text" wire:model="relationshipOther" maxlength="60">
                    @error('relationshipOther') <p class="pw-err">{{ $message }}</p> @enderror
                </div>
            @endif
            @error('relationship') <p class="pw-err">{{ $message }}</p> @enderror
            <button type="button" class="pw-go" wire:click="saveRelationship">Next</button>

        @elseif ($kind === 'count')
            <h1 class="pw-q">How many children sit SEA?</h1>
            <p class="pw-help">You can add more later.</p>
            <div class="pw-cards three">
                @foreach ([1 => '1', 2 => '2', 3 => '3+'] as $n => $label)
                    <button type="button" class="pw-card" wire:click="chooseCount({{ $n }})"><span class="pw-big">{{ $label }}</span></button>
                @endforeach
            </div>

        @elseif ($kind === 'child')
            <h1 class="pw-q">{{ $this->childIndex() === 0 ? 'Your child' : 'Child '.($this->childIndex() + 1) }}</h1>
            <form wire:submit="saveChild" class="pw-body">
                <div class="pw-field">
                    <label for="pw-child">First name</label>
                    <input id="pw-child" type="text" wire:model="childName" maxlength="60" autocomplete="off">
                    @error('childName') <p class="pw-err">{{ $message }}</p> @enderror
                </div>
                <p class="pw-sub">Class</p>
                <div class="pw-cards three">
                    @foreach (\App\Livewire\VoyageOnboarding::CLASSES as $std => $class)
                        <button type="button" @class(['pw-card', 'is-on' => $childStandard === $std]) wire:click="chooseStandard({{ $std }})" aria-pressed="{{ $childStandard === $std ? 'true' : 'false' }}"><span class="pw-big">{{ $std }}</span>Standard<small class="pw-sea">SEA {{ \App\Services\Onboarding\ChildSignup::seaYearFor($std) }}</small></button>
                    @endforeach
                </div>
                @error('childStandard') <p class="pw-err">{{ $message }}</p> @enderror
                @if ($this->seaYear())
                    <p class="pw-help" data-testid="sea-year">SEA in {{ $this->seaYear() }}</p>
                @endif
                <p class="pw-sub">They are <span style="font-family:'Nunito'; font-size:14px; color:var(--ink-faint);">(optional)</span></p>
                <div class="pw-row">
                    @foreach (\App\Livewire\ParentOnboarding::PRONOUNS as $key => $label)
                        <button type="button" @class(['pw-chip', 'is-on' => $childPronoun === $key]) wire:click="choosePronoun('{{ $key }}')">{{ $label }}</button>
                    @endforeach
                </div>
                <button type="submit" class="pw-go">Next</button>
            </form>

        @elseif ($kind === 'goals')
            <h1 class="pw-q">What matters most for {{ $first }}?</h1>
            <div class="pw-cards">
                @foreach (\App\Livewire\ParentOnboarding::GOALS as $key => $label)
                    <button type="button" @class(['pw-card', 'is-on' => in_array($key, $goals, true)]) aria-pressed="{{ in_array($key, $goals, true) ? 'true' : 'false' }}" wire:click="toggleGoal('{{ $key }}')">
                        <span class="art a{{ $loop->index % 4 }}"><x-guardian.icon :name="$goalIcons[$key]" :size="24" /></span>{{ $label }}
                    </button>
                @endforeach
            </div>
            <button type="button" class="pw-go" wire:click="saveGoals">Next</button>

        @elseif ($kind === 'worries')
            <h1 class="pw-q">Does any of this sound like {{ $first }}?</h1>
            @foreach (\App\Livewire\ParentOnboarding::WORRIES as $key => $label)
                <div class="pw-worry" wire:key="worry-{{ $key }}">
                    <p>{{ $label }}</p>
                    <div class="pw-yn">
                        @foreach (\App\Livewire\ParentOnboarding::WORRY_ANSWERS as $answer => $word)
                            <button type="button" @class(['is-on' => ($worries[$key] ?? null) === $answer]) aria-pressed="{{ ($worries[$key] ?? null) === $answer ? 'true' : 'false' }}" wire:click="answerWorry('{{ $key }}', '{{ $answer }}')">{{ $word }}</button>
                        @endforeach
                    </div>
                </div>
            @endforeach
            <button type="button" class="pw-go" wire:click="saveWorries" style="margin-top:10px;">Next</button>

        @elseif ($kind === 'rhythm')
            <h1 class="pw-q">When will they study?</h1>
            <div class="pw-cards">
                @foreach (\App\Livewire\ParentOnboarding::STUDY_WINDOWS as $key => $window)
                    <button type="button" @class(['pw-card', 'is-on' => $studyWindow === $key]) wire:click="chooseWindow('{{ $key }}')">
                        <span class="art a{{ $loop->index % 4 }}"><x-guardian.icon :name="['after_school' => 'school', 'evening' => 'moon', 'weekend_mornings' => 'sun', 'varies' => 'clock'][$key]" :size="24" /></span>{{ $window['label'] }}
                    </button>
                @endforeach
            </div>
            <p class="pw-sub">Minutes on a school day</p>
            <div class="pw-row">
                @foreach (\App\Livewire\ParentOnboarding::STUDY_MINUTES as $m)
                    <button type="button" @class(['pw-chip', 'is-on' => $studyMinutes === $m]) wire:click="chooseMinutes({{ $m }})">{{ $m }}</button>
                @endforeach
            </div>
            <p class="pw-sub">On which device?</p>
            <div class="pw-row">
                @foreach (\App\Livewire\ParentOnboarding::DEVICES as $key => $label)
                    <button type="button" @class(['pw-chip', 'is-on' => $device === $key]) wire:click="chooseDevice('{{ $key }}')">{{ ['own' => 'Their own', 'shared' => 'Shared', 'computer' => 'Computer'][$key] }}</button>
                @endforeach
            </div>
            <button type="button" class="pw-go" wire:click="saveRhythm">Next</button>

        @elseif ($kind === 'updates')
            <h1 class="pw-q">How should we keep you posted?</h1>
            <div class="pw-row" role="group" aria-label="Channels">
                @foreach (\App\Models\GuardianProfile::offeredChannels() as $key => $label)
                    <button type="button" @class(['pw-chip', 'is-on' => in_array($key, $channels, true)]) aria-pressed="{{ in_array($key, $channels, true) ? 'true' : 'false' }}" wire:click="toggleChannel('{{ $key }}')">
                        <x-guardian.icon :name="['push' => 'bell', 'email' => 'mail', 'whatsapp' => 'chat'][$key]" :size="18" />{{ ['push' => 'App', 'email' => 'Email', 'whatsapp' => 'WhatsApp'][$key] }}
                    </button>
                @endforeach
            </div>
            @error('channels') <p class="pw-err">{{ $message }}</p> @enderror
            @if (in_array('whatsapp', $channels, true))
                <div class="pw-field">
                    <label for="pw-phone">WhatsApp number</label>
                    <input id="pw-phone" type="tel" wire:model="phone" inputmode="tel" placeholder="+1 868 555 1234" autocomplete="tel">
                    @error('phone') <p class="pw-err">{{ $message }}</p> @enderror
                </div>
            @endif
            @if (in_array('push', $channels, true))
                <p class="pw-help" data-testid="push-pre-permission">Your phone will ask to allow alerts.</p>
            @endif
            <p class="pw-sub">How often?</p>
            <div class="pw-cards one">
                @foreach (\App\Models\GuardianProfile::DIGEST_FREQUENCIES as $key => $label)
                    <button type="button" @class(['pw-card', 'is-on' => $frequency === $key]) wire:click="chooseFrequency('{{ $key }}')">
                        <span class="art a{{ $loop->index % 4 }}"><x-guardian.icon :name="['needs_me' => 'bell', 'weekly' => 'calendar', 'daily' => 'moon'][$key]" :size="20" /></span>{{ $label }}
                    </button>
                @endforeach
            </div>
            <p class="pw-sub">Quiet hours</p>
            <div class="pw-times">
                <div class="pw-field"><label for="pw-qs">From</label><input id="pw-qs" type="time" wire:model="quietStart"></div>
                <div class="pw-field"><label for="pw-qe">To</label><input id="pw-qe" type="time" wire:model="quietEnd"></div>
            </div>
            <button type="button" class="pw-go" wire:click="saveUpdates">{{ $catchUp ? 'Done' : 'Next' }}</button>

        @elseif ($kind === 'plan')
            <div class="pw-sea" aria-hidden="true"><span class="sun"></span><svg viewBox="0 0 60 44"><path d="M4 28 h52 l-9 12 h-34 z" fill="#f6b71e" stroke="#fff" stroke-width="2"/><path d="M30 26 V3 L50 23 Z" fill="#fff"/></svg></div>
            <h1 class="pw-q">Your plan, {{ $this->displayName() }}</h1>
            @foreach ($this->planSummary() as $p)
                <div class="pw-plan">
                    <b>{{ $p['name'] }}</b>
                    <div class="chips">
                        @if ($p['standard'])<span>Std {{ $p['standard'] }}</span>@endif
                        @if ($p['sea_year'])<span>SEA {{ $p['sea_year'] }}</span>@endif
                        @if ($p['focus'])<span>{{ $p['focus'] }}</span>@endif
                    </div>
                </div>
            @endforeach
            <button type="button" class="pw-go gold" wire:click="next" style="margin-top:14px;">Get {{ $this->childFirst(0) }}'s login</button>

        @else
            <h1 class="pw-q">Hand over the login</h1>
            <p class="pw-help">Sign in on {{ collect($this->planSummary())->contains('device', 'shared') ? 'the shared device — use the app code' : 'their device' }}.</p>
            @foreach ($this->children() as $kid)
                <div style="margin-bottom:12px;">
                    <livewire:child-login-card :child-id="$kid->id" :key="'pw-login-'.$kid->id" />
                </div>
            @endforeach
            <button type="button" class="pw-go" wire:click="finish" style="margin-top:8px;">Go to my Home</button>
        @endif
    </div>
</div>

<div>
    @script
    <script>
        // Mirror the tester's identity into localStorage so it outlives the server session.
        Livewire.on('tester-identity-saved', (e) => {
            const d = Array.isArray(e) ? e[0] : e;
            try {
                localStorage.setItem('ut_email', d.email ?? '');
                localStorage.setItem('ut_name', d.name ?? '');
            } catch (err) {}
        });
        Livewire.on('tester-identity-cleared', () => {
            try {
                localStorage.removeItem('ut_email');
                localStorage.removeItem('ut_name');
            } catch (err) {}
        });

        // Tell the server this tester's timezone, so deferred-check reminders are scheduled
        // against the scenario's notification time in their own local day.
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            if (tz) { $wire.setTimezone(tz); }
        } catch (err) {}
    </script>
    @endscript

    <div class="ut-top">
        <div class="ut-brand">Smooth<span>Seas</span> · Test Drive</div>
        @if ($testerEmail !== '')
            <div class="ut-who">{{ $testerName ?: $testerEmail }} ·
                <a wire:click="signOut"
                   x-on:click="try { localStorage.removeItem('ut_email'); localStorage.removeItem('ut_name'); } catch (e) {}">sign out</a>
            </div>
        @endif
    </div>

    @if ($testerEmail === '')
        {{-- ── Sign in with email ──────────────────────────────────── --}}
        {{-- On arrival, if this browser already knows the tester, sign them straight back in so
             their email (and the progress saved against it) is restored without retyping. --}}
        <div class="ut-card ut-narrow"
             x-data
             x-init="(() => {
                 // Only on a genuine page load — never after an in-page sign-out (which would
                 // otherwise re-run this on the Livewire morph and sign the tester straight back in).
                 if (window.__utIdentityChecked) { return; }
                 window.__utIdentityChecked = true;
                 try {
                     const email = localStorage.getItem('ut_email');
                     const name = localStorage.getItem('ut_name') || '';
                     if (email) { $wire.restoreIdentity(email, name); }
                 } catch (e) {}
             })()">
            <h1>Welcome — thanks for helping! 🧭</h1>
            <p class="lead" style="margin: 10px 0 18px;">
                We'll walk you through a few quick things to try, one at a time, with the real
                screen right here beside the steps. Just follow along and tap how it went —
                if something looks off, that's exactly what we want to know.
            </p>
            <label for="email" style="font-weight:700; display:block; margin-bottom:8px;">Your email</label>
            <input id="email" type="email" class="ut-input" placeholder="you@example.com"
                   wire:model="testerEmail" style="margin-bottom:14px;">
            @error('testerEmail') <p class="ut-err">{{ $message }}</p> @enderror

            <label for="name" style="font-weight:700; display:block; margin-bottom:8px;">Your name</label>
            <input id="name" type="text" class="ut-input" placeholder="e.g. Maria"
                   wire:model="testerName" wire:keydown.enter="signIn" style="margin-bottom:14px;">
            @error('testerName') <p class="ut-err">{{ $message }}</p> @enderror

            <p class="ut-note-hint" style="margin-bottom:14px;">
                We use your email only to save your place, so you can stop and pick up later — even on another device.
            </p>
            <button class="ut-btn" wire:click="signIn">Start testing →</button>
        </div>

    @elseif ($activeFeature === null)
        {{-- ── Feature chooser ─────────────────────────────────────── --}}
        <div class="ut-card ut-narrow">
            <h1>Pick something to test</h1>
            <p class="lead" style="margin-top:8px;">Every scenario in the specs is here, signed in as its own demo family. Start anywhere — your place is saved.</p>
            <input type="search" class="ut-input" style="margin-top:14px;" placeholder="Search by ID or words, e.g. PB-05 or timer"
                   wire:model.live.debounce.300ms="search" data-testid="ut-search">
            <div class="ut-filters">
                @foreach (['all' => 'Everything', 'todo' => '○ Needs a first check', 'retest' => '🔄 Re-check', 'verified' => '✓ Verified', 'new' => '✨ New / changed'] as $key => $label)
                    <button type="button" class="ut-filter {{ $filter === $key ? 'on' : '' }}" wire:click="$set('filter', '{{ $key }}')">{{ $label }}</button>
                @endforeach
            </div>
        </div>

        @if ($driftReport && (count($driftReport['new']) + count($driftReport['changed']) + count($driftReport['removed']) + count($driftReport['unmapped']) + $driftReport['stale_verdicts']) > 0)
            <div class="ut-narrow">
                <div class="ut-retest" data-testid="ut-drift">
                    @php
                        $driftLine = count($driftReport['new']).' new, '.count($driftReport['changed']).' changed and '.count($driftReport['removed']).' removed scenarios';
                        if ($driftReport['stale_verdicts']) { $driftLine .= '; '.$driftReport['stale_verdicts'].' of the team\'s answers need a re-test'; }
                        if ($driftReport['unmapped'] !== []) { $driftLine .= '; not mapped yet: '.implode(', ', $driftReport['unmapped']); }
                    @endphp
                    🔭 <b>In the last {{ \App\Services\UserTesting\ScenarioDrift::RECENT_DAYS }} days:</b> {{ $driftLine }}.
                </div>
            </div>
        @endif

        @if ($search !== '' || $filter !== 'all')
            <div class="ut-narrow" data-testid="ut-matches">
                <p class="ut-note-hint" style="margin:0 0 8px;">{{ count($matches) }}{{ count($matches) === 80 ? '+' : '' }} matching scenarios</p>
                @foreach ($matches as $m)
                    <a class="ut-feature" href="{{ route('user-testing.feature', ['feature' => strtolower($m['feature'])]) }}?scenario={{ $m['id'] }}" wire:navigate>
                        <div>
                            <div class="fname"><span class="ut-chip">{{ $m['id'] }}</span> {{ $m['title'] }}</div>
                            <div class="fblurb">{{ $m['ledger']['label'] }} · signed in as {{ $m['persona'] }}</div>
                        </div>
                        <div class="ut-pill {{ isset($verdicts[$m['id']]) ? 'done' : '' }}">{{ isset($verdicts[$m['id']]) ? '✓ answered' : 'open' }}</div>
                    </a>
                @endforeach
            </div>
        @endif

        @if ($waiting->isNotEmpty())
            {{-- Deferred checks this tester is waiting on — kept visible so pending work isn't lost. --}}
            <div class="ut-narrow">
                <div class="ut-waiting">
                    <div class="ut-waiting-head">⏳ Checks you're waiting on</div>
                    <p class="ut-note-hint" style="margin:0 0 12px;">
                        We'll email you around the expected time. When you've looked, open the check to record how it went.
                    </p>
                    @foreach ($waiting as $w)
                        @php
                            $wScenario = \App\Services\UserTesting\TestingCatalog::scenario($w->scenario_id);
                            $wTz = $w->tester_timezone ?: config('app.timezone');
                        @endphp
                        <a class="ut-waiting-item"
                           href="{{ route('user-testing.feature', ['feature' => strtolower($w->feature)]) }}?scenario={{ $w->scenario_id }}"
                           wire:navigate>
                            <div>
                                <div class="fname">{{ $wScenario['title'] ?? $w->scenario_id }} <span class="ut-chip">{{ $w->scenario_id }}</span></div>
                                <div class="fblurb">
                                    Watch from {{ optional($w->firstReminderAt())->setTimezone($wTz)->format('g:ia') }} ·
                                    call it missed after {{ optional($w->secondReminderAt())->setTimezone($wTz)->format('g:ia') }}
                                </div>
                            </div>
                            <div class="ut-pill">waiting</div>
                        </a>
                    @endforeach
                </div>
            </div>
        @endif
        <div class="ut-narrow" @if ($search !== '' || $filter !== 'all') style="display:none" @endif>
            @foreach ($groupedFeatures as $group => $groupFeatures)
                @php $key = 'ut_grp_'.\Illuminate\Support\Str::slug($group); @endphp
                <div class="ut-group"
                     x-data="{ open: (() => { try { return JSON.parse(localStorage.getItem('{{ $key }}') ?? 'true'); } catch (e) { return true; } })() }"
                     x-init="$watch('open', v => { try { localStorage.setItem('{{ $key }}', JSON.stringify(v)); } catch (e) {} })">
                    <button type="button" class="ut-group-head" @click="open = !open" :aria-expanded="open">
                        <span>{{ $group }} <span class="ut-group-count">({{ count($groupFeatures) }})</span></span>
                        <span class="ut-group-caret" :class="{ 'open': open }">▾</span>
                    </button>
                    <div x-show="open" x-cloak>
                        @foreach ($groupFeatures as $code => $f)
                            @php
                                $count = $done[$code] ?? 0;
                                $tot = count($f['scenarios']);
                                $isWaiting = isset($waitingFeatures[$code]);
                                $isStale = isset($staleFeatures[$code]);
                            @endphp
                            <a class="ut-feature" href="{{ route('user-testing.feature', ['feature' => strtolower($code)]) }}" wire:navigate>
                                <div>
                                    <div class="fname">{{ $f['name'] }} @isset($f['device'])<span class="ut-chip">📱 needs the app</span>@endisset</div>
                                    <div class="fblurb">{{ $f['blurb'] }}</div>
                                    <div class="fmeta">{{ $tot }} scenarios · {{ $featureStatus[$code]['todo'] }} need a first check{{ $featureStatus[$code]['changed'] ? ' · '.$featureStatus[$code]['changed'].' to re-check' : '' }} · {{ $featureStatus[$code]['verified'] }} verified</div>
                                </div>
                                <div class="ut-pill {{ $isWaiting ? 'waiting' : ($isStale ? 'retest' : ($count >= $tot ? 'done' : '')) }}">
                                    {{ $isWaiting ? '⏳ waiting' : ($isStale ? '🔄 re-test' : ($count >= $tot ? '✓ done' : $count.' / '.$tot)) }}
                                </div>
                            </a>
                        @endforeach
                    </div>
                </div>
            @endforeach
        </div>

    @elseif ($current === null)
        {{-- ── Feature finished ────────────────────────────────────── --}}
        <div class="ut-card ut-narrow" style="text-align:center;">
            <div class="ut-done-emoji">🎉</div>
            <h1>All done with “{{ $activeFeature['name'] }}”!</h1>
            <p class="lead" style="margin:10px 0 18px;">
                Thank you, {{ $testerName ?: 'friend' }} — your answers are saved for the team to review.
            </p>
            <button class="ut-btn" wire:click="goTo(0)">Review your answers</button>
            <a class="ut-btn ghost" style="margin-top:10px;" href="{{ route('user-testing') }}" wire:navigate>Test something else</a>
        </div>

    @elseif ($isDevice)
        {{-- ── A device scenario: install the app, grant permissions, use it ── --}}
        <div style="margin-bottom:10px;">
            <div class="ut-count">{{ $activeFeature['name'] }} — {{ $index + 1 }} of {{ $total }}</div>
            <div class="ut-progress-track">
                <div class="ut-progress-fill" style="width: {{ $total ? ($index / $total) * 100 : 0 }}%;"></div>
            </div>
        </div>

        <div class="ut-split" x-data="{ setup: true }">
            {{-- Left: the one-time device setup — install the app, then the permissions
                 it will ask for. The login itself sits with the scenario on the right. --}}
            <div class="ut-pane">
                <div class="ut-card">
                    <div class="ut-phonebadge">📱 On your phone or tablet</div>
                    <h2 style="margin:8px 0 6px;">Set up once</h2>
                    <p class="lead">{{ $activeFeature['device']['intro'] }}</p>

                    {{-- Step 1 — install --}}
                    <div class="ut-setup-step">
                        <div class="ut-setup-head"><span class="ut-setup-num">1</span> Install the app</div>
                        <div class="ut-qrbox">
                            <img class="ut-qr" src="{{ $qr }}" alt="QR code to install the app">
                            <a class="ut-btn ghost" href="{{ $apkUrl }}" target="_blank" rel="noopener" style="margin-top:12px;">Or tap to download the app</a>
                        </div>

                        {{-- Fallback: can't sideload the native app? Install the web app (PWA) instead. --}}
                        @isset($pwaUrl)
                            <div class="ut-pwa" x-data="{ open: false }">
                                <button type="button" class="ut-pwa-toggle" @click="open = !open" :aria-expanded="open">
                                    <span>Can’t install the app? Use the web version instead</span>
                                    <span class="ut-pwa-caret" :class="{ 'open': open }">▾</span>
                                </button>
                                <div class="ut-pwa-body" x-show="open" x-cloak>
                                    <p class="ut-note-hint">
                                        The web app is the same experience with nothing to download — handy on an
                                        iPhone, or any phone where the app won’t install. Open it in your phone’s
                                        browser, then add it to your home screen so it opens like a real app.
                                    </p>
                                    <a class="ut-btn" href="{{ $pwaUrl }}" target="_blank" rel="noopener">Open the web app</a>

                                    <div class="ut-pwa-os">
                                        <div class="ut-pwa-os-head">📱 iPhone / iPad (Safari)</div>
                                        <ol class="ut-steps">
                                            <li>Open the link above in <b>Safari</b> (not Chrome).</li>
                                            <li>Tap the <b>Share</b> button (the square with an up-arrow).</li>
                                            <li>Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.</li>
                                            <li>Launch <b>SmoothSeas</b> from your home screen like any app.</li>
                                        </ol>
                                    </div>

                                    <div class="ut-pwa-os">
                                        <div class="ut-pwa-os-head">🤖 Android (Chrome)</div>
                                        <ol class="ut-steps">
                                            <li>Open the link above in <b>Chrome</b>.</li>
                                            <li>Tap the <b>⋮</b> menu (top-right).</li>
                                            <li>Tap <b>Install app</b> (or <b>Add to Home screen</b>), then confirm.</li>
                                            <li>Launch <b>SmoothSeas</b> from your home screen.</li>
                                        </ol>
                                    </div>

                                    <p class="ut-note-hint" style="margin-top:8px;">
                                        One limit: the web app can’t show phone notifications the way the installed
                                        app does, so for a <b>notification</b> check the native app is best — but
                                        everything else works exactly the same.
                                    </p>
                                </div>
                            </div>
                        @endisset
                    </div>

                    {{-- Step 2 — permissions --}}
                    <div class="ut-setup-step">
                        <div class="ut-setup-head"><span class="ut-setup-num">2</span> Allow these when asked</div>
                        @foreach ($activeFeature['device']['permissions'] as $perm)
                            <div class="ut-perm">
                                <div class="ut-perm-ic">{{ $perm['icon'] }}</div>
                                <div>
                                    <div style="font-weight:800;">{{ $perm['title'] }}</div>
                                    <div class="ut-note-hint">{{ $perm['how'] }}</div>
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>
            </div>

            {{-- Right: the scenario to try — with the test login to sign in with — + verdict --}}
            <div class="ut-pane">
                <div class="ut-card" wire:key="dscn-{{ $current['id'] }}">
                    @include('livewire.user-testing.scenario-details')

                    <div style="margin-top:16px;">
                        <label for="dnotes" style="font-weight:700; display:block; margin-bottom:6px;">Anything to add? (optional)</label>
                        <textarea id="dnotes" class="ut-input" wire:model="notes"
                                  placeholder="e.g. The permission prompt never appeared…">{{ $notes }}</textarea>
                    </div>

                    @if ($currentVerdict)
                        <p class="ut-note-hint" style="margin-top:10px;">
                            Your last answer: <b>{{ ['worked' => '✅ It worked', 'issue' => '⚠️ Something was off', 'skipped' => '⏭️ Skipped', 'waiting' => '⏳ Waiting for the reminder'][$currentVerdict] ?? $currentVerdict }}</b> — tap again to change it.
                        </p>
                    @endif

                    @isset($currentStale)
                        <div class="ut-retest">
                            🔄 <b>Updated since your answer.</b>
                            {{ $currentStale['spec'] && $currentStale['impl'] ? 'The steps and the feature both changed.' : ($currentStale['spec'] ? 'The steps for this changed.' : 'The feature was updated.') }}
                            Please try it again and re-record how it went.
                        </div>
                    @endisset

                    @if ($isDelayed)
                        <div class="ut-defer">
                            ⏰ This one happens later. We'll email you around the time it should
                            arrive — once to watch for it, and once after to record how it went.
                            <button class="ut-btn" style="margin-top:10px;" wire:click="defer">Remind me to check</button>
                        </div>
                    @endif

                    <div class="ut-verdicts">
                        <button class="ut-verdict v-good {{ $currentVerdict === 'worked' ? 'sel' : '' }}" wire:click="record('worked')">✅ It worked</button>
                        <button class="ut-verdict v-warn {{ $currentVerdict === 'issue' ? 'sel' : '' }}" wire:click="record('issue')">⚠️ Something was off</button>
                        <button class="ut-verdict v-skip {{ $currentVerdict === 'skipped' ? 'sel' : '' }}" wire:click="record('skipped')">⏭️ Skip for now</button>
                    </div>
                </div>

                <div class="ut-nav">
                    <button class="ut-navbtn" wire:click="prev" @disabled($index === 0)>← Back</button>
                    <a class="ut-navbtn ghost" href="{{ route('user-testing') }}" wire:navigate>All features</a>
                    <select class="ut-jump" aria-label="Jump to a scenario" x-on:change="$wire.jump($event.target.value)">
                        @foreach ($activeFeature['scenarios'] as $i => $s)
                            <option value="{{ $s['id'] }}" @selected($i === $index)>{{ $s['id'] }} · {{ \Illuminate\Support\Str::limit($s['title'], 40) }}{{ isset($verdicts[$s['id']]) ? ' ✓' : '' }}</option>
                        @endforeach
                    </select>
                    <button class="ut-navbtn" wire:click="next">Next →</button>
                </div>
            </div>
        </div>

    @else
        {{-- ── A scenario: steps + embedded live preview ───────────── --}}
        <div class="ut-split" x-data="{ device: (localStorage.getItem('ut_device') || 'mobile') }"
             x-init="$watch('device', v => localStorage.setItem('ut_device', v))">

            {{-- Left: the instructions + verdict --}}
            <div class="ut-pane ut-pane-steps">
                <div class="ut-count">{{ $activeFeature['name'] }} — {{ $index + 1 }} of {{ $total }}</div>
                <div class="ut-progress-track">
                    <div class="ut-progress-fill" style="width: {{ $total ? ($index / $total) * 100 : 0 }}%;"></div>
                </div>

                <div class="ut-card" wire:key="scn-{{ $current['id'] }}" style="margin-top:12px;">
                    @include('livewire.user-testing.scenario-details')

                    <div style="margin-top:16px;">
                        <label for="notes" style="font-weight:700; display:block; margin-bottom:6px;">Anything to add? (optional)</label>
                        <textarea id="notes" class="ut-input" wire:model="notes"
                                  placeholder="e.g. The button was hard to find, or it felt slow…">{{ $notes }}</textarea>
                    </div>

                    @if ($currentVerdict)
                        <p class="ut-note-hint" style="margin-top:10px;">
                            Your last answer: <b>{{ ['worked' => '✅ It worked', 'issue' => '⚠️ Something was off', 'skipped' => '⏭️ Skipped', 'waiting' => '⏳ Waiting for the reminder'][$currentVerdict] ?? $currentVerdict }}</b> — tap again to change it.
                        </p>
                    @endif

                    @isset($currentStale)
                        <div class="ut-retest">
                            🔄 <b>Updated since your answer.</b>
                            {{ $currentStale['spec'] && $currentStale['impl'] ? 'The steps and the feature both changed.' : ($currentStale['spec'] ? 'The steps for this changed.' : 'The feature was updated.') }}
                            Please try it again and re-record how it went.
                        </div>
                    @endisset

                    @if ($isDelayed)
                        <div class="ut-defer">
                            ⏰ This one happens later. We'll email you around the time it should
                            arrive — once to watch for it, and once after to record how it went.
                            <button class="ut-btn" style="margin-top:10px;" wire:click="defer">Remind me to check</button>
                        </div>
                    @endif

                    <div class="ut-verdicts">
                        <button class="ut-verdict v-good {{ $currentVerdict === 'worked' ? 'sel' : '' }}" wire:click="record('worked')">✅ It worked</button>
                        <button class="ut-verdict v-warn {{ $currentVerdict === 'issue' ? 'sel' : '' }}" wire:click="record('issue')">⚠️ Something was off</button>
                        <button class="ut-verdict v-skip {{ $currentVerdict === 'skipped' ? 'sel' : '' }}" wire:click="record('skipped')">⏭️ Skip for now</button>
                    </div>
                </div>

                <div class="ut-nav">
                    <button class="ut-navbtn" wire:click="prev" @disabled($index === 0)>← Back</button>
                    <a class="ut-navbtn ghost" href="{{ route('user-testing') }}" wire:navigate>All features</a>
                    <select class="ut-jump" aria-label="Jump to a scenario" x-on:change="$wire.jump($event.target.value)">
                        @foreach ($activeFeature['scenarios'] as $i => $s)
                            <option value="{{ $s['id'] }}" @selected($i === $index)>{{ $s['id'] }} · {{ \Illuminate\Support\Str::limit($s['title'], 40) }}{{ isset($verdicts[$s['id']]) ? ' ✓' : '' }}</option>
                        @endforeach
                    </select>
                    <button class="ut-navbtn" wire:click="next">Next →</button>
                </div>
            </div>

            {{-- Right: the real screen, embedded, at a chosen viewport --}}
            <div class="ut-pane ut-pane-preview">
                <div class="ut-devbar">
                    <span class="ut-devlabel">Viewing as:</span>
                    <button class="ut-dev" :class="{ 'on': device==='mobile' }" @click="device='mobile'" title="The smallest phone we support: 320 × 453 with the browser bars showing">📱 Mobile <small style="margin-left:5px;opacity:.85">320×453</small></button>
                    <button class="ut-dev" :class="{ 'on': device==='tablet' }" @click="device='tablet'">📲 Tablet</button>
                    <button class="ut-dev" :class="{ 'on': device==='web' }" @click="device='web'">💻 Web</button>
                    <a class="ut-dev ghost" href="{{ $enterUrl }}" target="_blank" rel="noopener" title="Open in a real new tab">↗</a>
                </div>
                <div class="ut-stage">
                    <div class="ut-device" :class="'is-'+device"
                         :style="device==='mobile' ? 'width:320px;height:453px' : (device==='tablet' ? 'width:834px' : 'width:100%')">
                        <iframe class="ut-frame" src="{{ $enterUrl }}"
                                wire:key="frame-{{ $current['id'] }}-{{ $fresh }}"
                                {{-- Scenarios like HC-03 record a voice note; getUserMedia is blocked
                                     inside an iframe unless the embed explicitly grants it. --}}
                                allow="microphone; camera; clipboard-write"
                                title="Live preview of the screen to test"></iframe>
                    </div>
                </div>
            </div>
        </div>
    @endif
</div>

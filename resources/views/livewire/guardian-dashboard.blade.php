<div @if ($report && $report['has_evidence']) wire:init="loadAiSummary" @endif>
    <style>
        /* PU-01..03 — Home in the Voyage's colours: one idea per card, numbers first, words last. */
        .h-greet { font-family:'Fredoka','Nunito',sans-serif; font-weight:600; font-size:clamp(24px,6.4vw,30px); color:var(--ink); margin:2px 0 12px; }
        .h-hero { position:relative; overflow:hidden; border-radius:26px; padding:18px; margin-bottom:14px; color:#fff; min-height:220px;
                  background:linear-gradient(180deg, rgba(6,24,46,.30) 0%, rgba(6,24,46,.88) 72%), var(--hero-art) center/cover no-repeat, #0c2440;
                  box-shadow:0 14px 30px -12px rgba(6,24,46,.55); }
        .h-hero.rest { background:linear-gradient(180deg, rgba(30,41,59,.45) 0%, rgba(15,23,42,.9) 72%), var(--hero-art) center/cover no-repeat, #1e293b; }
        .h-hero-top { display:flex; align-items:center; gap:14px; }
        .h-ring { position:relative; width:96px; height:96px; flex:none; }
        .h-ring svg { width:96px; height:96px; transform:rotate(-90deg); }
        .h-ring .track { stroke:rgba(255,255,255,.22); }
        .h-ring .fill { stroke:var(--amber); stroke-linecap:round; transition:stroke-dashoffset .6s; }
        .h-ring b { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; font-family:'Fredoka',sans-serif; font-size:30px; font-weight:600; line-height:1; }
        .h-ring b small { font-family:'Nunito',sans-serif; font-size:12px; font-weight:800; opacity:.85; margin-top:3px; }
        .h-island { font-size:14px; font-weight:800; color:#fde68a; margin:0 0 4px; }
        .h-title { font-family:'Fredoka',sans-serif; font-size:clamp(22px,6vw,28px); font-weight:600; line-height:1.12; margin:0; }
        .h-pill { display:inline-flex; align-items:center; gap:6px; margin:14px 0 6px; padding:4px 12px; border-radius:999px; font-size:13px; font-weight:800; background:rgba(255,255,255,.16); }
        .h-pill i { width:9px; height:9px; border-radius:50%; background:#4ade80; }
        .h-pill.needs i { background:var(--amber); } .h-pill.rest i { background:#cbd5e1; }
        .h-pace { font-size:14px; font-weight:700; color:rgba(255,255,255,.88); margin:0 0 14px; }
        .h-ring .h-boat { position:absolute; right:-12px; bottom:-6px; width:40px; filter:drop-shadow(0 3px 4px rgba(0,0,0,.45)); }
        .h-hero .g-btn { width:100%; }
        @media (min-width:520px) { .h-hero .g-btn { width:auto; } }

        .h-sec { font-family:'Fredoka',sans-serif; font-size:19px; font-weight:600; color:var(--ink); margin:20px 4px 10px; display:flex; align-items:center; justify-content:space-between; gap:8px; }
        .h-sec a { font-family:'Nunito',sans-serif; font-size:14px; font-weight:800; color:var(--sea); text-decoration:none; display:inline-flex; align-items:center; min-height:44px; }

        .h-needs { display:flex; flex-direction:column; gap:8px; }
        .h-need { display:flex; align-items:center; gap:12px; min-height:64px; padding:10px 12px; border-radius:18px; background:var(--amber-tint); border:2px solid #f9d98a; }
        .h-need .ic { width:40px; height:40px; flex:none; border-radius:12px; background:var(--amber); color:var(--amber-ink); display:flex; align-items:center; justify-content:center; }
        .h-need .t { flex:1; font-weight:800; font-size:15px; color:var(--ink); line-height:1.25; }
        .h-need .g-btn { min-height:44px; padding:0 16px; font-size:15px; flex:none; }
        .h-need .later { background:none; border:0; color:var(--ink-faint); font-weight:800; font-size:13px; min-height:44px; padding:0 4px; cursor:pointer; }

        .h-tiles { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
        .h-tile { background:var(--paper-2); border-radius:20px; padding:12px 10px; box-shadow:var(--shadow-sm); text-align:center; }
        .h-tile .ic { width:34px; height:34px; margin:0 auto 6px; border-radius:50%; display:flex; align-items:center; justify-content:center; }
        .h-tile:nth-child(1) .ic { background:#dbeafe; color:#1d4ed8; } .h-tile:nth-child(2) .ic { background:#dcfce7; color:#15803d; } .h-tile:nth-child(3) .ic { background:#fef3c7; color:#92400e; }
        .h-tile b { display:block; font-family:'Fredoka',sans-serif; font-weight:600; font-size:24px; color:var(--ink); line-height:1.05; }
        .h-tile span { display:block; font-size:13px; font-weight:800; color:var(--ink-faint); margin-top:2px; }
        .h-trend { font-size:12px; font-weight:800; }
        .h-trend.up { color:var(--good); } .h-trend.down { color:var(--warn); }
        .h-topics { display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }
        .h-topic { display:inline-flex; align-items:center; gap:6px; min-height:44px; padding:4px 12px; border-radius:999px; background:var(--paper-2); border:1px solid var(--line); font-size:14px; font-weight:700; color:var(--ink-soft); }
        .h-topic.done { background:var(--good-tint); border-color:#a7e3c3; color:var(--good); }
        a.h-topic { text-decoration:none; color:var(--sea); }

        .h-card { background:var(--paper-2); border-radius:22px; padding:16px; box-shadow:var(--shadow-sm); }
        .h-road-top { display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; }
        .h-road-top b { font-family:'Fredoka',sans-serif; font-weight:600; font-size:24px; color:var(--ink); }
        .h-road-top b small { font-family:'Nunito',sans-serif; font-size:14px; font-weight:800; color:var(--ink-faint); }
        .h-chip { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:13px; font-weight:800; background:var(--sea-tint); color:var(--sea-deep); }
        .h-chip.gold { background:var(--amber); color:var(--amber-ink); }
        .h-track { position:relative; height:46px; margin:14px 6px 4px; }
        .h-track::before { content:''; position:absolute; left:0; right:0; top:28px; border-top:3px dashed #9cc3db; }
        .h-track .isl { position:absolute; top:22px; width:14px; height:14px; margin-left:-7px; border-radius:50%; background:#cfe3f0; border:2px solid #fff; }
        .h-track .isl.on { background:var(--sea); }
        .h-track .boat { position:absolute; top:0; margin-left:-14px; width:28px; }
        .h-track .plan { position:absolute; top:16px; width:3px; height:26px; margin-left:-1px; background:var(--amber-ink); border-radius:2px; }
        .h-track .plan::after { content:'plan'; position:absolute; top:28px; left:50%; transform:translateX(-50%); font-size:11px; font-weight:800; color:var(--amber-ink); }

        .h-note { display:flex; gap:10px; align-items:flex-end; }
        .h-note img { width:72px; height:72px; object-fit:contain; flex:none; }
        .h-bubble { position:relative; flex:1; background:var(--paper-2); border-radius:20px 20px 20px 6px; padding:12px 14px; box-shadow:var(--shadow-sm); font-size:15px; line-height:1.45; color:var(--ink); }
        .h-bubble .clamp { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
        .h-bubble details summary { display:inline-flex; align-items:center; min-height:40px; color:var(--sea); font-weight:800; cursor:pointer; list-style:none; }
        .h-bubble details summary::-webkit-details-marker { display:none; }
        .h-bubble details[open] .clamp-src { display:none; }

        .h-rows { background:var(--paper-2); border-radius:22px; padding:4px 16px; box-shadow:var(--shadow-sm); }
        .h-row { display:flex; align-items:center; gap:12px; min-height:56px; border-top:1px solid var(--line); text-decoration:none; color:var(--ink); }
        .h-row:first-child { border-top:0; }
        .h-row .ic { width:36px; height:36px; border-radius:12px; flex:none; background:var(--sea-tint); color:var(--sea); display:flex; align-items:center; justify-content:center; }
        .h-row .k { flex:1; font-weight:800; font-size:15px; }
        .h-row .v { font-size:14px; font-weight:700; color:var(--ink-faint); }
        .h-live { color:#fff; background:var(--danger); border-radius:999px; padding:2px 9px; font-size:13px; font-weight:800; }

        .h-steps { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin:0 0 14px; list-style:none; }
        .h-steps li { display:flex; align-items:center; gap:10px; min-height:56px; padding:10px 12px; border-radius:16px; background:var(--paper-2); font-size:15px; font-weight:800; color:var(--ink-faint); box-shadow:var(--shadow-sm); }
        .h-steps li.now { outline:2px solid var(--sea); color:var(--ink); }
        .h-steps .n { width:28px; height:28px; border-radius:50%; flex:none; display:flex; align-items:center; justify-content:center; background:var(--sea-tint); color:var(--sea-deep); }
        .h-steps li.now .n { background:var(--sea); color:#fff; }

        .h-sheet-bg { position:fixed; inset:0; z-index:300; background:rgba(6,24,46,.55); display:flex; align-items:flex-end; justify-content:center; }
        .h-sheet { width:100%; max-width:520px; background:var(--paper-2); border-radius:26px 26px 0 0; padding:18px 18px calc(22px + env(safe-area-inset-bottom)); }
        .h-sheet h2 { font-family:'Fredoka',sans-serif; font-size:22px; font-weight:600; margin:0 0 4px; }
        .h-sheet .g-btn { width:100%; margin-top:10px; }
        .h-sheet .sub { font-size:14px; color:var(--ink-faint); font-weight:700; margin:0 0 6px; }
        .h-empty { text-align:center; padding:28px 20px; }
        .h-dates { font-family:'Nunito',sans-serif; font-size:13px; font-weight:800; color:var(--ink-faint); margin-left:6px; }
        .h-vs { display:flex; flex-direction:column; gap:8px; margin:12px 0 4px; }
        .h-vs > div { display:grid; grid-template-columns:62px 1fr auto; align-items:center; gap:8px; }
        .h-vs span { font-size:13px; font-weight:800; color:var(--ink-faint); }
        .h-vs i { display:block; height:14px; border-radius:999px; }
        .h-vs i.need { background:var(--amber); } .h-vs i.now { background:var(--sea); }
        .h-vs b { font-family:'Fredoka',sans-serif; font-weight:600; font-size:17px; white-space:nowrap; }
        .h-empty img { width:120px; }
    </style>

    @if ($students->isEmpty())
        {{-- GO-18: a verified guardian with no child adds the first one from Home. --}}
        <h1 class="h-greet">{{ $greeting }}</h1>
        <div class="h-card h-empty">
            <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle, waving">
            <h2 style="margin:8px 0 14px;">Add your first child</h2>
            <a href="{{ route('child.setup') }}" class="g-btn"><x-guardian.icon name="plus" /> Add child</a>
        </div>
    @else
        @php
            $name = $report['first_name'];
            $stage = $report['stage'];
            $isNew = in_array($stage, ['not_signed_in', 'getting_started'], true);
            $action = $report['action'];
            // P1: the hero pill, the chip dot and Needs you all come from one reading.
            $dot = \App\Services\Guardian\ChildStatusDot::fromReading($report, $needs, $soft);
            $status = [$dot['tone'], $dot['label']];
            $headline = \App\Services\Guardian\ChildProgressReport::headlineFor($report, $soft);
            // The hero's one button already answers the pace or login item — don't show it twice.
            $heroKind = $hero['needs_pace'] ? 'pace' : ($action['kind'] ?? null);
            $shownNeeds = array_values(array_filter($needs, fn ($n) => $n['kind'] !== $heroKind));
            $quiet = $report['quiet'] ?? null;
            // Polish pass: the same reading as the dot and pill — never praise a week with nothing done.
            $smoothLine = match (true) {
                $stage === 'paused' => 'Resting is fine. Resume when you are ready.',
                $isNew => "Once {$name} signs in, I'll start the log.",
                $quiet === 'new' => "One short session today gets {$name} going.",
                $quiet === 'lapsed' => "A short session today gets {$name} sailing again.",
                $stage === 'on_track' => "{$name} is sailing well. Keep it up!",
                default => 'Small daily steps close the gap.',
            };
            $circ = 2 * M_PI * 42;
            $pct = $hero['total'] > 0 ? $hero['conquered'] / $hero['total'] : 0;
        @endphp

        <h1 class="h-greet">{{ $greeting }}</h1>

        @if ($flash)
            <div class="g-flash" role="status">{{ $flash }}</div>
        @endif

        {{-- Hero: the child's island, the islands-conquered ring, one status, one button. --}}
        <section class="h-hero {{ $status[0] === 'rest' ? 'rest' : '' }}" aria-labelledby="hero-h"
                 style="--hero-art:url('{{ asset('images/voyage/interiors/'.$hero['slug'].'.webp') }}')">
            <div class="h-hero-top">
                <div class="h-ring" role="img" aria-label="{{ $hero['conquered'] }} of {{ $hero['total'] }} islands conquered">
                    <svg class="h-boat" viewBox="0 0 60 44" aria-hidden="true"><path d="M4 28 h52 l-9 12 h-34 z" fill="{{ \App\Support\VoyageChart::boatHex($child->boat_colour ?? 'sunny') }}" stroke="#e6f2fb" stroke-width="2"/><path d="M30 26 V3 L50 23 Z" fill="#ffffff"/></svg>
                    <svg viewBox="0 0 96 96"><circle class="track" cx="48" cy="48" r="42" fill="none" stroke-width="9"/><circle class="fill" cx="48" cy="48" r="42" fill="none" stroke-width="9" stroke-dasharray="{{ round($circ, 2) }}" stroke-dashoffset="{{ round($circ * (1 - $pct), 2) }}"/></svg>
                    <b>{{ $hero['conquered'] }} <small>of {{ $hero['total'] }} islands</small></b>
                </div>
                <div style="min-width:0;">
                    @if ($hero['island'])<p class="h-island">{{ $hero['island'] }}</p>@endif
                    <h2 class="h-title" id="hero-h">{{ $headline }}</h2>
                </div>
            </div>
            <span class="h-pill {{ $status[0] }}"><i></i>{{ $status[1] }}</span>
            @if ($hero['pace'])<p class="h-pace" data-testid="pace-line">{{ $hero['pace'] }}</p>@else<p class="h-pace"></p>@endif
            @if ($hero['choice'])<p class="h-pace" data-testid="pace-choice">{{ $hero['choice'] }}</p>@endif
            @if ($action)
                @switch($action['kind'])
                    @case('resume')
                        <button type="button" class="g-btn g-btn-gold" wire:click="resumeJourney">{{ $action['label'] }}</button>
                        @break
                    @case('login')
                        <a href="{{ route('guardian.children') }}" class="g-btn g-btn-gold">{{ $action['label'] }}</a>
                        @break
                    @case('family')
                        {{-- Audit r2 N9: straight to the SEA year field, focused. --}}
                        <a href="{{ route('guardian.family', ['edit' => $child->id]) }}#child-{{ $child->id }}-target_sea_year" class="g-btn g-btn-gold">{{ $action['label'] }}</a>
                        @break
                    @default
                        @if ($hero['needs_pace'])
                            <button type="button" class="g-btn g-btn-gold" wire:click="openSheet('pace')">Choose a pace</button>
                        @else
                            <a href="{{ route('guardian.progress') }}" class="g-btn g-btn-gold">{{ $action['label'] }}</a>
                        @endif
                @endswitch
            @endif
        </section>

        {{-- Needs you: at most three, urgency first; hidden when empty. --}}
        @if ($shownNeeds !== [])
            <h2 class="h-sec">Needs you</h2>
            <div class="h-needs" data-testid="needs-you">
                @foreach ($shownNeeds as $item)
                    <div class="h-need" wire:key="need-{{ $item['key'] }}">
                        <span class="ic"><x-guardian.icon :name="$item['icon']" :size="20" /></span>
                        <span class="t">{{ $item['title'] }}</span>
                        @switch($item['kind'])
                            @case('pace')
                                <button type="button" class="g-btn" wire:click="openSheet('pace')">{{ $item['action'] }}</button>
                                @break
                            @case('placement')
                                <button type="button" class="g-btn" wire:click="openSheet('placement')">{{ $item['action'] }}</button>
                                @break
                            @case('login')
                                <a href="{{ route('guardian.children') }}" class="g-btn">{{ $item['action'] }}</a>
                                @break
                            @case('setup')
                                <button type="button" class="later" wire:click="snoozeSetup">Not now</button>
                                <a href="{{ $item['url'] }}" class="g-btn">{{ $item['action'] }}</a>
                                @break
                            @default
                                <a href="{{ $item['url'] }}" class="g-btn">{{ $item['action'] }}</a>
                        @endswitch
                    </div>
                @endforeach
            </div>
        @endif

        @if ($isNew)
            {{-- Audit r2 N5: a new child's Home is the next step, never a block of zeros — two steps; the
                 login itself is one tap away (hero button / Needs you), not repeated here. --}}
            <h2 class="h-sec">Getting started</h2>
            <ol class="h-steps" aria-label="Getting started">
                <li @class(['now' => $stage === 'not_signed_in'])><span class="n">1</span>Sign in</li>
                <li @class(['now' => $stage === 'getting_started'])><span class="n">2</span>Placement check</li>
            </ol>
        @else
            {{-- This week: three big numbers, then the first three topics. --}}
            <h2 class="h-sec"><span>This week <small class="h-dates">{{ now()->startOfWeek()->format('j M') }}–{{ now()->endOfWeek()->format('j M') }}</small></span> <a href="{{ route('guardian.progress') }}">Progress</a></h2>
            <div class="h-tiles" data-testid="week-tiles">
                <div class="h-tile">
                    <span class="ic"><x-guardian.icon name="calendar" :size="18" /></span>
                    <b>{{ $tiles['days'] }}/7</b><span>days</span>
                    @if ($tiles['trend'] !== 0)
                        <span class="h-trend {{ $tiles['trend'] > 0 ? 'up' : 'down' }}">{{ $tiles['trend'] > 0 ? '▲' : '▼' }} {{ abs($tiles['trend']) }} vs last wk</span>
                    @endif
                </div>
                <div class="h-tile">
                    <span class="ic"><x-guardian.icon name="clock" :size="18" /></span>
                    <b>{{ $tiles['minutes'] >= 60 ? intdiv($tiles['minutes'], 60).'h '.($tiles['minutes'] % 60).'m' : $tiles['minutes'].'m' }}</b><span>time</span>
                </div>
                <div class="h-tile">
                    <span class="ic"><x-guardian.icon name="target" :size="18" /></span>
                    <b>{{ $tiles['done'] }}/{{ $tiles['total'] }}</b><span>topics</span>
                </div>
            </div>
            @if ($tiles['topics'])
                <div class="h-topics">
                    @foreach ($tiles['topics'] as $topic)
                        <span class="h-topic {{ $topic['done'] ? 'done' : '' }}">@if ($topic['done'])<x-guardian.icon name="check" :size="14" />@endif{{ $topic['topic'] }}</span>
                    @endforeach
                    @if ($tiles['more'] > 0)<a class="h-topic" href="{{ route('guardian.progress') }}">+{{ $tiles['more'] }} more</a>@endif
                </div>
            @endif

            {{-- Road to SEA: a little voyage track — where the boat is, where the plan says. No score. --}}
            @if ($road)
                <h2 class="h-sec">Road to SEA</h2>
                <a href="{{ route('guardian.progress') }}#pace" class="h-card" style="display:block; text-decoration:none;" data-testid="road-to-sea">
                    <div class="h-road-top">
                        <b>{{ $road['mastered'] }} <small>of {{ $road['total'] }} topics</small></b>
                        <span>
                            <span class="h-chip">{{ $road['plan'] }}</span>
                            @if ($road['days'] !== null)<span class="h-chip gold">{{ $road['days'] }} days</span>@endif
                        </span>
                    </div>
                    <div class="h-track" aria-hidden="true">
                        @for ($i = 0; $i < 13; $i++)
                            @php($pos = round($i / 12 * 100, 2))
                            <span class="isl {{ $pos <= $road['at'] ? 'on' : '' }}" style="left:{{ $pos }}%"></span>
                        @endfor
                        @if ($road['expected'] !== null)<span class="plan" style="left:{{ $road['expected'] }}%"></span>@endif
                        <svg class="boat" style="left:{{ $road['at'] }}%" viewBox="0 0 60 44"><path d="M4 28 h52 l-9 12 h-34 z" fill="{{ \App\Support\VoyageChart::boatHex($child->boat_colour ?? 'sunny') }}" stroke="#0c2440" stroke-width="2"/><path d="M30 26 V3 L50 23 Z" fill="#ffffff" stroke="#0c2440" stroke-width="1.5"/></svg>
                    </div>
                </a>
            @endif

        @endif

        {{-- Smooth's note: always there — the goal line or a status line, then the weekly note folded to two lines. --}}
        <h2 class="h-sec">Smooth's note</h2>
        <div class="h-note">
            <img src="{{ asset('images/voyage/companion/'.($dot['tone'] === 'good' ? 'smooth-cheer' : ($isNew || $quiet !== null || $stage === 'paused' ? 'smooth' : 'smooth-chart')).'.webp') }}" alt="">
            <div class="h-bubble">
                {{-- A quiet week leads with the nudge, never a goal line that reads as all-is-well. --}}
                <p style="font-weight:800; margin-bottom:4px;">{{ $quiet !== null ? $smoothLine : ($goalLine ?? $smoothLine) }}</p>
                @if ($report['has_evidence'])
                    <div wire:loading.remove wire:target="loadAiSummary">
                        @if ($aiSummaryLoaded && $aiSummary)
                            <p class="clamp clamp-src">{{ $aiSummary }}</p>
                            <details><summary>Read more</summary><p>{{ $aiSummary }}</p></details>
                        @endif
                    </div>
                    <p class="g-muted" wire:loading wire:target="loadAiSummary">Reading {{ $name }}'s week…</p>
                @endif
            </div>
        </div>

        @if ($comingUp)
            <h2 class="h-sec">Coming up</h2>
            <nav class="h-rows" aria-label="Coming up">
                @foreach ($comingUp as $row)
                    <a href="{{ $row['url'] }}" class="h-row">
                        <span class="ic"><x-guardian.icon :name="$row['icon']" :size="18" /></span>
                        <span class="k">{{ $row['label'] }}</span>
                        @if ($row['live'] ?? false)<span class="h-live">On now</span>@else<span class="v">{{ $row['value'] }}</span>@endif
                    </a>
                @endforeach
            </nav>
        @endif

        {{-- PU-02: decisions open in a bottom sheet over Home (server-rendered — no Alpine around the buttons). --}}
        @if ($sheet === 'pace' && $report['tailored'])
            <div class="h-sheet-bg" role="dialog" aria-modal="true" aria-labelledby="sheet-h">
                <div class="h-sheet">
                    <h2 id="sheet-h">Choose a pace</h2>
                    @php($t = $report['tailored'])
                    @php($needW = max(1.0, $t['needed'], $t['actual']))
                    <div class="h-vs" role="img" aria-label="Needs about {{ \App\Services\Guardian\ChildProgressReport::friendlyPace($t['needed']) }} topics a week; lately {{ \App\Services\Guardian\ChildProgressReport::friendlyPace($t['actual']) }}">
                        <div><span>Needed</span><i class="need" style="width:{{ round($t['needed'] / $needW * 100) }}%"></i><b>{{ \App\Services\Guardian\ChildProgressReport::friendlyPace($t['needed']) }}/wk</b></div>
                        <div><span>Lately</span><i class="now" style="width:{{ max(4, round($t['actual'] / $needW * 100)) }}%"></i><b>{{ \App\Services\Guardian\ChildProgressReport::friendlyPace($t['actual']) }}/wk</b></div>
                    </div>
                    <button type="button" class="g-btn" wire:click="answerPaceGap('more_time')">Add study time</button>
                    @if ($sprintOffer)
                        <button type="button" class="g-btn g-btn-out" wire:click="answerPaceGap('narrow_focus')">Sprint the big topics</button>
                    @endif
                    <button type="button" class="g-btn g-btn-out" wire:click="answerPaceGap('accept_partial')">Focus on what fits</button>
                    <button type="button" class="g-btn g-btn-quiet" wire:click="closeSheet">Not now</button>
                </div>
            </div>
        @elseif ($sheet === 'placement' && collect($needs)->contains('kind', 'placement'))
            @php($strands = collect($needs)->firstWhere('kind', 'placement')['detail']['strands'] ?? [])
            <div class="h-sheet-bg" role="dialog" aria-modal="true" aria-labelledby="sheet-h">
                <div class="h-sheet">
                    <h2 id="sheet-h">{{ $name }} did well here</h2>
                    <p class="sub">You picked these as hard. The placement check didn't.</p>
                    <div class="h-topics" style="margin-bottom:6px;">@foreach ($strands as $strand)<span class="h-topic">{{ $strand }}</span>@endforeach</div>
                    <button type="button" class="g-btn" wire:click="proceedWithDiagnostic">Follow the placement check</button>
                    <button type="button" class="g-btn g-btn-out" wire:click="keepWeakAreas">Keep my list</button>
                    <button type="button" class="g-btn g-btn-quiet" wire:click="closeSheet">Not now</button>
                </div>
            </div>
        @endif
    @endif
</div>

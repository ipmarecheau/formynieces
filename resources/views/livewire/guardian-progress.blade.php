<div>
    <style>
        /* PU-05 — Progress by the parent's questions; numbers first, lists folded, one pace card. */
        .p-ring { position:relative; width:88px; height:88px; flex:none; }
        .p-ring svg { width:88px; height:88px; transform:rotate(-90deg); }
        .p-ring b { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; font-family:'Fredoka',sans-serif; font-size:24px; font-weight:600; color:var(--ink); line-height:1; }
        .p-ring b small { font-family:'Nunito',sans-serif; font-size:12px; font-weight:800; color:var(--ink-faint); margin-top:3px; }
        .p-chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
        .p-chip { display:inline-flex; align-items:center; gap:6px; min-height:32px; padding:2px 12px; border-radius:999px; font-size:14px; font-weight:800; background:var(--paper-2); border:1px solid var(--line); color:var(--ink-soft); }
        .p-dot { width:10px; height:10px; border-radius:50%; flex:none; display:inline-block; }
        .p-dot.working { background:#d97706; } .p-dot.checking { background:#22a5c0; } .p-dot.mastered { background:var(--good); } .p-dot.not_started { background:#93a3b3; }
        .p-q { font-family:'Fredoka',sans-serif; font-size:20px; font-weight:600; color:var(--ink); margin:22px 4px 10px; scroll-margin-top:80px; }
        .p-card { background:var(--paper-2); border-radius:22px; padding:16px; box-shadow:var(--shadow-sm); margin-bottom:12px; }
        .p-card h3 { font-family:'Fredoka',sans-serif; font-size:18px; font-weight:600; margin:0 0 4px; }
        .p-big { font-family:'Fredoka',sans-serif; font-weight:600; font-size:clamp(30px,8vw,40px); line-height:1; color:var(--ink); }
        .p-bar { height:12px; border-radius:999px; background:var(--sea-tint); overflow:hidden; margin:10px 0 6px; }
        .p-bar i { display:block; height:100%; background:linear-gradient(90deg,var(--sea),#22d3ee); border-radius:999px; }
        .p-subjects { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
        @media (max-width:640px) { .p-subjects { grid-template-columns:minmax(0,1fr); } }
        .p-subj-h { display:flex; justify-content:space-between; align-items:baseline; gap:10px; }
        .p-subj-h b { font-size:15px; font-weight:800; color:var(--ink-soft); white-space:nowrap; }
        .p-list { list-style:none; }
        .p-list li { font-size:15px; color:var(--ink-soft); padding:8px 0; border-top:1px solid var(--line); }
        .p-more > summary { display:flex; align-items:center; gap:8px; min-height:44px; cursor:pointer; font-size:15px; font-weight:800; color:var(--sea); list-style:none; }
        .p-more > summary::-webkit-details-marker { display:none; }
        .p-more > summary::after { content:'Show'; margin-left:auto; font-size:14px; }
        .p-more[open] > summary::after { content:'Hide'; }
        .p-muted { font-size:14px; color:var(--ink-faint); font-weight:600; line-height:1.45; }
        .p-p { font-size:16px; color:var(--ink-soft); line-height:1.45; }
        .p-flash { font-weight:800; color:var(--good); background:var(--good-tint); border-radius:14px; padding:10px 14px; margin-bottom:10px; }
        /* The pace card's tabs are CSS-only radios (no Alpine around Livewire buttons). */
        .p-tabs { display:grid; grid-template-columns:repeat(3,1fr); gap:4px; background:var(--sea-tint); border-radius:999px; padding:4px; margin-bottom:10px; }
        .p-tabs label { display:flex; align-items:center; justify-content:center; min-height:44px; border-radius:999px; font-weight:800; font-size:15px; color:var(--sea-deep); cursor:pointer; }
        .p-tab-r { position:absolute; opacity:0; pointer-events:none; }
        .p-panel { display:none; }
        #pt-pace:checked ~ .p-tabs label[for="pt-pace"], #pt-plan:checked ~ .p-tabs label[for="pt-plan"], #pt-est:checked ~ .p-tabs label[for="pt-est"] { background:var(--paper-2); color:var(--ink); box-shadow:var(--shadow-sm); }
        #pt-pace:checked ~ .p-panel-pace, #pt-plan:checked ~ .p-panel-plan, #pt-est:checked ~ .p-panel-est { display:block; }
        #pt-pace:focus-visible ~ .p-tabs label[for="pt-pace"], #pt-plan:focus-visible ~ .p-tabs label[for="pt-plan"], #pt-est:focus-visible ~ .p-tabs label[for="pt-est"] { outline:3px solid var(--sea); }
        .p-stat { display:flex; gap:10px; flex-wrap:wrap; margin:6px 0 4px; }
        .p-stat div { flex:1; min-width:84px; background:var(--paper); border-radius:16px; padding:6px 10px; }
        .p-stat b { display:block; font-family:'Fredoka',sans-serif; font-size:22px; font-weight:600; line-height:1.15; color:var(--ink); }
        .p-stat span { font-size:13px; font-weight:800; color:var(--ink-faint); }
        .p-gap { border:2px solid #f9d98a; background:var(--amber-tint); border-radius:18px; padding:12px 14px; }
        .p-opts { display:flex; flex-direction:column; gap:8px; margin-top:12px; }
        .p-opts .g-btn { width:100%; }
        .p-plan { border:2px solid var(--line); border-radius:16px; padding:12px 14px; margin-top:10px; }
        .p-plan.is-on { border-color:var(--sea); background:var(--sea-tint); }
        .p-plan-h { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; }
        .p-plan-h b { font-size:16px; color:var(--ink); }
        .p-plan .g-btn { min-height:44px; padding:0 18px; }
        .p-range { font-family:'Fredoka',sans-serif; font-weight:600; font-size:34px; color:var(--ink); }
        .p-info > summary { display:inline-flex; align-items:center; gap:6px; min-height:44px; color:var(--sea); font-weight:800; font-size:14px; cursor:pointer; list-style:none; }
        .p-info > summary::-webkit-details-marker { display:none; }
        .p-cal-m { border:1px solid var(--line); border-radius:14px; margin-top:8px; }
        .p-cal-m > summary { display:flex; justify-content:space-between; gap:10px; min-height:48px; align-items:center; padding:0 14px; cursor:pointer; font-weight:800; list-style:none; }
        .p-cal-m > summary::-webkit-details-marker { display:none; }
        .p-cal-w { padding:8px 14px; border-top:1px solid var(--line); }
        .p-cal-w.now { background:var(--sea-tint); }
        .p-cal-w p { font-size:14px; font-weight:800; color:var(--ink-faint); margin-bottom:4px; }
        .p-tags { display:flex; flex-wrap:wrap; gap:6px; }
        .p-tag { display:inline-flex; align-items:center; gap:6px; font-size:14px; color:var(--ink-soft); background:var(--paper); border-radius:999px; padding:4px 10px; }
        .p-quote { border-left:3px solid var(--amber); padding-left:12px; margin-top:8px; font-size:15px; color:var(--ink-soft); line-height:1.45; }
        .p-vs { display:flex; flex-direction:column; gap:8px; margin:10px 0 6px; }
        .p-vs > div { display:grid; grid-template-columns:62px 1fr auto; align-items:center; gap:8px; }
        .p-vs span { font-size:13px; font-weight:800; color:var(--ink-faint); }
        .p-vs i { display:block; height:14px; border-radius:999px; }
        .p-vs i.need { background:var(--amber); } .p-vs i.now { background:var(--sea); }
        .p-vs b { font-family:'Fredoka',sans-serif; font-weight:600; font-size:17px; color:var(--ink); white-space:nowrap; }
        .p-chart { display:grid; grid-template-columns:repeat(8,1fr); gap:6px; align-items:end; height:60px; margin-bottom:0; }
        .p-chart .col { display:flex; flex-direction:column; justify-content:flex-end; align-items:center; height:100%; }
        .p-chart .col i { display:block; width:100%; max-width:30px; border-radius:8px 8px 4px 4px; background:#9cc3db; }
        .p-chart .col.now i { background:var(--sea); }
        .p-chart em { font-style:normal; font-size:11px; font-weight:800; color:var(--ink-faint); margin-bottom:3px; }

        /* Polish pass — Progress in the Voyage's look: a night-sea hero with Smooth, sea-gradient bands, an
           icon chip on every card, and pairs of short cards side by side so the page stays short on a phone. */
        .p-hero { position:relative; overflow:hidden; display:flex; align-items:center; gap:12px; border-radius:26px; padding:14px 70px 14px 14px; margin:2px 0 14px; color:#fff;
                  background:radial-gradient(120% 90% at 100% 0%, rgba(34,211,238,.28) 0%, transparent 60%), linear-gradient(160deg,#123a63 0%,#0c2440 70%); box-shadow:0 14px 30px -12px rgba(6,24,46,.55); }
        .p-hero::after { content:''; position:absolute; left:0; right:0; bottom:0; height:18px; background:repeating-radial-gradient(circle at 12px -6px, transparent 0 12px, rgba(255,255,255,.08) 12px 14px); pointer-events:none; }
        .p-hero h1 { font-family:'Fredoka',sans-serif; font-size:clamp(20px,5.6vw,26px); font-weight:600; margin:0 0 4px; color:#fff; }
        .p-hero .p-p { color:#fde68a; font-weight:800; font-size:15px; margin:0; }
        .p-hero .p-ring b { color:#fff; } .p-hero .p-ring b small { color:rgba(255,255,255,.8); }
        .p-hero-sub { font-size:13px; font-weight:800; color:rgba(255,255,255,.85); margin-top:4px; }
        .p-hero .p-ring, .p-hero .p-ring svg { width:76px; height:76px; } .p-hero .p-ring b { font-size:22px; }
        .p-hero .p-smooth { position:absolute; right:4px; bottom:2px; width:66px; height:66px; object-fit:contain; filter:drop-shadow(0 4px 6px rgba(0,0,0,.35)); }
        .p-band { border-radius:26px; padding:10px; margin-bottom:12px; background:linear-gradient(180deg,#cfe8f6 0%,#e4f2fb 60%,#eef7fc 100%); }
        .p-band.sand { background:linear-gradient(180deg,#fff1cc 0%,#fff8e6 70%,#fdfaf2 100%); }
        .p-band .p-card { margin-bottom:10px; } .p-band .p-card:last-child { margin-bottom:0; }
        .p-band > .p-q { margin:2px 4px 10px; }
        .p-q { display:flex; align-items:center; gap:10px; }
        .p-ic { width:34px; height:34px; flex:none; border-radius:12px; display:inline-flex; align-items:center; justify-content:center; background:var(--sea); color:#fff; }
        .p-ic.gold { background:var(--amber); color:var(--amber-ink); } .p-ic.green { background:var(--good); } .p-ic.coral { background:#e0613f; } .p-ic.violet { background:#6d5bd0; }
        .p-pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; align-items:start; }
        .p-pair .p-card { margin-bottom:0; padding:12px; }
        .p-pair h2 { display:flex; align-items:center; gap:8px; font-family:'Fredoka',sans-serif; font-size:16px; font-weight:600; line-height:1.15; color:var(--ink); margin:0 0 6px; scroll-margin-top:80px; }
        .p-pair h2 .p-ic { width:30px; height:30px; border-radius:10px; }
        .p-sub { display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; font-size:14px; font-weight:800; color:var(--ink-soft); padding:6px 0; border-top:1px solid var(--line); }
        .p-sub:first-of-type { border-top:0; }
        .p-sub .p-chip { min-height:26px; padding:0 8px; font-size:13px; }
        .p-mini { font-size:13px; font-weight:800; color:var(--ink-faint); }
        .p-pair .p-bar { margin:4px 0 2px; height:10px; }
        .p-pair .p-big { font-size:30px; }
        .p-rows { background:var(--paper-2); border-radius:22px; padding:2px 14px; box-shadow:var(--shadow-sm); margin-bottom:12px; }
        .p-rows > details { border-top:1px solid var(--line); } .p-rows > details:first-child { border-top:0; }
        .p-rows > details > summary { display:flex; align-items:center; gap:12px; min-height:52px; cursor:pointer; list-style:none; font-family:'Fredoka',sans-serif; font-size:17px; font-weight:600; color:var(--ink); scroll-margin-top:80px; }
        .p-rows > details > summary::-webkit-details-marker { display:none; }
        .p-rows > details > summary .p-mini { margin-left:auto; font-family:'Nunito',sans-serif; }
        .p-pair .p-info > summary { min-height:40px; }
    </style>

    @unless ($hasChild)
        <h1 class="g-page-h">Progress</h1>
        <div class="p-card" style="text-align:center; padding:30px 20px;">
            <h2 style="margin-bottom:14px;">Add your first child</h2>
            <a href="{{ route('child.setup') }}" class="g-btn"><x-guardian.icon name="plus" /> Add child</a>
        </div>
    @else
        @php
            $name = $report['first_name'];
            $mastery = $report['mastery'];
            $active = in_array($report['stage'], ['on_track', 'slightly_behind', 'behind'], true);
            $circ = 2 * M_PI * 38;
            $pct = $mastery['total'] > 0 ? $mastery['mastered'] / $mastery['total'] : 0;
            $minutesCap = intdiv(app(\App\Services\GuidedTime::class)->capSeconds(), 60);
        @endphp

        {{-- Polish pass: the head is a night-sea card — the ring, the one-line verdict, and Smooth. --}}
        <div class="p-hero">
            <div class="p-ring" role="img" aria-label="{{ $mastery['mastered'] }} of {{ $mastery['total'] }} topics mastered">
                <svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="38" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="9"/><circle cx="44" cy="44" r="38" fill="none" stroke="var(--amber)" stroke-width="9" stroke-linecap="round" stroke-dasharray="{{ round($circ, 2) }}" stroke-dashoffset="{{ round($circ * (1 - $pct), 2) }}"/></svg>
                <b>{{ $mastery['mastered'] }} <small>of {{ $mastery['total'] }}</small></b>
            </div>
            <div>
                <h1>{{ $name }}'s progress</h1>
                <p class="p-p">{{ \App\Services\Guardian\ChildProgressReport::headlineFor($report, $soft) }}</p>
                @if ($mastery['working'] > 0 || $mastery['checking'] > 0)
                    <p class="p-hero-sub">@if ($mastery['working'] > 0)<span class="p-dot working"></span> {{ $mastery['working'] }} working on @endif @if ($mastery['checking'] > 0)<span class="p-dot checking"></span> {{ $mastery['checking'] }} confirming @endif</p>
                @endif
            </div>
            <img class="p-smooth" src="{{ asset('images/voyage/companion/'.($active && ($report['quiet'] ?? null) === null && $report['stage'] === 'on_track' ? 'smooth-cheer' : 'smooth-chart').'.webp') }}" alt="">
        </div>

        @if ($flash)
            <p class="p-flash" role="status">{{ $flash }}</p>
        @endif
        @if ($sprintFinished && ($journey?->plan_mode ?? 'standard') === 'standard')
            <p class="p-flash" role="status">{{ $name }} finished the sprint — back on the full syllabus.</p>
        @endif

        {{-- 1. Are they on pace for SEA? ONE card: Pace | Plan | Estimate. Guardian-only — the child never sees it. --}}
        <div class="p-band">
        <h2 class="p-q" id="pace"><span class="p-ic"><x-guardian.icon name="compass" :size="18" /></span>On pace for SEA?</h2>
        <section class="p-card" aria-labelledby="pace" data-testid="pace-card" wire:key="pace-card-{{ $paceTab }}">
            <input type="radio" class="p-tab-r" name="pace-tab" id="pt-pace" @checked($paceTab === 'pace')>
            <input type="radio" class="p-tab-r" name="pace-tab" id="pt-plan" @checked($paceTab === 'plan')>
            <input type="radio" class="p-tab-r" name="pace-tab" id="pt-est" @checked($paceTab === 'est')>
            <div class="p-tabs" role="presentation"><label for="pt-pace">Pace</label><label for="pt-plan">Plan</label><label for="pt-est">Estimate</label></div>

            {{-- Pace — PC-10: ONE pace story from the pace calculator; else the older term-calendar catch-up. --}}
            <div class="p-panel p-panel-pace">
                @if ($report['exam']['label'])
                    <div class="p-stat">
                        <div><b>{{ $report['exam']['passed'] ? '—' : $report['exam']['days'] }}</b><span>{{ $report['exam']['passed'] ? 'SEA date passed' : 'days to SEA' }}</span></div>
                        @if ($tailored && $active)<div><b>{{ $tailored['per_week'] }}</b><span>topics set weekly</span></div>@endif
                        @if ($tailored && $active)<div><b>{{ $tailored['daily_minutes'] }}m</b><span>a day</span></div>@endif
                    </div>
                @endif
                @if ($tailored && $active)
                    @php
                        $needW = max(1.0, $tailored['needed'], $tailored['actual']);
                        $fitPct = $tailored['left'] > 0 ? (int) round($tailored['covered'] / $tailored['left'] * 100) : 100;
                    @endphp
                    <div data-testid="weekly-plan" @class(['p-gap' => $tailored['gap'] && $tailored['show_gap']])>
                        @if ($tailored['gap'] && $tailored['show_gap'])
                            <h3>Needs more than {{ $name }}'s pace</h3>
                            {{-- P4: two bars, whole numbers — needed against lately. --}}
                            <div class="p-vs" role="img" aria-label="Needs about {{ \App\Services\Guardian\ChildProgressReport::friendlyPace($tailored['needed']) }} topics a week; lately {{ \App\Services\Guardian\ChildProgressReport::friendlyPace($tailored['actual']) }}">
                                <div><span>Needed</span><i class="need" style="width:{{ round($tailored['needed'] / $needW * 100) }}%"></i><b>{{ \App\Services\Guardian\ChildProgressReport::friendlyPace($tailored['needed']) }}/wk</b></div>
                                <div><span>Lately</span><i class="now" style="width:{{ max(4, round($tailored['actual'] / $needW * 100)) }}%"></i><b>{{ \App\Services\Guardian\ChildProgressReport::friendlyPace($tailored['actual']) }}/wk</b></div>
                            </div>
                            <p class="p-muted">{{ $name }} isn't told.</p>
                            <div class="p-opts">
                                <button type="button" class="g-btn" wire:click="answerPaceGap('more_time')" wire:loading.attr="disabled">Add study time</button>
                                @if ($sprintOffer)
                                    <button type="button" class="g-btn g-btn-out" wire:click="answerPaceGap('narrow_focus')" wire:loading.attr="disabled">Sprint the big topics</button>
                                @endif
                                <button type="button" class="g-btn g-btn-out" wire:click="answerPaceGap('accept_partial')" wire:loading.attr="disabled">Focus on what fits</button>
                            </div>
                        @elseif ($tailored['gap'] && $tailored['choice'])
                            {{-- G-1: answered and put away for a few weeks — what was chosen, and the honest outlook.
                                 Polish pass: the weekly plan is the tile above, so the outlook's own count stands alone. --}}
                            <h3>Before SEA</h3>
                            <div class="p-bar" role="img" aria-label="{{ $tailored['covered'] }} of {{ $tailored['left'] }} topics fit"><i style="width:{{ $fitPct }}%"></i></div>
                            <p class="p-p" data-testid="pace-answered">{{ \App\Services\Guardian\ChildProgressReport::outlookLine($tailored) }}</p>
                            <p class="p-muted" style="margin-top:6px;">{{ \App\Services\Guardian\ChildProgressReport::choiceWords($tailored['choice'], $tailored['choice_at']) }}</p>
                        @else
                            <h3>{{ $tailored['mode'] === 'standard' ? 'Enough for the syllabus' : 'Set by the sprint' }}</h3>
                        @endif
                    </div>
                @elseif ($active && $report['pace']['topics_behind'] > 0)
                    <h3>Catch-up plan</h3>
                    <p class="p-p">{{ $report['pace']['topics_behind'] }} {{ $report['pace']['topics_behind'] === 1 ? 'topic' : 'topics' }} to catch up.</p>
                    <div class="p-chips">
                        @foreach ($report['pace']['plan'] as $step)
                            <span class="p-chip"><x-guardian.icon name="target" :size="16" />{{ $step['subject'] }} · {{ $step['per_week'] }} topics a week</span>
                        @endforeach
                    </div>
                    <p class="p-muted" style="margin-top:8px;">Start with {{ $report['pace']['plan'][0]['subject'] ?? 'Maths' }} — half the SEA mark.</p>
                @elseif ($active)
                    <h3>On pace</h3>
                    <p class="p-p">Nothing due is left behind.</p>
                @else
                    <p class="p-p">The plan starts after the placement check.</p>
                @endif
            </div>

            {{-- Plan — SS-01/SS-06: the full syllabus or a free SEA Sprint, with an honest coverage forecast, never a score. --}}
            <div class="p-panel p-panel-plan" @if ($forecasts) data-testid="study-plan" id="study-plan" @endif>
                @if ($forecasts)
                    @php
                        $currentMode = $journey->plan_mode ?? 'standard';
                        $examPassed = collect($forecasts)->first()['passed'] ?? false;
                    @endphp
                    <h3>Study plan · {{ $forecasts[$currentMode]['label'] ?? 'Full syllabus' }}</h3>
                    @if ($examPassed)
                        <p class="p-p" data-testid="exam-passed">The SEA date on file has passed, so there is nothing to forecast. Set the next SEA year in <a href="{{ route('guardian.family') }}">Family</a>.</p>
                    @else
                        @foreach ($forecasts as $mode => $f)
                            @php
                                // P3: one source of truth — the full syllabus shows the same outlook as the Pace tab.
                                if ($mode === 'standard' && $tailored && $tailored['gap']) {
                                    $f['low'] = $f['high'] = $tailored['covered'];
                                    $f['pool'] = $tailored['left'];
                                }
                                $fPct = $f['pool'] > 0 ? (int) round($f['high'] / $f['pool'] * 100) : 0;
                            @endphp
                            <div class="p-plan {{ $currentMode === $mode ? 'is-on' : '' }}" data-plan="{{ $mode }}">
                                <div class="p-plan-h">
                                    <b>{{ $f['label'] }}</b>
                                    @if ($currentMode === $mode)
                                        <span class="p-muted">Current plan</span>
                                    @elseif ($f['eligible'])
                                        <button type="button" class="g-btn g-btn-out" wire:click="choosePlan('{{ $mode }}')" wire:loading.attr="disabled" wire:confirm="Switch {{ $name }} to the {{ strtolower($f['label']) }}? Weekly topics will follow it.">Choose</button>
                                    @endif
                                </div>
                                @if (! $f['eligible'] && $currentMode !== $mode)
                                    <p class="p-muted" style="margin-top:6px;" data-testid="not-yet">{{ $f['reason'] }}</p>
                                @else
                                    <div class="p-bar" aria-hidden="true"><i style="width:{{ $fPct }}%"></i></div>
                                    @if (\App\Services\Guardian\ChildProgressReport::barelyCovers($f['high'], $f['pool']))
                                        {{-- Polish pass: never "about 0 of 86" — encouragement and the pace that does it. --}}
                                        <p class="p-p" data-testid="plan-start">{{ \App\Services\Guardian\ChildProgressReport::startLine($mode === 'standard' && $tailored ? $tailored['needed'] : ($f['needed'] ?? 0)) }}</p>
                                    @else
                                        <p class="p-p">About <b>{{ $f['low'] === $f['high'] ? $f['low'] : $f['low'].'–'.$f['high'] }}</b> of {{ $f['pool'] }} {{ $mode === 'standard' ? 'topics left' : 'sprint topics' }} in {{ $f['weeks'] }} {{ $f['weeks'] === 1 ? 'week' : 'weeks' }}.</p>
                                    @endif
                                    @if ($f['paper_share'] !== null)<p class="p-muted">≈ {{ $f['paper_share'] }}% of a typical paper's weight</p>@endif
                                    @if ($mode !== 'standard' && $currentMode !== $mode && isset($forecasts['standard']) && $f['high'] <= $forecasts['standard']['high'])
                                        <p class="p-muted" style="margin-top:2px;" data-testid="sprint-same">Right now the full syllabus covers about as many topics.</p>
                                    @endif
                                @endif
                            </div>
                        @endforeach
                    @endif
                @else
                    <h3>Full syllabus</h3>
                    <p class="p-p">Every SEA topic, in order.</p>
                @endif
            </div>

            {{-- Estimate — the exam projection: a range from the child's own answers, a guide not a promise. --}}
            <div class="p-panel p-panel-est">
                @if ($estimate && $estimate['ready'])
                    <p class="p-range">{{ $estimate['range'][0] }}–{{ $estimate['range'][1] }}%</p>
                    <p class="p-p"><strong>{{ $estimate['placement']['tier'] }}.</strong> {{ $estimate['placement']['note'] }}</p>
                @else
                    <h3>Not enough answers yet</h3>
                    <p class="p-p">Not enough answers yet to project fairly.</p>
                @endif
            </div>

            {{-- One (i) for the whole pace card. --}}
            <details class="p-info">
                <summary><x-guardian.icon name="info" :size="18" /> How we work this out</summary>
                <p class="p-muted">We compare the topics left with the weeks to SEA, keeping the last weeks for review. Study time is never more than {{ $minutesCap }} minutes of guided time a day.</p>
                @if ($report['updated_at'])<p class="p-muted">Plan checked {{ $report['updated_at']->format('j M') }} · rechecked every week.</p>@endif
                @if ($forecasts)
                    <p class="p-muted">{{ collect($forecasts)->contains('basis', 'pace') ? 'Based on '.$name.'\'s own pace.' : 'Based on the planned study time.' }} A sprint covers the topics worth the most marks, hardest first. The mastery standard stays the same. Coverage, not a predicted score — no plan can promise a mark.</p>
                @endif
                @if ($estimate && $estimate['ready'])
                    <p class="p-muted">Estimate: from {{ $name }}'s own answers — Maths {{ collect($estimate['subjects'])->firstWhere('subject', 'Math')['accuracy'] }}% right, English {{ collect($estimate['subjects'])->firstWhere('subject', 'ELA')['accuracy'] }}% right{{ collect($estimate['subjects'])->firstWhere('subject', 'Writing') ? ', writing '.collect($estimate['subjects'])->firstWhere('subject', 'Writing')['accuracy'].'%' : '' }}. A {{ $estimate['confidence'] }}-confidence range from public SEA cut-off bands — a guide, not a promise.</p>
                @endif
                @foreach ($estimate['missing'] ?? [] as $gap)<p class="p-muted">Still to come: {{ $gap }}.</p>@endforeach
            </details>
        </section>

        {{-- The last eight weeks of practice, as bars — guided minutes, else answers (polish pass). --}}
        @php($chartWeeks = $weeksChart['weeks'])
        @if ($chartWeeks && collect($chartWeeks)->sum('value') > 0)
            @php($maxVal = max(1, collect($chartWeeks)->max('value')))
            <section class="p-card" aria-labelledby="weeks" data-testid="weeks-chart" data-unit="{{ $weeksChart['unit'] }}">
                <h3 class="p-q" id="weeks" style="margin:0 0 8px; font-size:17px;"><span class="p-ic green"><x-guardian.icon name="calendar" :size="18" /></span>Practice each week<span class="p-mini" style="margin-left:auto;">{{ $weeksChart['unit'] === 'minutes' ? 'Minutes' : 'Answers' }} · 8 weeks</span></h3>
                <div class="p-chart" role="img" aria-label="{{ $weeksChart['unit'] === 'minutes' ? 'Practice minutes' : 'Answers' }} for the last 8 weeks: {{ collect($chartWeeks)->pluck('value')->implode(', ') }}">
                    @foreach ($chartWeeks as $w)
                        <div class="col {{ $w['now'] ? 'now' : '' }}"><em>{{ $w['value'] }}</em><i style="height:{{ max(3, round($w['value'] / $maxVal * 100)) }}%"></i></div>
                    @endforeach
                </div>
            </section>
        @endif
        </div>

        {{-- 2 + 3. Where they need help, and what they've mastered — side by side in one sea band. --}}
        @php($helpSubjects = collect($mastery['subjects'])->filter(fn ($s) => count($s['buckets']['working']) + count($s['buckets']['checking']) > 0))
        <div class="p-band p-pair">
            <section class="p-card" aria-labelledby="help">
                <h2 id="help"><span class="p-ic coral"><x-guardian.icon name="target" :size="16" /></span>Where they need help</h2>
                @if ($helpSubjects->isEmpty())
                    <p class="p-mini">Nothing needs help right now.</p>
                @else
                    @foreach ($helpSubjects as $subject)
                        <div class="p-sub"><span>{{ $subject['label'] }}</span>
                            <span>
                                @if (count($subject['buckets']['working']))<span class="p-chip"><span class="p-dot working"></span>{{ count($subject['buckets']['working']) }}</span>@endif
                                @if (count($subject['buckets']['checking']))<span class="p-chip"><span class="p-dot checking"></span>{{ count($subject['buckets']['checking']) }}</span>@endif
                            </span>
                        </div>
                    @endforeach
                    <details class="p-more">
                        <summary>Topics</summary>
                        <ul class="p-list">
                            @foreach ($helpSubjects as $subject)
                                @foreach ($subject['buckets']['working'] as $item)<li><span class="p-dot working"></span> {{ $item['topic'] }}</li>@endforeach
                                @foreach ($subject['buckets']['checking'] as $item)<li><span class="p-dot checking"></span> {{ $item['topic'] }}</li>@endforeach
                            @endforeach
                        </ul>
                        <p class="p-muted"><span class="p-dot working"></span> working on. <span class="p-dot checking"></span> confirming: the placement check thinks {{ $name }} knows it; a few questions confirm it.</p>
                    </details>
                @endif
            </section>

            <section class="p-card" aria-labelledby="mastered">
                <h2 id="mastered"><span class="p-ic green"><x-guardian.icon name="star" :size="16" /></span>What they've mastered</h2>
                @foreach ($mastery['subjects'] as $subject)
                    <div class="p-sub" style="display:block;">
                        <span style="display:flex; justify-content:space-between;">{{ $subject['label'] }} <b class="p-mini">{{ $subject['mastered'] }}/{{ $subject['total'] }}</b></span>
                        <div class="p-bar" role="img" aria-label="{{ $subject['mastered'] }} of {{ $subject['total'] }} mastered"><i style="width:{{ $subject['percent'] }}%"></i></div>
                    </div>
                @endforeach
                <details class="p-more">
                    <summary>Topics</summary>
                    @foreach ($mastery['subjects'] as $subject)
                        @foreach (['mastered', 'not_started'] as $key)
                            @if (count($subject['buckets'][$key]) > 0)
                                <p class="p-mini" style="margin-top:8px;"><span class="p-dot {{ $key }}"></span> {{ $subject['label'] }} · {{ \App\Services\Guardian\ChildProgressReport::BUCKET_LABELS[$key] }} · {{ count($subject['buckets'][$key]) }}</p>
                                <ul class="p-list">@foreach ($subject['buckets'][$key] as $item)<li>{{ $item['topic'] }}</li>@endforeach</ul>
                            @endif
                        @endforeach
                    @endforeach
                </details>
            </section>
        </div>

        {{-- PB-24: real SEA questions — accuracy by strand, full sittings against the clock, exam-ready levels. --}}
        @if ($seaProgress)
            <div class="p-band">
                <section class="p-card" aria-labelledby="sea-real" data-testid="sea-progress">
                    <h2 id="sea-real"><span class="p-ic violet"><x-guardian.icon name="paper" :size="16" /></span>Real SEA questions</h2>
                    @if ($seaProgress['percent'] !== null)
                        <p><span class="p-big" data-testid="sea-accuracy">{{ $seaProgress['percent'] }}%</span> <span class="p-mini">right · {{ $seaProgress['answered'] }} answered</span></p>
                        @foreach ($seaProgress['strands'] as $strand)
                            <div class="p-sub" data-testid="sea-strand"><span>{{ $strand['strand'] }}</span><b>{{ $strand['percent'] }}%</b></div>
                            <div class="p-bar"><i style="width: {{ $strand['percent'] }}%"></i></div>
                        @endforeach
                    @endif
                    @if ($seaProgress['sittings'])
                        <div class="p-stat" data-testid="sea-sittings">
                            @foreach ($seaProgress['sittings'] as $sitting)
                                <div><b>{{ $sitting['percent'] ?? 0 }}%</b><span class="p-mini">{{ $sitting['year'] }}{{ $sitting['fresh'] ? ' fresh' : '' }} · {{ $sitting['minutes'] }}/{{ $sitting['limit'] }} min</span></div>
                            @endforeach
                        </div>
                    @endif
                    @if ($seaProgress['ready'])
                        <p class="p-mini" data-testid="sea-ready">🏅 Exam-ready: {{ implode(', ', $seaProgress['ready']) }}</p>
                    @endif
                    <details class="p-info"><summary><x-guardian.icon name="info" :size="18" /><span class="sr-only">How we work this out</span></summary><p class="p-muted">Real SEA Mathematics questions from 2001–2025, sat in the app: full timed papers, topic drills and the exam check at the end of each level. Written explanations are self-checked and left out.</p></details>
                </section>
            </div>
        @endif

        {{-- Exam-style questions (HM-01/02) and writing — two short cards on a sand band. --}}
        <div class="p-band sand p-pair">
            @if ($examTrend)
                <section class="p-card" aria-labelledby="exam-style" data-testid="exam-trend">
                    <h2 id="exam-style"><span class="p-ic violet"><x-guardian.icon name="paper" :size="16" /></span>Exam-style practice questions</h2>
                    @if ($examTrend['trend'] === 'not_enough')
                        <p><span class="p-big">{{ $examTrend['answers'] }}</span> <span class="p-mini">of {{ \App\Services\Practice\HonestProgress::WINDOW * 2 }} answers so far</span></p>
                    @else
                        <div class="p-sub"><span>First {{ \App\Services\Practice\HonestProgress::WINDOW }}</span><b>{{ $examTrend['baseline'] }}%</b></div>
                        <div class="p-sub"><span>Latest {{ \App\Services\Practice\HonestProgress::WINDOW }}</span><b>{{ $examTrend['recent_low'] }}–{{ $examTrend['recent_high'] }}%</b></div>
                        <p class="p-mini">
                            @if ($examTrend['trend'] === 'up')
                                Up on where {{ $name }} started.
                            @elseif ($examTrend['trend'] === 'down')
                                Down on where {{ $name }} started.
                            @else
                                Level — no clear change yet on exam-style questions.
                            @endif
                        </p>
                    @endif
                    <details class="p-info"><summary><x-guardian.icon name="info" :size="18" /><span class="sr-only">How we work this out</span></summary><p class="p-muted">Each daily mission mixes in two exam-style questions, with no help. A fair comparison comes after about a month of missions. We compare {{ $name }} with {{ $name }}'s own start — not real SEA papers, and not a predicted SEA score.</p></details>
                </section>
            @endif

            {{-- 4. Writing — marked separately from the topic questions. --}}
            <section class="p-card" aria-labelledby="writing" @unless ($examTrend) style="grid-column:1 / -1;" @endunless>
                <h2 id="writing"><span class="p-ic gold"><x-guardian.icon name="pen" :size="16" /></span>Writing</h2>
                @if ($report['writing'])
                    @php($writing = $report['writing'])
                    <p><span class="p-big">{{ $writing['average'] }}</span> <span class="p-mini">/ 10 · {{ $writing['count'] }} {{ $writing['count'] === 1 ? 'essay' : 'essays' }}</span></p>
                    @if ($writing['did_well'] || $writing['try_next'])
                        <details class="p-more">
                            <summary>Notes · {{ $writing['latest_at']->format('j M') }}</summary>
                            @if ($writing['did_well'])<p class="p-quote">“{{ implode(' ', $writing['did_well']) }}”</p>@endif
                            @if ($writing['try_next'])<p class="p-quote"><strong>Next time:</strong> “{{ $writing['try_next'] }}”</p>@endif
                        </details>
                    @endif
                @else
                    <p class="p-mini">No marked essays yet.</p>
                @endif
            </section>
        </div>

        {{-- 5 + PU-04. The year ahead, and pause or retake — one tap each, folded. --}}
        <div class="p-rows">
            @if ($calendar)
                <details>
                    <summary id="year"><span class="p-ic"><x-guardian.icon name="calendar" :size="18" /></span>The year ahead</summary>
                    @foreach ($nextWeeks as $week)
                        <div class="p-cal-w {{ $week['is_current'] ? 'now' : '' }}">
                            <p>Week {{ $week['week_no'] }} · {{ $week['date'] }}{{ $week['is_current'] ? ' · this week' : '' }}</p>
                            <div class="p-tags">@foreach ($week['topics'] as $t)<span class="p-tag"><span class="p-dot {{ $t['bucket'] }}"></span>{{ $t['topic'] }}</span>@endforeach</div>
                        </div>
                    @endforeach
                    <details class="p-more">
                        <summary>Whole year</summary>
                        @foreach ($calendar as $month)
                            <details class="p-cal-m">
                                <summary><span>{{ $month['label'] }}{{ $month['is_current'] ? ' · now' : '' }}</span><span class="p-muted">{{ $month['mastered'] }}/{{ $month['total'] }}</span></summary>
                                @foreach ($month['weeks'] as $week)
                                    <div class="p-cal-w {{ $week['is_current'] ? 'now' : '' }}">
                                        <p>Week {{ $week['week_no'] }} · {{ $week['date'] }}{{ $week['is_current'] ? ' · this week' : '' }}</p>
                                        <div class="p-tags">@foreach ($week['topics'] as $t)<span class="p-tag"><span class="p-dot {{ $t['bucket'] }}"></span>{{ $t['topic'] }}</span>@endforeach</div>
                                    </div>
                                @endforeach
                            </details>
                        @endforeach
                    </details>
                </details>
            @endif
            <details @if ($child->isPaused()) open @endif>
                <summary id="controls"><span class="p-ic gold"><x-guardian.icon name="pause" :size="18" /></span>Pause or retake<span class="p-mini">{{ $child->isPaused() ? 'Paused' : 'On' }}</span></summary>
                <livewire:guardian-learning-controls :child-id="$child->id" :key="'glc-'.$child->id" />
            </details>
        </div>
    @endunless
</div>

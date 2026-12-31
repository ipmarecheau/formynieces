<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SmoothSeas for parents</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        /* ── SmoothSeas parent app — light editorial system (PH-07: AA contrast throughout) ── */
        :root {
            /* Audit r2 redesign — "Harbour": cool light ground, one sea-blue action colour, sun only for
               highlights. Token names are kept (teal = sea, amber = sun) so every parent page follows. */
            /* PU-11: the parent app wears the Voyage's colours — navy ink, sea blue, Smooth's gold — on a light
               sea-tinted ground. Token names are kept so every parent page follows. */
            --ink:#0c2440; --ink-soft:#2b4766; --ink-faint:#4d6580;
            --paper:#eaf4fb; --paper-2:#ffffff; --line:#d3e4f0;
            --teal:#0b6e99; --teal-deep:#06456b; --teal-tint:#dff0fa;
            --sea:#0b6e99; --sea-deep:#06456b; --sea-tint:#dff0fa;
            --navy:#0c2440; --navy-2:#123a63; --cyan:#22d3ee;
            --amber:#f6b71e; --amber-ink:#4a3300; --amber-tint:#fff4d6;
            --good:#137a4e; --good-tint:#e1f5ea;
            --warn:#9a4d0d; --warn-tint:#fdebd6;
            --danger:#b42318;
            --shadow-sm:0 2px 4px rgba(12,36,64,.05),0 10px 24px rgba(12,36,64,.08);
            --radius:22px;
        }
        *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; min-width:0; }
        body { background:var(--paper); font-family:'Nunito',system-ui,sans-serif; color:var(--ink); min-height:100vh; -webkit-font-smoothing:antialiased; overflow-x:clip; }
        h1,h2,h3,h4 { font-family:'Fredoka','Nunito',system-ui,sans-serif; line-height:1.15; letter-spacing:-.005em; font-weight:600; }
        a { color:inherit; }
        :focus-visible { outline:3px solid var(--teal); outline-offset:2px; border-radius:6px; }
        .g-ic { flex-shrink:0; }
        .sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }

        .gb-shell { display:flex; min-height:100vh; }
        /* The sidebar is sticky at viewport height; paint its column the full page height behind it. */
        @media (min-width:861px) { .gb-shell { background:linear-gradient(90deg, var(--paper-2) 0 239px, var(--line) 239px 240px, var(--paper) 240px); } }

        /* Sidebar (desktop) */
        .gb-side { width:240px; flex-shrink:0; position:sticky; top:0; align-self:flex-start; height:100vh; background:var(--paper-2); border-right:1px solid var(--line); padding:22px 16px; display:flex; flex-direction:column; gap:24px; }
        .gb-brand { display:flex; align-items:center; gap:10px; text-decoration:none; min-height:44px; }
        .gb-brand-mark { width:36px; height:36px; border-radius:11px; flex-shrink:0; background:var(--teal); color:#fff; display:flex; align-items:center; justify-content:center; }
        .gb-brand-name { font-family:'Fredoka',sans-serif; font-weight:700; font-size:19px; color:var(--ink); }
        .gb-brand-tag { display:block; font-size:13px; font-weight:700; color:var(--ink-faint); }
        .gb-nav { display:flex; flex-direction:column; gap:2px; }
        .gb-nav-link { display:flex; align-items:center; gap:11px; min-height:44px; text-decoration:none; font-size:15px; font-weight:700; color:var(--ink-soft); padding:9px 12px; border-radius:11px; }
        .gb-nav-link:hover { color:var(--teal-deep); background:var(--teal-tint); }
        .gb-nav-link.is-active { color:#fff; background:var(--teal); }
        .gb-side-label { font-size:13px; font-weight:800; color:var(--ink-faint); margin:0 0 6px 12px; }
        .gb-side-foot { margin-top:auto; display:flex; flex-direction:column; gap:10px; }
        .gb-side-user { font-size:14px; font-weight:800; color:var(--ink); padding:0 12px; overflow-wrap:anywhere; }
        .gb-logout { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; background:var(--paper-2); color:var(--teal-deep); border:1px solid var(--line); border-radius:11px; padding:0 14px; width:100%; font-family:'Nunito',sans-serif; font-weight:800; font-size:14px; cursor:pointer; }
        .gb-logout:hover { border-color:var(--teal); }

        /* Child chips (PH-02) */
        .gb-kids { display:flex; flex-wrap:wrap; gap:6px; }
        .gb-kid { flex:none; display:inline-flex; align-items:center; gap:8px; min-height:44px; padding:0 14px 0 6px; border-radius:999px; border:1px solid var(--line); background:var(--paper-2); color:var(--ink); text-decoration:none; font-weight:800; font-size:14px; }
        .gb-kid .av { width:32px; height:32px; border-radius:50%; background:var(--teal-tint); color:var(--teal-deep); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:15px; }
        .gb-kid[aria-current="true"] { background:var(--teal); border-color:var(--teal); color:#fff; }
        .gb-kid[aria-current="true"] .av { background:#fff; color:var(--teal-deep); }
        .gb-side .gb-kids { flex-direction:column; }
        .gb-kid .av { position:relative; }
        .gb-kid .dot { position:absolute; right:-2px; bottom:-2px; width:12px; height:12px; border-radius:50%; border:2px solid #fff; }
        .gb-kid .dot.good { background:#22c55e; } .gb-kid .dot.needs { background:var(--amber); } .gb-kid .dot.rest { background:#94a3b8; }
        .gb-kid.add { padding:0 14px; min-width:44px; justify-content:center; font-size:20px; color:var(--sea-deep); border-style:dashed; }
        .gb-kid .av.c0 { background:#fde68a; color:#4a3300; } .gb-kid .av.c1 { background:#a5f3fc; color:#0c2440; } .gb-kid .av.c2 { background:#fbcfe8; color:#5b1238; }

        .gb-main { flex:1; min-width:0; padding:28px 32px 40px; max-width:1080px; }

        /* Mobile */
        .gb-topbar, .gb-botnav, .gb-topkids { display:none; }
        @media (max-width:860px) {
            .gb-shell { flex-direction:column; }
            .gb-side { display:none; }
            .gb-main { padding:0 16px calc(96px + env(safe-area-inset-bottom)); max-width:100%; }
            .gb-topbar { display:flex; align-items:center; justify-content:space-between; gap:12px; position:sticky; top:0; z-index:100; min-height:58px; margin:0 -16px 12px; padding:0 16px; background:rgba(243,246,249,.94); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
            .gb-topchild { display:inline-flex; align-items:center; gap:8px; font-weight:800; font-size:15px; color:var(--ink); }
            .gb-topchild .av { width:30px; height:30px; border-radius:50%; background:var(--sea-tint); color:var(--sea-deep); display:flex; align-items:center; justify-content:center; font-size:14px; }
            .gb-topkids { display:flex; margin:0 0 14px; overflow-x:auto; }
            .gb-topkids .gb-kids { flex-wrap:nowrap; }
            .gb-botnav { display:flex; position:fixed; left:0; right:0; bottom:0; z-index:200; min-height:64px; padding-bottom:env(safe-area-inset-bottom); background:var(--paper-2); border-top:1px solid var(--line); box-shadow:0 -4px 20px -12px rgba(18,34,46,.25); }
            .gb-botnav a { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; text-decoration:none; color:var(--ink-faint); min-height:64px; font-size:13px; font-weight:800; }
            .gb-botnav a.is-active { color:var(--sea); }
            .gb-botnav a.is-active .g-ic { background:var(--sea-tint); border-radius:999px; padding:3px 12px; width:auto; box-sizing:content-box; }
            .gb-botnav a.is-active .g-ic { stroke-width:2.4; }
        }

        /* ── Shared parent-app components (one look on every page) ── */
        .g-page-h { font-size:clamp(26px,6vw,34px); color:var(--ink); margin:0 0 4px; font-family:'Fredoka','Nunito',sans-serif; font-weight:600; }
        .g-page-sub { font-size:16px; color:var(--ink-faint); font-weight:600; margin:0 0 20px; }
        .g-card { background:var(--paper-2); border:1px solid var(--line); border-radius:var(--radius); padding:20px; box-shadow:var(--shadow-sm); margin-bottom:14px; }
        .g-card h2 { font-size:19px; color:var(--ink); margin:0 0 4px; }
        .g-label { font-size:14px; font-weight:800; color:var(--ink-faint); margin:0 0 8px; }
        .g-p { font-size:16px; line-height:1.55; color:var(--ink-soft); }
        .g-muted { font-size:14px; color:var(--ink-faint); line-height:1.5; }
        .g-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:48px; padding:0 22px; border:0; border-radius:999px; background:var(--sea); color:#fff; font-family:'Nunito',sans-serif; font-weight:800; font-size:16px; text-decoration:none; cursor:pointer; }
        @media (hover:hover) { .g-btn:hover { background:var(--sea-deep); } }
        .g-btn-gold { background:var(--amber); color:var(--amber-ink); }
        .g-btn-light { background:#fff; color:var(--sea-deep); }
        .g-btn-light:hover { background:var(--sea-tint); }
        .g-btn-out { background:var(--paper-2); color:var(--teal-deep); border:1px solid var(--line); }
        .g-btn-out:hover { border-color:var(--teal); background:var(--paper-2); }
        .g-btn-quiet { background:transparent; color:var(--teal-deep); padding:0 6px; min-height:44px; }
        .g-btn-danger { background:var(--danger); color:#fff; }
        .g-btn-danger:hover { background:#8f1c13; }
        .g-btns { display:flex; flex-wrap:wrap; gap:10px; }
        .g-flash { background:var(--good-tint); border:1px solid var(--good); color:var(--good); border-radius:12px; padding:12px 16px; margin-bottom:14px; font-weight:800; font-size:15px; }
        .g-row { display:flex; align-items:center; gap:12px; min-height:56px; padding:10px 0; border-top:1px solid var(--line); text-decoration:none; color:var(--ink); }
        .g-row:first-of-type { border-top:0; }
        .g-row .g-ic { color:var(--teal); }
        .g-row-t { flex:1; font-size:16px; font-weight:700; }
        .g-row-s { display:block; font-size:14px; font-weight:600; color:var(--ink-faint); margin-top:2px; }
        a.g-row:hover .g-row-t { color:var(--teal-deep); }
        .g-badge { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:13px; font-weight:800; background:var(--teal-tint); color:var(--teal-deep); }
        .g-badge.good { background:var(--good-tint); color:var(--good); }
        .g-badge.warn { background:var(--warn-tint); color:var(--warn); }
        .g-field { margin-bottom:14px; }
        .g-field label { display:block; font-size:14px; font-weight:800; color:var(--ink-soft); margin-bottom:6px; }
        .g-field .opt { font-weight:600; color:var(--ink-faint); }
        .g-field input, .g-field select { width:100%; min-height:48px; font-family:'Nunito',sans-serif; font-size:16px; color:var(--ink); background:var(--paper-2); border:1px solid #b9c6d3; border-radius:11px; padding:10px 13px; }
        .g-field input:focus, .g-field select:focus { outline:none; border-color:var(--teal); box-shadow:0 0 0 3px var(--teal-tint); }
        .g-err { color:#b42318; font-size:14px; font-weight:700; margin:6px 0 0; }
        .g-switch { display:flex; align-items:center; justify-content:space-between; gap:14px; min-height:56px; padding:10px 0; border-top:1px solid var(--line); }
        .g-switch:first-of-type { border-top:0; }
        .g-switch > .g-btn { flex:none; }
        .g-switch-t { font-size:16px; font-weight:700; color:var(--ink); }
        .g-switch-t small { display:block; font-size:14px; font-weight:600; color:var(--ink-faint); margin-top:2px; }
        .g-toggle { position:relative; flex:none; box-sizing:content-box; width:52px; height:32px; border-radius:999px; border:6px solid transparent; background:#93a3b3; background-clip:padding-box; cursor:pointer; } /* 64×44 tap box, 52×32 track */
        .g-toggle::after { content:''; position:absolute; top:4px; left:4px; width:24px; height:24px; border-radius:50%; background:#fff; transition:left .15s; }
        .g-toggle[aria-checked="true"] { background:var(--teal); }
        .g-toggle[aria-checked="true"]::after { left:24px; }
        @media (prefers-reduced-motion: reduce) { .g-toggle::after { transition:none; } }
    </style>
    <x-mobile-base />
</head>
<body>
    @php
        $gbGuardian = auth()->user();
        $gbContext = app(\App\Services\Guardian\ChildContext::class);
        $gbKids = $gbGuardian ? $gbContext->children($gbGuardian) : collect();
        $gbChild = $gbGuardian ? $gbContext->current($gbGuardian) : null;
        $gbRoute = request()->route()?->getName();
        $gbTabs = [
            ['route' => 'guardian.dashboard', 'label' => 'Home', 'icon' => 'home', 'on' => ['guardian.dashboard']],
            ['route' => 'guardian.progress', 'label' => 'Progress', 'icon' => 'progress', 'on' => ['guardian.progress']],
            ['route' => 'guardian.class', 'label' => 'Class', 'icon' => 'class', 'on' => ['guardian.class', 'guardian.homework', 'guardian.past-papers*']],
            // PU-04: Family holds the children, the other parent, and the parent's own account (profile, updates, billing).
            ['route' => 'guardian.family', 'label' => 'Family', 'icon' => 'users', 'on' => ['guardian.family', 'guardian.account', 'guardian.children']],
        ];
    @endphp

    @php
        // PU-01: a chip per child — initial in a coloured circle and a status dot (green on course, amber
        // needs you, grey paused) — and a "+" chip, shown even for one child.
        $gbDots = app(\App\Services\Guardian\ChildStatusDot::class);
        $gbChipsHtml = null;   // built once, shown in the side bar and the top bar
        $gbChips = function () use ($gbKids, $gbChild, $gbRoute, $gbDots, &$gbChipsHtml) {
            if ($gbKids->isEmpty()) {
                return '';
            }
            if ($gbChipsHtml !== null) {
                return $gbChipsHtml;
            }
            $html = '<nav class="gb-kids" aria-label="Choose a child">';
            foreach ($gbKids->values() as $i => $kid) {
                $dot = $gbDots->for($kid);
                $html .= '<a class="gb-kid" href="'.e(route('guardian.child.select', ['child' => $kid->id, 'to' => $gbRoute])).'" aria-current="'.($gbChild?->id === $kid->id ? 'true' : 'false').'">'
                    .'<span class="av c'.($i % 3).'" aria-hidden="true">'.e(mb_strtoupper(mb_substr($kid->name, 0, 1))).'<span class="dot '.$dot['tone'].'"></span></span>'.e(explode(' ', trim($kid->name))[0])
                    .'<span class="sr-only"> · '.e($dot['label']).'</span></a>';
            }
            $html .= '<a class="gb-kid add" href="'.e(route('child.setup')).'" aria-label="Add a child">+</a>';

            return $gbChipsHtml = $html.'</nav>';
        };
    @endphp

    <div class="gb-shell">
        <aside class="gb-side">
            <a href="{{ route('guardian.dashboard') }}" class="gb-brand">
                <span class="gb-brand-mark"><x-guardian.icon name="anchor" :size="18" /></span>
                <span><span class="gb-brand-name">SmoothSeas</span><span class="gb-brand-tag">For parents</span></span>
            </a>
            @if ($gbKids->isNotEmpty())
                <div><p class="gb-side-label">Your children</p>{!! $gbChips() !!}</div>
            @endif
            <nav class="gb-nav" aria-label="Main">
                @foreach ($gbTabs as $tab)
                    <a href="{{ route($tab['route']) }}" class="gb-nav-link {{ request()->routeIs(...$tab['on']) ? 'is-active' : '' }}" @if (request()->routeIs(...$tab['on'])) aria-current="page" @endif>
                        <x-guardian.icon :name="$tab['icon']" /> {{ $tab['label'] }}
                    </a>
                @endforeach
            </nav>
            <div class="gb-side-foot">
                <span class="gb-side-user">{{ $gbGuardian?->name }}</span>
                <form method="POST" action="{{ route('logout') }}">@csrf<button class="gb-logout"><x-guardian.icon name="logout" :size="18" /> Log out</button></form>
            </div>
        </aside>

        <main class="gb-main">
            <div class="gb-topbar">
                <a href="{{ route('guardian.dashboard') }}" class="gb-brand"><span class="gb-brand-mark"><x-guardian.icon name="anchor" :size="18" /></span><span class="gb-brand-name">SmoothSeas</span></a>
            </div>
            @if ($gbKids->isNotEmpty())
                <div class="gb-topkids">{!! $gbChips() !!}</div>
            @endif
            {{ $slot }}
            {{-- PH-07: the help button sits at the end of the page, never over a card or a button. --}}
            @include('partials.help-button', ['placement' => 'docked'])
        </main>
    </div>

    <nav class="gb-botnav" aria-label="Main">
        @foreach ($gbTabs as $tab)
            <a href="{{ route($tab['route']) }}" class="{{ request()->routeIs(...$tab['on']) ? 'is-active' : '' }}" @if (request()->routeIs(...$tab['on'])) aria-current="page" @endif>
                <x-guardian.icon :name="$tab['icon']" :size="22" />{{ $tab['label'] }}
            </a>
        @endforeach
    </nav>
</body>
</html>

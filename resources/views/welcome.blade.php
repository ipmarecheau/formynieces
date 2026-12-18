<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @php
        $homeUrl = auth()->check()
            ? (auth()->user()->isStudent() ? route('student.voyage') : route('dashboard'))
            : route('login');
        $seoTitle = "SmoothSeas — chart your child's voyage to SEA";
        $seoDesc = 'SEA prep for Standards 3–5, all in one place: live classes with a real teacher, a smart tutor app, and free past-paper booklets — a clear route to exam day, from $'.config('classes.groups.foundation.price').' TTD a month.';
        $seoImage = asset('reels/child-reel-poster.png');
        $canonical = url('/');
        // Build @-prefixed schema.org keys via a variable so Blade never sees a literal
        // "@context"/"@type" token (it would treat them as directives).
        $k = '@';
        $ld = [
            $k.'context' => 'https://schema.org',
            $k.'graph' => [
                [
                    $k.'type' => 'Organization',
                    $k.'id' => $canonical.'#organization',
                    'name' => 'SmoothSeas',
                    'url' => $canonical,
                    'logo' => asset('images/voyage/companion/smooth.webp'),
                    'description' => 'SEA exam preparation for Trinidad & Tobago primary-school children.',
                    'areaServed' => 'TT',
                    'email' => config('legal.contact_email'),
                ],
                [
                    $k.'type' => 'WebSite',
                    $k.'id' => $canonical.'#website',
                    'name' => 'SmoothSeas',
                    'url' => $canonical,
                    'publisher' => [$k.'id' => $canonical.'#organization'],
                    'inLanguage' => 'en',
                ],
                [
                    $k.'type' => 'EducationalOrganization',
                    'name' => 'SmoothSeas',
                    'url' => $canonical,
                    'description' => 'SEA (Secondary Entrance Assessment) preparation for Trinidad & Tobago primary-school children (Standards 3–5): live teacher-led classes in Mathematics, English Language Arts and Writing, supported by a smart tutor app.',
                    'areaServed' => 'TT',
                ],
            ],
        ];
    @endphp
    <title>{{ $seoTitle }}</title>
    <meta name="description" content="{{ $seoDesc }}">
    <link rel="canonical" href="{{ $canonical }}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="SmoothSeas">
    <meta property="og:title" content="{{ $seoTitle }}">
    <meta property="og:description" content="{{ $seoDesc }}">
    <meta property="og:url" content="{{ $canonical }}">
    <meta property="og:image" content="{{ $seoImage }}">
    <meta property="og:locale" content="en_TT">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $seoTitle }}">
    <meta name="twitter:description" content="{{ $seoDesc }}">
    <meta name="twitter:image" content="{{ $seoImage }}">
    <script type="application/ld+json">{!! json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    @include('partials.theme')
    @php
        $signUpUrl = route('register');
        $parentAndroid = config('apps.parent.play_store') ?: config('apps.parent.apk');
        $parentIos = config('apps.parent.app_store') ?: config('apps.parent.testflight');
        // iPhone visitors see the iPhone route first (store, TestFlight beta, or the web app).
        $storeOrder = \App\Support\AppLinks::forRequest()->isIos() ? ['ios', 'android'] : ['android', 'ios'];
        $signUpChoices = \App\Services\Auth\SocialProviders::signUpChoices();
        $downloadQr = (new \chillerlan\QRCode\QRCode(new \chillerlan\QRCode\QROptions([
            'eccLevel' => \chillerlan\QRCode\Common\EccLevel::L,
            'scale' => 5,
            'addQuietzone' => false,
        ])))->render(url('/').'#get-the-app');
    @endphp
    <style>
        /* Mobile-first: base rules are for a 320px phone; min-width queries only add. */
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
            --ink: #0b1b24; --muted: #56697a; --line: #e6e1d7; --paper: #f7f5f0; --card: #fff;
            --teal: #0d8796; --teal-deep: #086773; --teal-soft: #e3f3f5; --sea: #071d27; --sea-2: #0b3443;
            --gold: #f5b301; --gold-ink: #2d2100; --live: #e0413a; --screen: #f4f8f9; --frame: #16232d;
            --font: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
            --gutter: 18px; --r: 22px;
        }
        html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
        body { font-family: var(--font); color: var(--ink); background: var(--paper); line-height: 1.55; font-size: 16px;
            -webkit-font-smoothing: antialiased; overflow-x: hidden; }
        img, video { display: block; max-width: 100%; }
        a { color: var(--teal); }
        h1, h2, h3 { font-weight: 800; line-height: 1.08; letter-spacing: -.025em; }
        h2 { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.6rem); }
        .wrap { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 var(--gutter); }
        .band { padding: 60px 0; }
        section[id], details[id] { scroll-margin-top: 76px; }
        .eyebrow { display: inline-block; font-weight: 800; font-size: .75rem; letter-spacing: .12em; text-transform: uppercase; color: var(--teal); margin-bottom: 12px; }
        .lede { color: var(--muted); font-size: 1.05rem; margin-top: 12px; }
        .head { text-align: center; max-width: 40rem; margin: 0 auto 30px; }

        /* Buttons: full-width, thumb-sized on phones; content-width from 600px. */
        .btn { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 54px; padding: 12px 24px;
            border-radius: 16px; font-family: var(--font); font-weight: 800; font-size: 1.02rem; text-decoration: none;
            border: 1.5px solid transparent; cursor: pointer; transition: transform .16s, background .16s, box-shadow .16s, border-color .16s; }
        .btn-primary { background: var(--gold); color: var(--gold-ink); box-shadow: 0 10px 24px -10px rgba(245,179,1,.7); }
        .btn-dark { background: var(--ink); color: #fff; }
        .btn-line { background: transparent; color: var(--ink); border-color: var(--line); }
        .btn-glass { background: rgba(255,255,255,.1); color: #fff; border-color: rgba(255,255,255,.22); }
        @media (hover: hover) {
            .btn-primary:hover { background: #ffc21a; transform: translateY(-1px); }
            .btn-dark:hover, .btn-line:hover, .btn-glass:hover { transform: translateY(-1px); }
            .btn-line:hover { border-color: var(--teal); color: var(--teal); }
        }
        a:focus-visible, button:focus-visible, summary:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }

        /* Store-style download badges */
        .badges { display: grid; grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: 10px; }
        .badge-store { display: flex; align-items: center; gap: 10px; min-height: 54px; padding: 8px 14px; border-radius: 14px;
            background: #000; color: #fff; text-decoration: none; border: 1px solid rgba(255,255,255,.18); line-height: 1.15; }
        .badge-store svg { flex: none; width: 24px; height: 24px; }
        .badge-store small { display: block; font-size: .68rem; font-weight: 600; opacity: .78; white-space: nowrap; }
        .badge-store strong { font-size: .95rem; font-weight: 800; white-space: nowrap; }
        .badge-store > span { min-width: 0; }
        .badge-store.soon { background: transparent; border-style: dashed; }
        @media (hover: hover) { a.badge-store:hover { border-color: var(--gold); } }

        /* ── Hero (dark) ── */
        .hero { position: relative; color: #fff; background: var(--sea); overflow: hidden; padding: 30px 0 52px; isolation: isolate; }
        .hero::before { content: ''; position: absolute; inset: -20% -40% auto; height: 120%; z-index: -1;
            background: radial-gradient(40% 40% at 20% 10%, rgba(13,135,150,.55), transparent 70%),
                        radial-gradient(35% 35% at 90% 30%, rgba(245,179,1,.22), transparent 70%),
                        radial-gradient(50% 50% at 60% 100%, rgba(19,163,180,.35), transparent 70%); }
        .chip { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; font-size: .8rem; font-weight: 700;
            background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); color: #d7e8ec; }
        .chip .pulse { width: 8px; height: 8px; border-radius: 50%; background: #3ddc84; box-shadow: 0 0 0 4px rgba(61,220,132,.2); }
        .hero h1 { font-size: clamp(2.3rem, 1.6rem + 3.6vw, 4rem); margin-top: 16px; }
        .hero h1 .hl { background: linear-gradient(90deg, #ffd25e, var(--gold)); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .hero .lede { color: #b9cdd4; }
        .hero-cta { display: grid; gap: 12px; margin-top: 24px; }
        .micro { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: .85rem; color: #a9bec6; font-weight: 600; }
        .micro span::before { content: '✓ '; color: #3ddc84; font-weight: 800; }
        .hero-or { font-size: .8rem; color: #8fa7b0; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; margin-top: 6px; }
        .hero-doors { margin-top: 18px; font-size: .9rem; color: #a9bec6; }
        .hero-doors a { color: #fff; font-weight: 700; }

        /* ── Phone + tablet map hero (LP-17): below the 960px desktop layout the voyage map leads,
           then a short promise and two side-by-side doors, so the whole pitch and both buttons fit a
           320×453 phone. Store badges, the long copy and sign-in links (they live in the menu) wait
           for the desktop layout. Scoped to .hero: the closing section reuses .hero-cta. ── */
        .hero-map, .h1-phone, .lede-phone, .door-short, .hero-tour { display: none; }
        @media (max-width: 959px) {
            .hero { padding: 0 0 28px; }
            .hero-map { display: block; position: relative; height: clamp(150px, 40vh, 380px); margin: 0 calc(-1 * var(--gutter)); }
            .hero-map img.map { width: 100%; height: 100%; object-fit: cover; object-position: 40% 50%; }
            .hero-map::after { content: ''; position: absolute; inset: auto 0 0; height: 40%; background: linear-gradient(rgba(7,29,39,0), var(--sea)); }
            .hero-map .smooth { position: absolute; right: 10px; bottom: -6px; z-index: 1; width: auto; height: 52%; }
            .hero-map .tag { position: absolute; left: 10px; top: 10px; z-index: 1; background: rgba(7,29,39,.85); color: #fde68a;
                font-size: .75rem; font-weight: 700; border-radius: 999px; padding: 4px 10px; }
            .hero .chip, .h1-wide, .lede-wide, .door-long, .hero .micro, .hero-or, .hero .badges, .hero-doors { display: none; }
            .h1-phone { display: inline; }
            .hero h1 { font-size: clamp(1.55rem, 1.1rem + 2.4vw, 2.6rem); margin-top: 4px; letter-spacing: -.015em; }
            .hero .lede-phone { display: block; font-size: clamp(.9rem, .8rem + .5vw, 1.1rem); line-height: 1.4; margin-top: 8px; color: #cfe3ea; }
            .hero .hero-cta { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 12px; max-width: 560px; }
            .hero .hero-cta > :not(.btn) { grid-column: 1 / -1; }
            .hero .hero-cta .btn { min-height: 52px; padding: 6px 8px; border-radius: 14px; }
            .door-short { display: flex; flex-direction: column; align-items: center; line-height: 1.15; text-align: center; }
            .door-short b { font-size: .95rem; font-weight: 800; }
            .door-short small { font-size: .75rem; font-weight: 700; opacity: .85; }
            .hero-tour { display: flex; align-items: center; justify-content: center; max-width: 560px; gap: 6px; min-height: 44px; margin-top: 2px;
                color: #fde68a; font-weight: 700; font-size: .9rem; text-decoration: none; }
            /* The shared bar, slimmer on this page's phones: name always shown; the hero's doors replace "Sign up". */
            .ss-nav .ss-nav-inner { height: 52px; }
            .ss-nav .ss-brand-word { display: inline; font-size: 17px; }
            .ss-nav .ss-brand img { width: 28px; height: 28px; }
            .ss-nav .ss-book { display: none; }
        }

        /* ── The study loop strip: app introduces, class clarifies, app tests and drills ── */
        .loop { margin: 30px auto 0; max-width: 880px; display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); list-style: none; padding: 0; }
        .loop li { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 12px 14px; font-size: .92rem; color: var(--muted); }
        .loop b { display: block; color: var(--ink); font-size: .98rem; }
        .loop .n { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--teal-soft); color: var(--teal-deep); font-weight: 800; font-size: .78rem; margin-right: 6px; }

        /* ── Two-tab showcase (LP-12): swipeable track + tabs that follow it ── */
        .showcase { margin-top: 36px; }
        .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; border-radius: 14px; max-width: 360px; margin: 0 auto 14px;
            background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); }
        .tab { min-height: 44px; border: 0; border-radius: 11px; background: transparent; color: #c6d7dc; font-family: var(--font);
            font-weight: 800; font-size: .92rem; cursor: pointer; transition: background .2s, color .2s; }
        .tab[aria-selected="true"] { background: #fff; color: var(--ink); }
        .track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; }
        .track::-webkit-scrollbar { display: none; }
        .slide { flex: 0 0 100%; scroll-snap-align: start; scroll-snap-stop: always; padding: 8px 30px 30px; }
        .slide-caption { text-align: center; color: #b9cdd4; font-size: .92rem; margin: 14px auto 0; max-width: 28rem; }
        .slide-caption strong { color: #fff; }

        /* Device mockups — pure CSS; text sizes follow the stage width (cqw). */
        .stage { position: relative; container-type: inline-size; aspect-ratio: 10 / 7.4; max-width: 600px; margin: 0 auto; font-family: var(--font); color: var(--ink); }
        .scr { position: absolute; inset: 0; overflow: hidden; background: var(--screen); font-size: 2.1cqw; line-height: 1.3; }
        .laptop { position: absolute; left: 6%; top: 0; width: 76%; }
        .laptop .lid { position: relative; aspect-ratio: 16 / 10; border: 1.4cqw solid var(--frame); border-radius: 2cqw 2cqw 0 0; background: var(--frame); }
        .laptop .lid .scr { border-radius: .6cqw; }
        .laptop .base { height: 2.2cqw; margin: 0 -7%; background: linear-gradient(#d5dce1, #8f9ba5); border-radius: 0 0 2.4cqw 2.4cqw; }
        .tablet { position: absolute; right: 0; top: 20%; width: 34%; aspect-ratio: 3 / 4; border: 1.3cqw solid var(--frame); border-radius: 3cqw;
            background: var(--frame); box-shadow: 0 3cqw 6cqw rgba(0,0,0,.35); }
        .tablet .scr { border-radius: 1.6cqw; }
        .phone { position: absolute; left: 0; bottom: 0; width: 22%; aspect-ratio: 9 / 18.5; border: 1.1cqw solid var(--frame); border-radius: 3.6cqw;
            background: var(--frame); box-shadow: 0 3cqw 6cqw rgba(0,0,0,.4); }
        .phone .scr { border-radius: 2.6cqw; font-size: 1.55cqw; }
        .bar { display: flex; align-items: center; gap: 1cqw; padding: 1.4cqw 1.8cqw; background: #fff; border-bottom: 1px solid #e3eaee; font-weight: 800; }
        .dot { width: 1.6cqw; height: 1.6cqw; border-radius: 50%; background: var(--teal); flex: none; }
        .pad { padding: 1.6cqw 1.8cqw; display: grid; gap: 1.2cqw; }
        .card { background: #fff; border-radius: 1.2cqw; padding: 1.2cqw 1.4cqw; border: 1px solid #e3eaee; }
        .meter { height: 1.1cqw; border-radius: 1cqw; background: #e3eaee; overflow: hidden; margin-top: .6cqw; }
        .meter i { display: block; height: 100%; background: var(--teal); border-radius: inherit; }
        .meter.gold i { background: var(--gold); }
        .row { display: flex; justify-content: space-between; gap: 1cqw; font-weight: 700; }
        .muted { color: var(--muted); font-weight: 600; }
        .map { position: absolute; inset: 0; background: url('{{ asset('images/voyage/overworld.webp') }}') 38% center / cover; }
        .map-chip { position: absolute; left: 6%; right: 6%; bottom: 6%; background: rgba(255,255,255,.95); border-radius: 1.4cqw; padding: 1.2cqw;
            font-weight: 800; font-size: 1.8cqw; text-align: center; }
        .task { display: flex; align-items: center; gap: .8cqw; background: #fff; border-radius: 1cqw; padding: .9cqw; font-weight: 700; border: 1px solid #e3eaee; }
        .tick { width: 2cqw; height: 2cqw; border-radius: 50%; flex: none; border: .35cqw solid var(--teal); }
        .tick.done { background: var(--teal); }
        .mascot { width: 7cqw; margin: .6cqw auto 0; }
        .stage.wide .laptop { left: 3%; width: 94%; }
        .call { position: absolute; inset: 0; background: #0f1b24; display: grid; grid-template-columns: 3fr 1fr; grid-template-rows: 1fr auto;
            gap: 1cqw; padding: 1.2cqw; font-size: 1.7cqw; color: #fff; }
        .board { position: relative; border-radius: 1.2cqw; background: #fdfcf8; color: var(--ink); display: grid; place-items: center; font-size: 6cqw; font-weight: 800; }
        .board small { position: absolute; top: 1.4cqw; left: 1.6cqw; font-size: 1.6cqw; font-weight: 800; color: var(--muted); }
        .teacher { position: absolute; right: 1.4cqw; bottom: 1.4cqw; width: 26%; aspect-ratio: 4 / 3; border-radius: 1cqw;
            background: linear-gradient(160deg, #2b8a96, #0a5f6b); display: grid; place-items: center; border: .35cqw solid #fff; }
        .face { width: 38%; aspect-ratio: 1; border-radius: 50%; background: #c98d5d; box-shadow: 0 2.4cqw 0 .6cqw #23404d; }
        .who { position: absolute; left: .8cqw; bottom: .6cqw; font-size: 1.3cqw; font-weight: 800; color: #fff; }
        .live { position: absolute; top: 1.4cqw; right: 1.6cqw; display: inline-flex; align-items: center; gap: .6cqw; padding: .4cqw 1cqw;
            border-radius: 1cqw; background: var(--live); color: #fff; font-size: 1.4cqw; font-weight: 800; }
        .live::before { content: ''; width: 1cqw; height: 1cqw; border-radius: 50%; background: #fff; }
        .kids { display: grid; gap: 1cqw; grid-template-rows: repeat(4, 1fr); }
        .kid { position: relative; border-radius: 1cqw; display: grid; place-items: center; font-weight: 800; font-size: 2.2cqw; }
        .kid:nth-child(1) { background: #335c81; } .kid:nth-child(2) { background: #7a4f9a; }
        .kid:nth-child(3) { background: #2f7d5b; } .kid:nth-child(4) { background: #9a5b2f; }
        .hand { position: absolute; top: .5cqw; right: .6cqw; font-size: 1.8cqw; }
        .controls { grid-column: 1 / -1; display: flex; justify-content: center; gap: 1.4cqw; padding: .4cqw 0; }
        .controls i { width: 3.4cqw; height: 3.4cqw; border-radius: 50%; background: #2a3a46; }
        .controls i.end { background: var(--live); width: 5cqw; border-radius: 2cqw; }

        /* ── Steps (LP-14): a vertical timeline on phones, three columns from 760px ── */
        .steps { list-style: none; display: grid; gap: 14px; counter-reset: step; }
        .step { position: relative; background: var(--card); border: 1px solid var(--line); border-radius: var(--r); padding: 20px 18px 20px 68px; }
        .step::before { counter-increment: step; content: counter(step); position: absolute; left: 18px; top: 18px; width: 34px; height: 34px;
            border-radius: 11px; background: var(--ink); color: #fff; display: grid; place-items: center; font-weight: 800; }
        .step h3 { font-size: 1.15rem; letter-spacing: -.01em; }
        .step p { color: var(--muted); margin-top: 4px; font-size: .97rem; }
        .step .btn { margin-top: 14px; min-height: 48px; font-size: .95rem; }
        .step .time { display: inline-block; margin-left: 6px; padding: 2px 8px; border-radius: 999px; background: var(--teal-soft); color: var(--teal-deep);
            font-size: .72rem; font-weight: 800; vertical-align: middle; letter-spacing: 0; }

        /* ── Get the apps (LP-15) ── */
        .apps { display: grid; gap: 14px; }
        .app { min-width: 0; background: var(--card); border: 1px solid var(--line); border-radius: var(--r); padding: 20px 18px; }
        .app-top { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
        .app-icon { width: 48px; height: 48px; border-radius: 13px; flex: none; display: grid; place-items: center; background: var(--sea); }
        .app-icon img { width: 34px; height: 34px; }
        .app-icon.kids { background: var(--gold); }
        .app h3 { font-size: 1.1rem; letter-spacing: -.01em; }
        .app-top p { color: var(--muted); font-size: .88rem; }
        .app .badges .badge-store { background: var(--ink); }
        .app .badges .badge-store.soon { background: transparent; color: var(--muted); border-color: #cfc8ba; }
        .how { margin-top: 18px; display: grid; gap: 8px; }
        .how details { background: var(--card); border: 1px solid var(--line); border-radius: 16px; }
        .how summary { list-style: none; cursor: pointer; min-height: 52px; display: flex; align-items: center; justify-content: space-between;
            padding: 0 16px; font-weight: 800; }
        .how summary::-webkit-details-marker { display: none; }
        .how summary::after { content: '+'; font-size: 1.3rem; color: var(--teal); }
        .how details[open] summary::after { content: '–'; }
        .how ol { padding: 0 16px 16px 36px; color: var(--muted); display: grid; gap: 4px; font-size: .95rem; }
        .how strong { color: var(--ink); }
        .qr { display: none; }
        .web-note { margin-top: 16px; text-align: center; color: var(--muted); font-size: .92rem; }

        /* ── Bento: one plan ── */
        .bento { display: grid; gap: 10px; grid-template-columns: 1fr 1fr; }
        .tile.price, .tile.assist { grid-column: 1 / -1; }
        .tile { background: var(--card); border: 1px solid var(--line); border-radius: var(--r); padding: 18px 16px; }
        .tile h3 { font-size: 1rem; }
        .tile h3 { letter-spacing: -.01em; }
        .tile p { color: var(--muted); font-size: .95rem; margin-top: 6px; }
        .tile .ico { width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; background: var(--teal-soft); font-size: 1.2rem; margin-bottom: 12px; }
        .tile.price { background: var(--sea); color: #fff; border-color: var(--sea); position: relative; overflow: hidden; isolation: isolate; }
        .tile.price::before { content: ''; position: absolute; inset: auto -30% -50% auto; width: 80%; aspect-ratio: 1; z-index: -1;
            background: radial-gradient(circle, rgba(13,135,150,.6), transparent 65%); }
        .tile.price .name { font-size: .75rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #7fd3dd; }
        .tile.price .amt { font-size: 2.6rem; font-weight: 800; letter-spacing: -.03em; margin-top: 6px; }
        .tile.price .prices { display: grid; gap: 10px; margin-top: 12px; }
        .tile.price .price-row { display: flex; flex-direction: column; gap: 2px; padding: 12px 14px; border-radius: 14px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); }
        .tile.price .price-row span { font-size: .85rem; font-weight: 700; color: #a9bec6; }
        .tile.price .price-row strong { font-size: 1.7rem; font-weight: 800; letter-spacing: -.03em; }
        .tile.price .price-row small { font-size: .9rem; font-weight: 700; color: #a9bec6; letter-spacing: 0; }
        .tile.price .amt span { font-size: 1rem; font-weight: 700; color: #a9bec6; letter-spacing: 0; }
        .tile.price p { color: #b9cdd4; }
        .tile.price .btn { margin-top: 18px; }
        .tile.assist { background: var(--teal-soft); border-color: #cbe7eb; }
        .tile.assist h3 { color: var(--teal-deep); }

        /* ── Video (LP-13) ── */
        .reel { border-radius: var(--r); overflow: hidden; background: var(--sea); aspect-ratio: 16 / 10; box-shadow: 0 24px 50px -20px rgba(7,29,39,.45); }
        .reel video { width: 100%; height: 100%; object-fit: cover; }
        .reel-picks { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
        .reel-pick { min-height: 48px; border-radius: 14px; border: 1.5px solid var(--line); background: var(--card); color: var(--ink);
            font-family: var(--font); font-weight: 800; font-size: .9rem; cursor: pointer; padding: 8px 10px; }
        .reel-pick[aria-pressed="true"] { border-color: var(--ink); background: var(--ink); color: #fff; }

        /* ── Close ── */
        .close { background: var(--sea); color: #fff; text-align: center; position: relative; overflow: hidden; isolation: isolate; }
        .close::before { content: ''; position: absolute; inset: 0; z-index: -1;
            background: radial-gradient(50% 70% at 50% 0%, rgba(13,135,150,.5), transparent 70%); }
        .close .lede { color: #b9cdd4; }
        .close .hero-cta { max-width: 420px; margin-inline: auto; }
        .close .sub { color: #a9bec6; font-size: .9rem; margin-top: 16px; }
        .close .sub a { color: #fff; font-weight: 700; }


        /* ── Wider screens build up from the phone layout ── */
        @media (min-width: 600px) {
            :root { --gutter: 28px; }
            .band { padding: 80px 0; }
            .hero-cta { grid-template-columns: auto; justify-content: start; }
            .badges { max-width: 400px; }
            .apps { grid-template-columns: 1fr 1fr; }
            .bento { gap: 12px; }
            .tile { padding: 22px 20px; }
            .tile h3 { font-size: 1.12rem; }
            .close .hero-cta { display: flex; flex-wrap: wrap; justify-content: center; max-width: none; }
        }
        @media (min-width: 760px) {
            .steps { grid-template-columns: repeat(3, 1fr); }
            .step { padding: 70px 20px 22px; display: flex; flex-direction: column; }
            .step .btn { margin-top: auto; align-self: flex-start; }
            .step p { margin-bottom: 14px; }
        }
        @media (min-width: 960px) {
            .hero { padding: 64px 0 84px; }
            .hero-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 40px; align-items: center; }
            /* Text left, showcase right, the study-loop strip full width underneath. Without
               explicit placement the strip took column 2 and squeezed the H1 to one word a line. */
            .hero-grid > :first-child { grid-column: 1; grid-row: 1; }
            .showcase { margin-top: 0; grid-column: 2; grid-row: 1; min-width: 0; }
            .loop { grid-column: 1 / -1; grid-row: 2; margin-top: 0; width: 100%; max-width: none; grid-template-columns: repeat(4, 1fr); }
            .bento { grid-template-columns: repeat(3, 1fr); }
            .tile.price { grid-column: 1; grid-row: 1 / span 2; display: flex; flex-direction: column; }
            .tile.price .btn { margin-top: auto; }
            .tile.assist { grid-column: 2 / -1; }
            .apps-grid { display: grid; grid-template-columns: 1fr 1fr 240px; gap: 14px; align-items: stretch; }
            .apps { grid-column: 1 / 3; }
            .qr { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; text-align: center;
                background: var(--sea); color: #fff; border-radius: var(--r); padding: 20px; }
            .qr img { width: 150px; height: 150px; background: #fff; padding: 10px; border-radius: 14px; }
            .qr p { font-size: .88rem; color: #b9cdd4; }
            .qr strong { font-size: 1rem; }
            .reel-wrap { max-width: 820px; margin: 0 auto; }
        }
        @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            *, *::before, *::after { transition: none !important; animation: none !important; }
        }
    </style>
</head>
<body>

@include('partials.signed-in-bar')
@include('partials.site-nav')

<main>
<!-- ══ HERO: sign up first, the app right beside it ══ -->
<section class="hero">
    <div class="wrap hero-grid">
        <div>
            {{-- LP-17: phones and tablets. The 1×1 source keeps wider screens from downloading the map. --}}
            <div class="hero-map">
                <picture>
                    <source media="(min-width: 960px)" srcset="data:image/gif;base64,R0lGODlhAQABAAAAACw=">
                    <img class="map" src="{{ asset('images/landing/hero-map.webp') }}" alt="Your child's voyage map: islands joined by a sea route" width="960" height="536" fetchpriority="high">
                </picture>
                <span class="tag">Your child's map to SEA</span>
                <picture>
                    <source media="(min-width: 960px)" srcset="data:image/gif;base64,R0lGODlhAQABAAAAACw=">
                    <img class="smooth" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="Smooth the turtle cheering" width="373" height="512">
                </picture>
            </div>
            <span class="chip"><span class="pulse" aria-hidden="true"></span>SEA prep · Standards 3, 4 &amp; 5 · 🇹🇹</span>
            <h1><span class="h1-wide">Your child's SEA prep, <span class="hl">ready tonight.</span></span><span class="h1-phone">SEA prep your child will want to do.</span></h1>
            <p class="lede lede-wide">Live classes with a real teacher, a smart daily tutor app on any device, and every past-paper booklet. Sign up in about 2 minutes and your child can start today.</p>
            <p class="lede lede-phone">A real teacher 3 evenings a week, plus a daily practice voyage.</p>

            <div class="hero-cta" data-hero-cta>
                @auth
                    <a class="btn btn-primary" href="{{ $homeUrl }}">Go to your dashboard →</a>
                @else
                    {{-- LP-09: two doors side by side, each straight into its own sign-up path. --}}
                    <a class="btn btn-primary" href="{{ $signUpUrl }}"><span class="door-long">I'm a parent: create your account →</span><span class="door-short"><b>I'm a parent</b><small>Set up my child</small></span></a>
                    <a class="btn btn-glass" href="{{ route('student.onboard') }}"><span class="door-long">I'm a student: start free for {{ \App\Models\User::PENDING_GRACE_DAYS }} days →</span><span class="door-short"><b>I'm a student</b><small>Start free · {{ \App\Models\User::PENDING_GRACE_DAYS }} days</small></span></a>
                    <div class="micro"><span>About 2 minutes</span><span>{{ $signUpChoices === 'email' ? 'Just an email and password' : ucfirst(\App\Services\Auth\SocialProviders::signUpChoices(2)) }}</span><span>From ${{ config('classes.groups.foundation.price') }} TTD a month, all 3 subjects</span></div>
                    <p class="hero-or">or get the app</p>
                    <div class="badges">
                        @foreach ($storeOrder as $store)
                            @include('partials.landing-store-badges', $store === 'android'
                                ? ['url' => $parentAndroid, 'store' => 'android']
                                : ['url' => $parentIos, 'store' => 'ios', 'beta' => ! config('apps.parent.app_store') && config('apps.parent.testflight')])
                        @endforeach
                    </div>
                @endauth
            </div>
            <a class="hero-tour" href="#tour" data-tour-link>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Watch the 40-second tour
            </a>
            @guest
                <p class="hero-doors">Already have an account? <a href="{{ route('login') }}">Parent sign in</a> · <a href="{{ route('student.login') }}">Student sign in</a></p>
            @endguest
        </div>

        <!-- One study loop: the app and the class are one product -->
        <ol class="loop" aria-label="How every topic is learned">
            <li><b><span class="n">1</span>The app introduces it</b>Before class, a short lesson and first questions.</li>
            <li><b><span class="n">2</span>The class clarifies it</b>Live with the teacher, the same night.</li>
            <li><b><span class="n">3</span>The app tests and drills it</b>Until it sticks, with a re-teach when it doesn't.</li>
            <li><b><span class="n">4</span>You see every step</b>Topic by topic, with a weekly teacher's note.</li>
        </ol>

        <!-- Two-tab showcase: the app on every device / live classes -->
        <div class="showcase" data-showcase>
            <div class="tabs" role="tablist" aria-label="What your child gets">
                <button class="tab" role="tab" id="tab-app" aria-controls="slide-app" aria-selected="true" tabindex="0">📱 The app</button>
                <button class="tab" role="tab" id="tab-live" aria-controls="slide-live" aria-selected="false" tabindex="-1">🎥 Live classes</button>
            </div>
            <div class="track" data-track>
                <div class="slide" role="tabpanel" id="slide-app" aria-labelledby="tab-app">
                    <div class="stage" role="img" aria-label="SmoothSeas on a laptop, a tablet and a phone">
                        <div class="laptop">
                            <div class="lid"><div class="scr">
                                <div class="bar"><span class="dot"></span>SmoothSeas Parent <span class="muted" style="margin-left:auto">This week</span></div>
                                <div class="pad">
                                    <div class="card"><div class="row"><span>Math</span><span>72%</span></div><div class="meter"><i style="width:72%"></i></div></div>
                                    <div class="card"><div class="row"><span>ELA</span><span>64%</span></div><div class="meter"><i style="width:64%"></i></div></div>
                                    <div class="card"><div class="row"><span>Writing</span><span>58%</span></div><div class="meter gold"><i style="width:58%"></i></div></div>
                                    <div class="card"><strong>Teacher's note</strong> <span class="muted">— Strong fractions this week. Next: word problems.</span></div>
                                </div>
                            </div></div>
                            <div class="base"></div>
                        </div>
                        <div class="tablet"><div class="scr">
                            <div class="map"></div>
                            <div class="map-chip">Day 12 · Coral Reef 🐢</div>
                        </div></div>
                        <div class="phone"><div class="scr">
                            <div class="bar" style="font-size:1.5cqw">Today's orders</div>
                            <div class="pad" style="gap:.8cqw;padding:1cqw">
                                <div class="task"><span class="tick done"></span>Reading</div>
                                <div class="task"><span class="tick done"></span>Fractions</div>
                                <div class="task"><span class="tick"></span>Writing</div>
                                <img class="mascot" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="" loading="lazy">
                            </div>
                        </div></div>
                    </div>
                    <p class="slide-caption"><strong>Phone, tablet or laptop.</strong> Daily practice for your child, a clear progress view for you.</p>
                </div>

                <div class="slide" role="tabpanel" id="slide-live" aria-labelledby="tab-live" aria-hidden="true">
                    <div class="stage wide" role="img" aria-label="A teacher leading a live class, shown on a laptop">
                        <div class="laptop">
                            <div class="lid"><div class="scr"><div class="call">
                                <div class="board">
                                    <small>Live class · Fractions</small>
                                    ¾ + ⅛ = ?
                                    <span class="live">LIVE</span>
                                    <div class="teacher"><span class="face"></span><span class="who">Teacher</span></div>
                                </div>
                                <div class="kids">
                                    <div class="kid">AT<span class="hand">✋</span></div>
                                    <div class="kid">JR</div>
                                    <div class="kid">KM</div>
                                    <div class="kid">DS</div>
                                </div>
                                <div class="controls"><i></i><i></i><i></i><i class="end"></i></div>
                            </div></div></div>
                            <div class="base"></div>
                        </div>
                    </div>
                    <p class="slide-caption"><strong>3 live classes a week</strong> — Monday, Wednesday and Friday evenings — with a real SEA teacher, who grades the work and decides what comes next. <a href="#timetable" style="color:#fff">See the timetable</a></p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ══ STEPS ══ -->
<section class="band" id="start">
    <div class="wrap">
        <div class="head">
            <span class="eyebrow">Getting started</span>
            <h2>Up and running in 3 steps</h2>
        </div>
        <ol class="steps">
            <li class="step">
                <h3>Create your account <span class="time">2 min</span></h3>
                <p>{{ $signUpChoices === 'email' ? 'Sign up with your email address and a password.' : 'Sign up with '.str_replace(' or email', ' or your email', $signUpChoices).'.' }}</p>
                @guest<a class="btn btn-primary" href="{{ $signUpUrl }}">Create your account</a>@endguest
            </li>
            <li class="step">
                <h3>Add your child <span class="time">1 min</span></h3>
                <p>Tell us their Standard and exam year. We create their own login, and a short placement finds where they stand.</p>
            </li>
            <li class="step">
                <h3>Get the apps</h3>
                <p>SmoothSeas Parent for you, SmoothSeas Kids for your child — or just use the website.</p>
                <a class="btn btn-line" href="#get-the-app">See download options ↓</a>
            </li>
        </ol>
        <p class="lede" style="text-align:center;font-size:.95rem;margin-top:22px">From there it's a clear route to SEA day: live classes each week, daily practice in the app, and teacher feedback you can see — with an accelerated track for Standard 5.</p>
    </div>
</section>

<!-- ══ CLASS TIMETABLE (LP-16) ══ -->
<section class="band" id="timetable" style="padding-top:0">
    <div class="wrap">
        <div class="head">
            <span class="eyebrow">Live classes</span>
            <h2>The class timetable</h2>
            <p class="lede">Two classes, three evenings a week, with a real SEA teacher.</p>
        </div>
        @include('partials.class-timetable')
    </div>
</section>

<!-- ══ GET THE APPS ══ -->
<section class="band" id="get-the-app" style="padding-top:0">
    <div class="wrap">
        <div class="head">
            <span class="eyebrow">Download</span>
            <h2>Get SmoothSeas on Android &amp; iPhone</h2>
        </div>
        <div class="apps-grid">
            <div class="apps">
                @foreach (['parent' => 'For you — progress, teacher notes and your child\'s login.', 'kids' => 'For your child — daily practice, lessons and their voyage map.'] as $app => $blurb)
                    <div class="app">
                        <div class="app-top">
                            <span class="app-icon {{ $app }}"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt=""></span>
                            <div><h3>{{ config("apps.$app.name") }}</h3><p>{{ $blurb }}</p></div>
                        </div>
                        <div class="badges">
                            @foreach ($storeOrder as $store)
                                @include('partials.landing-store-badges', $store === 'android'
                                    ? ['url' => config("apps.$app.play_store") ?: config("apps.$app.apk"), 'store' => 'android']
                                    : ['url' => config("apps.$app.app_store") ?: config("apps.$app.testflight"), 'store' => 'ios', 'beta' => ! config("apps.$app.app_store") && config("apps.$app.testflight")])
                            @endforeach
                        </div>
                    </div>
                @endforeach
            </div>
            <div class="qr" aria-hidden="true">
                <img src="{{ $downloadQr }}" alt="" width="150" height="150">
                <strong>On your computer?</strong>
                <p>Scan with your phone's camera to get the apps.</p>
            </div>
        </div>
        <div class="how">
            @unless (config('apps.parent.play_store'))
                <details data-platform="android">
                    <summary>How to install on Android</summary>
                    <ol>
                        <li>Tap <strong>Android</strong> above on your phone or tablet.</li>
                        <li>Open the downloaded file. If asked, allow <strong>Install from this source</strong>.</li>
                        <li>Open SmoothSeas and sign in. Google Play listing coming soon.</li>
                    </ol>
                </details>
            @endunless
            @unless (config('apps.parent.app_store'))
                <details data-platform="ios" id="ios">
                    <summary>iPhone &amp; iPad — use the web app (App Store coming soon)</summary>
                    <ol>
                        <li>Open <strong>{{ parse_url(url('/'), PHP_URL_HOST) }}</strong> in Safari (children: <strong>{{ parse_url(url('/'), PHP_URL_HOST) }}/go</strong>).</li>
                        <li>Tap <strong>Share</strong>, then <strong>Add to Home Screen</strong> — SmoothSeas gets its own icon.</li>
                        <li>Open SmoothSeas from your home screen and sign in.</li>
                    </ol>
                    @if (config('apps.parent.testflight') || config('apps.kids.testflight'))
                        <p style="margin-top:8px">Want to try the iPhone apps early? Join the beta on TestFlight:
                            @if (config('apps.parent.testflight'))<a href="{{ config('apps.parent.testflight') }}" rel="noopener">Parent app</a>@endif
                            @if (config('apps.parent.testflight') && config('apps.kids.testflight')) · @endif
                            @if (config('apps.kids.testflight'))<a href="{{ config('apps.kids.testflight') }}" rel="noopener">Kids app</a>@endif
                        </p>
                    @endif
                </details>
            @endunless
        </div>
        <p class="web-note">On a laptop or computer? Nothing to install — any device can use SmoothSeas in the web browser.</p>
    </div>
</section>

<!-- ══ ONE PLAN (bento) ══ -->
<section class="band" id="plan" style="padding-top:0">
    <div class="wrap">
        <div class="head">
            <span class="eyebrow">One plan</span>
            <h2>Everything aboard in one plan</h2>
        </div>
        <div class="bento">
            <div class="tile price">
                <div class="name">All-Inclusive Pass</div>
                <div class="prices">
                    @foreach (config('classes.groups') as $group)
                        <div class="price-row"><span>{{ $group['name'] }}</span><strong>${{ $group['price'] }} {{ config('classes.currency') }} <small>/ month</small></strong></div>
                    @endforeach
                </div>
                <p>All 3 SEA subjects covered — Math, ELA &amp; Writing. Billed monthly by our team.</p>
                @auth
                    <a class="btn btn-primary" href="{{ $homeUrl }}">Go to your dashboard →</a>
                @else
                    <a class="btn btn-primary" href="{{ $signUpUrl }}">Create your account →</a>
                @endauth
            </div>
            <div class="tile"><div class="ico">🎥</div><h3>3 live classes a week</h3><p>Taught by a real SEA teacher.</p></div>
            <div class="tile"><div class="ico">📱</div><h3>Smart tutor app</h3><p>Daily practice between classes, on any device.</p></div>
            <div class="tile"><div class="ico">📚</div><h3>Free past-paper booklets</h3><p>Real exam practice, included.</p></div>
            <div class="tile"><div class="ico">🧭</div><h3>A path built for your child</h3><p>Starts from their placement, adapts as they go.</p></div>
            <div class="tile assist">
                <h3>The app assists. The teacher teaches.</h3>
                <p>The app helps your child practise every day, and its tutor marks their daily writing and flags what they miss; the teacher runs the classes, marks homework and decides what comes next.</p>
            </div>
        </div>
    </div>
</section>

<!-- ══ VIDEO ══ -->
<section class="band" id="tour" style="padding-top:0">
    <div class="wrap reel-wrap">
        <div class="head">
            <span class="eyebrow">See it in action</span>
            <h2>A 40-second tour</h2>
        </div>
        <div class="reel">
            {{-- The poster is a ~50 KB WebP (the 900 KB PNG stays for og:image only), and it is only
                 fetched when the tour scrolls near the screen. --}}
            <video controls playsinline preload="none" data-lazy-poster="{{ asset('reels/child-reel-poster.webp') }}" width="960" height="600" data-reel>
                <source src="{{ asset('reels/child-reel.webm') }}" type="video/webm">
                <source src="{{ asset('reels/child-reel.mp4') }}" type="video/mp4">
            </video>
        </div>
        <div class="reel-picks" role="group" aria-label="Choose a tour">
            <button class="reel-pick" type="button" aria-pressed="true"
                data-poster="{{ asset('reels/child-reel-poster.webp') }}" data-webm="{{ asset('reels/child-reel.webm') }}" data-mp4="{{ asset('reels/child-reel.mp4') }}"
                data-mobile-poster="{{ asset('reels/child-reel-mobile-poster.webp') }}" data-mobile-webm="{{ asset('reels/child-reel-mobile.webm') }}" data-mobile-mp4="{{ asset('reels/child-reel-mobile.mp4') }}" data-reel-pick>▶ Your child's day</button>
            <button class="reel-pick" type="button" aria-pressed="false"
                data-poster="{{ asset('reels/parent-reel-poster.webp') }}" data-webm="{{ asset('reels/parent-reel.webm') }}" data-mp4="{{ asset('reels/parent-reel.mp4') }}" data-reel-pick>▶ Your parent view</button>
        </div>
    </div>
</section>

<!-- ══ CLOSE ══ -->
<section class="band close">
    <div class="wrap">
        <h2>Set your child's course for SEA.</h2>
        @auth
            <p class="lede">Your child's voyage is already under way.</p>
            <div class="hero-cta"><a class="btn btn-primary" href="{{ $homeUrl }}">Go to your dashboard →</a></div>
        @else
            <p class="lede">Create your account now — your child can be practising tonight.</p>
            <div class="hero-cta">
                <a class="btn btn-primary" href="{{ $signUpUrl }}">I'm a parent: create your account →</a>
                <a class="btn btn-glass" href="{{ route('student.onboard') }}">I'm a student: start free for {{ \App\Models\User::PENDING_GRACE_DAYS }} days →</a>
            </div>
            <p class="sub"><a href="#get-the-app">Get the app</a></p>
            <p class="sub">Prefer to talk first? <a href="{{ route('book.call') }}">Book a free call</a> — 15 minutes with our team.</p>
        @endauth
        <p class="sub">Students can start on their own, with live classes included for {{ \App\Models\User::PENDING_GRACE_DAYS }} days. We'll email their grown-up to say yes. Already sailing? <a href="{{ route('student.login') }}">Student sign in</a>.</p>
        <p class="sub">Questions? <a href="{{ route('faq') }}">Read the Parent FAQ</a> or <a href="{{ route('contact') }}">message our team</a>.</p>
    </div>
</section>
</main>

@include('partials.site-footer')

@include('partials.cta-bar')

<script>
    (function () {
        // LP-15: lead with the visitor's own platform's download help.
        var ua = navigator.userAgent;
        var platform = /android/i.test(ua) ? 'android' : (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) ? 'ios' : '';
        if (platform) {
            var help = document.querySelector('.how details[data-platform="' + platform + '"]');
            if (help) { help.open = true; help.parentNode.prepend(help); }
        }

        // LP-12 showcase: the track scrolls (swipe), the tabs follow it; tabs and arrow keys move it.
        var root = document.querySelector('[data-showcase]');
        if (root) {
            var track = root.querySelector('[data-track]');
            var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
            var slides = Array.prototype.slice.call(track.children);
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            var mark = function (i) {
                tabs.forEach(function (t, n) { t.setAttribute('aria-selected', n === i ? 'true' : 'false'); t.tabIndex = n === i ? 0 : -1; });
                slides.forEach(function (s, n) { s.setAttribute('aria-hidden', n === i ? 'false' : 'true'); });
            };
            var go = function (i, focus) {
                track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
                mark(i);
                if (focus) { tabs[i].focus(); }
            };
            tabs.forEach(function (t, i) {
                t.addEventListener('click', function () { go(i, false); });
                t.addEventListener('keydown', function (e) {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                        e.preventDefault();
                        go((i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length, true);
                    }
                });
            });
            var tick;
            track.addEventListener('scroll', function () {
                clearTimeout(tick);
                tick = setTimeout(function () { mark(Math.round(track.scrollLeft / track.clientWidth)); }, 60);
            }, { passive: true });
        }

        // LP-13 tour: swap reels; nothing starts until the visitor presses play.
        var video = document.querySelector('[data-reel]');
        // LP-17: on phones and tablets the tour plays full screen, from the hero's tour link or the
        // player's own play button. Without playsinline, iPhone Safari plays it full screen itself;
        // elsewhere the Fullscreen API does, inside the tap that started it.
        var small = window.matchMedia('(max-width: 959px)');
        var tourLink = document.querySelector('[data-tour-link]');
        var fullScreen = function () {
            if (document.fullscreenElement || document.webkitFullscreenElement) { return; }
            try {
                if (video.requestFullscreen) {
                    var asked = video.requestFullscreen();
                    if (asked && asked.catch) { asked.catch(function () {}); }
                } else if (video.webkitEnterFullscreen) {
                    video.webkitEnterFullscreen();
                }
            } catch (e) {}
        };
        var playTour = function () {
            showPoster();
            var playing = video.play();
            if (playing && playing.catch) { playing.catch(function () {}); }
        };
        if (video && small.matches) {
            video.removeAttribute('playsinline');
            // Phones and tablets get the portrait, phone-shot cut of the child's day.
            var pick = document.querySelector('[data-reel-pick][data-mobile-mp4]');
            if (pick) {
                pick.dataset.poster = pick.dataset.mobilePoster;
                pick.dataset.webm = pick.dataset.mobileWebm;
                pick.dataset.mp4 = pick.dataset.mobileMp4;
                video.dataset.lazyPoster = pick.dataset.mobilePoster;
                video.innerHTML = '<source src="' + pick.dataset.mobileWebm + '" type="video/webm"><source src="' + pick.dataset.mobileMp4 + '" type="video/mp4">';
                video.load();
            }
        }
        if (video) {
            video.addEventListener('play', function () { if (small.matches) { fullScreen(); } });
            // Leaving full screen stops the tour rather than leaving it playing off-screen.
            document.addEventListener('fullscreenchange', function () {
                if (!document.fullscreenElement && small.matches) { video.pause(); }
            });
        }
        if (tourLink && video) {
            tourLink.addEventListener('click', function (e) {
                if (small.matches) { e.preventDefault(); fullScreen(); }
                playTour();
            });
        }
        // The poster loads only when the tour comes near the screen (it is below the fold).
        function showPoster() {
            if (video.dataset.lazyPoster && !video.getAttribute('poster')) { video.setAttribute('poster', video.dataset.lazyPoster); }
        }
        if ('IntersectionObserver' in window) {
            var seen = new IntersectionObserver(function (entries) {
                if (entries.some(function (e) { return e.isIntersecting; })) { showPoster(); seen.disconnect(); }
            }, { rootMargin: '400px 0px' });
            seen.observe(video);
        } else {
            showPoster();
        }
        document.querySelectorAll('[data-reel-pick]').forEach(function (b, _, all) {
            b.addEventListener('click', function () {
                all.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
                video.pause();
                video.setAttribute('poster', b.dataset.poster);
                video.innerHTML = '<source src="' + b.dataset.webm + '" type="video/webm"><source src="' + b.dataset.mp4 + '" type="video/mp4">';
                video.load();
            });
        });
    })();
</script>

</body>
</html>

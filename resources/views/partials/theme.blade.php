{{-- SmoothSeas public theme — fonts, tokens and the shared components every page a visitor
     can reach without an account is built from (landing, public pages, legal, blog, funnel, auth).
     Mobile-first: base rules target a 320px phone; min-width queries only add.
     Components are prefixed ui- so they never collide with the in-app brand layer (ss-). --}}
@include('partials.app-icons')
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
        --ink: #0b1b24; --muted: #56697a; --line: #e6e1d7; --paper: #f7f5f0; --card: #fff;
        --teal: #0d8796; --teal-deep: #086773; --teal-soft: #e3f3f5; --sea: #071d27; --sea-2: #0b3443;
        --gold: #f5b301; --gold-ink: #2d2100; --danger: #b42318; --danger-soft: #fdecea; --ok: #067647; --ok-soft: #e6f6ee;
        --font: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
        --gutter: 18px; --r: 22px;
    }
    html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
    body { font-family: var(--font); color: var(--ink); background: var(--paper); line-height: 1.6; font-size: 16px;
        -webkit-font-smoothing: antialiased; overflow-x: hidden; }
    img, video { display: block; max-width: 100%; }
    a { color: var(--teal); }
    h1, h2, h3 { font-weight: 800; line-height: 1.1; letter-spacing: -.025em; }
    a:focus-visible, button:focus-visible, summary:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
        outline: 3px solid var(--gold); outline-offset: 2px; }

    /* Layout */
    .ui-wrap { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 var(--gutter); }
    .ui-narrow { max-width: 780px; }
    .ui-band { padding: 52px 0; }
    .ui-band + .ui-band { padding-top: 0; }
    .ui-head { text-align: center; max-width: 40rem; margin: 0 auto 28px; }
    .ui-eyebrow { display: inline-block; font-weight: 800; font-size: .75rem; letter-spacing: .12em; text-transform: uppercase; color: var(--teal); margin-bottom: 10px; }
    .ui-h2 { font-size: clamp(1.6rem, 1.25rem + 1.8vw, 2.4rem); }
    .ui-lede { color: var(--muted); font-size: 1.05rem; margin-top: 12px; }
    .ui-grid { display: grid; gap: 12px; }

    /* Dark page hero (the landing's sea, shorter for inner pages) */
    .ui-hero { position: relative; isolation: isolate; overflow: hidden; background: var(--sea); color: #fff; padding: 40px 0 46px; }
    .ui-hero::before { content: ''; position: absolute; inset: -30% -40% auto; height: 140%; z-index: -1;
        background: radial-gradient(40% 45% at 18% 15%, rgba(13,135,150,.55), transparent 70%),
                    radial-gradient(30% 35% at 88% 25%, rgba(245,179,1,.2), transparent 70%),
                    radial-gradient(50% 50% at 60% 100%, rgba(19,163,180,.3), transparent 70%); }
    .ui-hero h1 { font-size: clamp(2rem, 1.5rem + 2.6vw, 3.2rem); max-width: 22ch; }
    .ui-hero .ui-eyebrow { color: #7fd3dd; }
    .ui-hero .ui-lede { color: #b9cdd4; max-width: 38rem; }
    .ui-hero .ui-actions { margin-top: 22px; }
    .ui-hero.center { text-align: center; }
    .ui-hero.center h1, .ui-hero.center .ui-lede { margin-inline: auto; }
    .ui-chip { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; font-size: .8rem; font-weight: 700;
        background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); color: #d7e8ec; margin-top: 16px; }

    /* Buttons: full-width, thumb-sized on phones; content-width from 600px */
    .ui-btn { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 54px; padding: 12px 24px; border-radius: 16px;
        font-family: var(--font); font-weight: 800; font-size: 1.02rem; line-height: 1.2; text-decoration: none; text-align: center;
        border: 1.5px solid transparent; cursor: pointer; transition: transform .16s, background .16s, border-color .16s; }
    .ui-btn--primary { background: var(--gold); color: var(--gold-ink); box-shadow: 0 10px 24px -10px rgba(245,179,1,.7); }
    .ui-btn--dark { background: var(--ink); color: #fff; }
    .ui-btn--line { background: transparent; color: var(--ink); border-color: var(--line); }
    .ui-btn--glass { background: rgba(255,255,255,.1); color: #fff; border-color: rgba(255,255,255,.22); }
    .ui-btn[disabled] { opacity: .6; cursor: progress; }
    .ui-actions { display: grid; gap: 10px; }
    @media (hover: hover) {
        .ui-btn--primary:hover { background: #ffc21a; transform: translateY(-1px); }
        .ui-btn--dark:hover, .ui-btn--glass:hover { transform: translateY(-1px); }
        .ui-btn--line:hover { border-color: var(--teal); color: var(--teal); }
    }

    /* Cards */
    .ui-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--r); padding: 22px 18px; }
    .ui-card h3 { font-size: 1.12rem; letter-spacing: -.01em; }
    .ui-card p { color: var(--muted); }
    .ui-card .ui-ico { width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; background: var(--teal-soft); font-size: 1.2rem; margin-bottom: 12px; }
    .ui-lift { margin-top: -26px; position: relative; box-shadow: 0 24px 50px -28px rgba(7,29,39,.45); }

    /* Forms */
    .ui-field { margin-bottom: 16px; }
    .ui-label { display: block; font-size: .88rem; font-weight: 700; color: var(--ink); margin-bottom: 6px; }
    .ui-label .opt { font-weight: 500; color: var(--muted); }
    .ui-input { width: 100%; min-height: 52px; padding: 12px 14px; border-radius: 14px; border: 1.5px solid var(--line); background: #fbfaf7;
        color: var(--ink); font-family: var(--font); font-size: 16px; font-weight: 500; transition: border-color .15s, box-shadow .15s; }
    textarea.ui-input { min-height: 130px; resize: vertical; }
    .ui-input:focus { outline: none; border-color: var(--teal); box-shadow: 0 0 0 4px rgba(13,135,150,.15); background: #fff; }
    .ui-error { color: var(--danger); font-size: .85rem; font-weight: 700; margin-top: 6px; }
    .ui-help { color: var(--muted); font-size: .85rem; margin-top: 10px; text-align: center; }
    .ui-alert { border-radius: 14px; padding: 12px 14px; font-weight: 700; font-size: .95rem; margin-bottom: 16px; }
    .ui-alert--ok { background: var(--ok-soft); color: var(--ok); }
    .ui-alert--err { background: var(--danger-soft); color: var(--danger); }
    .ui-row { display: grid; gap: 0 12px; }

    /* Long-form text (legal, blog) */
    .ui-prose { color: #3a4c5a; font-size: 1rem; line-height: 1.75; }
    .ui-prose :is(p, ul, ol, blockquote, figure, table) { margin-bottom: 14px; }
    .ui-prose > :last-child, .ui-prose > :last-child > :last-child { margin-bottom: 0; }
    .ui-prose h2 { color: var(--ink); font-size: 1.3rem; margin: 32px 0 10px; }
    .ui-prose h3 { color: var(--ink); font-size: 1.1rem; margin: 24px 0 8px; }
    .ui-prose :is(h2, h3):first-child { margin-top: 0; }
    .ui-prose ul, .ui-prose ol { padding-left: 22px; }
    .ui-prose li + li { margin-top: 6px; }
    .ui-prose strong { color: var(--ink); }
    .ui-prose blockquote { border-left: 3px solid var(--teal); background: var(--teal-soft); padding: 12px 16px; border-radius: 0 12px 12px 0; color: var(--ink); font-weight: 600; }
    .ui-prose hr { border: 0; border-top: 1px solid var(--line); margin: 26px 0; }
    .ui-prose a { text-decoration: underline; }

    /* Accordion */
    .ui-acc { background: var(--card); border: 1px solid var(--line); border-radius: 16px; }
    .ui-acc + .ui-acc { margin-top: 8px; }
    .ui-acc > summary { list-style: none; cursor: pointer; min-height: 56px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 12px 16px; font-weight: 800; }
    .ui-acc > summary::-webkit-details-marker { display: none; }
    .ui-acc > summary::after { content: '+'; flex: none; width: 28px; height: 28px; border-radius: 9px; display: grid; place-items: center;
        background: var(--teal-soft); color: var(--teal-deep); font-size: 1.1rem; }
    .ui-acc[open] > summary::after { content: '–'; }
    .ui-acc > div { padding: 0 16px 16px; color: var(--muted); }
    .ui-acc strong { color: var(--ink); }

    @media (min-width: 600px) {
        :root { --gutter: 28px; }
        .ui-band { padding: 72px 0; }
        .ui-hero { padding: 64px 0 72px; }
        .ui-actions { display: flex; flex-wrap: wrap; }
        .ui-btn { display: inline-flex; }
        .ui-grid--2, .ui-grid--3 { grid-template-columns: 1fr 1fr; }
        .ui-card { padding: 26px 24px; }
        .ui-row { grid-template-columns: 1fr 1fr; }
    }
    @media (min-width: 960px) {
        .ui-grid--3 { grid-template-columns: repeat(3, 1fr); }
    }
    @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        *, *::before, *::after { transition: none !important; animation: none !important; }
    }
</style>

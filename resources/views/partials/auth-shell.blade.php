{{-- Sign-in / sign-up shell for every auth page a visitor reaches without an account
     (parent and student sign-in, create account, password reset). Include it LAST in <head> so it
     re-skins each page's existing markup onto the public theme: the landing's dark sea behind a
     white card, the same font, inputs and gold primary button. These pages are also the first
     screen of the SmoothSeas apps, so everything is thumb-sized and works with no hover. --}}
@include('partials.theme')
@include('partials.scroll-hint')
<style>
    body, body.ss-body { min-height: 100vh; min-height: 100dvh; margin: 0; display: block; padding: 0 0 40px; color: var(--ink);
        font-family: var(--font); background: var(--sea); position: relative; isolation: isolate; overflow-x: hidden; }
    body::before { content: ''; position: fixed; inset: 0; z-index: -1; pointer-events: none;
        background: radial-gradient(60% 40% at 15% 0%, rgba(13,135,150,.55), transparent 70%),
                    radial-gradient(40% 30% at 95% 10%, rgba(245,179,1,.18), transparent 70%),
                    radial-gradient(70% 50% at 50% 110%, rgba(19,163,180,.35), transparent 70%); }
    .ss-sea, .stars, .orb, #stars { display: none !important; }

    .auth-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; max-width: 480px; margin: 0 auto; padding: 14px 16px; }
    .auth-brand { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: #fff; text-decoration: none;
        font-family: 'Fredoka', var(--font); font-weight: 700; font-size: 20px; }
    .auth-brand img { width: 32px; height: 32px; }
    .auth-switch { display: inline-flex; padding: 3px; gap: 2px; border-radius: 12px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); }
    .auth-switch a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: 9px; color: #c6d7dc;
        font-weight: 800; font-size: .85rem; text-decoration: none; }
    .auth-switch a.is-on { background: #fff; color: var(--ink); }

    /* The card — whatever each page calls it */
    .ss-card, .login-card, .guest-card, body > .card, .auth-card {
        position: relative; z-index: 1; width: auto; max-width: 440px; margin: 8px 12px 0; padding: 26px 20px 24px;
        background: #fff !important; color: var(--ink); border: 0 !important; border-radius: 24px; backdrop-filter: none;
        box-shadow: 0 30px 70px -30px rgba(0,0,0,.6); animation: none; text-align: left; }
    .guest-wrap { max-width: none; width: auto; }
    .guest-wrap .guest-card { margin-top: 8px; }
    .auth-card h1, .ss-card h1, body > .card h1, .guest-card h1 { font-family: var(--font); font-weight: 800; font-size: 1.6rem; letter-spacing: -.025em;
        line-height: 1.15; color: var(--ink); background: none; -webkit-text-fill-color: currentColor; }
    .auth-sub, .login-tag, body > .card .sub { color: var(--muted); font-size: .95rem; font-weight: 500; margin: 6px 0 20px; }

    /* Fields */
    .ss-card label, .guest-card label, body > .card label, .ss-label { display: block; color: var(--ink); font-size: .88rem; font-weight: 700;
        letter-spacing: 0; text-transform: none; margin-bottom: 6px; }
    .ss-input, .ss-card input[type=email], .ss-card input[type=password], .ss-card input[type=text],
    .guest-card input[type=email], .guest-card input[type=password], .guest-card input[type=text],
    body > .card input[type=email], body > .card input[type=password], body > .card input[type=text], body > .card input[type=tel] {
        width: 100%; min-height: 52px; margin-top: 0; padding: 12px 14px; border-radius: 14px; border: 1.5px solid var(--line) !important;
        background: #fbfaf7 !important; color: var(--ink) !important; font-family: var(--font); font-size: 16px; font-weight: 500; box-shadow: none; }
    .ss-input:focus, .ss-card input:focus, .guest-card input:focus, body > .card input:focus {
        outline: none; border-color: var(--teal) !important; box-shadow: 0 0 0 4px rgba(13,135,150,.15) !important; background: #fff !important; }
    .ss-field, body > .card .field { margin-bottom: 16px; }

    /* Primary button */
    .ss-btn, .btn-submit, body > .card .btn, .guest-card button[type=submit], .guest-card .inline-flex[type=submit] {
        display: flex; align-items: center; justify-content: center; width: 100%; min-height: 54px; margin-top: 6px; padding: 12px 20px;
        border: 0 !important; border-radius: 16px !important; background: var(--gold) !important; color: var(--gold-ink) !important;
        font-family: var(--font) !important; font-weight: 800 !important; font-size: 1.02rem !important; letter-spacing: 0 !important;
        text-transform: none !important; box-shadow: 0 10px 24px -10px rgba(245,179,1,.7) !important; cursor: pointer; filter: none; }
    @media (hover: hover) { .ss-btn:hover, .btn-submit:hover, body > .card .btn:hover, .guest-card button[type=submit]:hover { background: #ffc21a !important; transform: none; } }

    /* Links, notes, alerts */
    .ss-card a, .guest-card a, body > .card a { color: var(--teal); }
    .foot, .ss-card .foot { text-align: center; margin-top: 18px; font-size: .92rem; color: var(--muted); }
    .foot a { font-weight: 800; text-decoration: none; }
    .forgot { color: var(--teal); font-weight: 700; text-decoration: none; }
    .remember { color: var(--muted); }
    .ss-errors, .errors, body > .card .err { background: var(--danger-soft) !important; border: 0 !important; color: var(--danger) !important;
        border-radius: 14px; padding: 12px 14px; font-size: .9rem; font-weight: 700; }
    .ss-status { background: var(--ok-soft) !important; border: 0 !important; color: var(--ok) !important; border-radius: 14px; padding: 12px 14px; font-weight: 700; }
    .soc-btn { min-height: 52px; border-radius: 14px !important; font-family: var(--font); font-weight: 700 !important; border-color: var(--line) !important; }
    .soc-divider, .or-line { color: var(--muted) !important; }

    @media (min-width: 600px) {
        .auth-top { padding: 22px 0; }
        .ss-card, .login-card, .guest-card, body > .card, .auth-card { margin: 8px auto 0; padding: 34px 32px 30px; }
    }
    /* CS-23: the smallest phones — a tighter card, text kept readable. */
    @media (max-width: 360px) {
        .auth-top { padding: 10px 12px; }
        .ss-card, .login-card, .guest-card, body > .card, .auth-card { margin: 6px 8px 0; padding: 20px 16px 20px; border-radius: 20px; }
        .auth-card h1, .ss-card h1, body > .card h1, .guest-card h1 { font-size: 1.4rem; }
        .auth-switch a { padding: 0 9px; font-size: .8rem; }
    }
</style>

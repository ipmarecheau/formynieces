<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Start your voyage · SmoothSeas</title>
    <style>
        body > .card { text-align: center; }
        .st-hello { display: flex; align-items: flex-end; justify-content: center; gap: 8px; margin-bottom: 6px; }
        .st-hello img { width: 84px; height: 84px; object-fit: contain; }
        .st-bubble { background: #e3f2f3; border-radius: 16px 16px 16px 4px; padding: 10px 12px; font-weight: 700; font-size: .95rem; margin-bottom: 12px; text-align: left; }
        body > .card h1 { font-size: 1.6rem; margin-bottom: 16px; }
        .st-door { display: flex; align-items: center; gap: 14px; text-align: left; text-decoration: none; border-radius: 20px; padding: 16px; margin-bottom: 12px; min-height: 44px; }
        .st-door strong { display: block; font-family: 'Fredoka', 'Fredoka One', sans-serif; font-size: 1.3rem; color: #0f1c22; }
        .st-door span { display: block; font-size: .92rem; font-weight: 600; line-height: 1.35; }
        .st-door svg { flex: none; width: 48px; height: 48px; padding: 10px; border-radius: 14px; box-sizing: border-box; }
        .st-student { background: #f4b400; color: #2a2a12; box-shadow: 0 8px 20px rgba(244, 180, 0, .25); }
        .st-student svg { background: rgba(15, 28, 34, .12); }
        .st-parent { background: #fff; color: #4a5a62; border: 2px solid #cfdadd; }
        .st-parent svg { background: #e3f2f3; }
        .st-foot { margin: 18px 0 0; display: flex; flex-direction: column; gap: 4px; font-size: .95rem; color: #4a5a62; }
        .st-foot a { color: var(--teal-deep, #0a5c68); font-weight: 800; display: inline-block; padding: 10px 4px; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    <header class="auth-top">
        <a class="auth-brand" href="{{ url('/') }}"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32">SmoothSeas</a>
    </header>

    <div class="card">
        <div class="st-hello">
            <img src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="">
            <p class="st-bubble">Ahoy! Who's coming aboard today?</p>
        </div>
        <h1>Start your SEA voyage</h1>

        {{-- CS-14: one question first; each door goes straight into its own sign-up path. --}}
        <a class="st-door st-student" href="{{ route('student.onboard') }}">
            <svg viewBox="0 0 24 24" fill="none" stroke="#0f1c22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18l-2 3H5z"/><path d="M12 3v13"/><path d="M12 4l7 10h-7"/><path d="M11 7l-5 7h5"/></svg>
            <span><strong>I'm a student</strong>Start now, free for {{ \App\Models\User::PENDING_GRACE_DAYS }} days. Live classes included.</span>
        </a>
        <a class="st-door st-parent" href="{{ route('register') }}">
            <svg viewBox="0 0 24 24" fill="none" stroke="#0e6f78" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.5" cy="10" r="2.2"/><path d="M15.5 20c0-2.5 1-4.3 2-5"/></svg>
            <span><strong>I'm a parent</strong>Set up your child in about 2 minutes and follow every step.</span>
        </a>

        <div class="st-foot">
            <span>Already sailing? <a href="{{ route('student.login') }}">Sign in</a> · <a href="{{ route('login') }}">Parent sign in</a></span>
            <span><a href="{{ route('student.pair') }}">Use a code from your grown-up</a></span>
        </div>
    </div>
</body>
</html>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign in to your voyage · SmoothSeas</title>
    <style>
        body > .card { text-align: center; }
        .turtle { width: 72px; margin: 0 auto 6px; }
        body > .card h1 { font-size: 1.6rem; }
        body > .card .sub { margin: 4px 0 20px; }
        body > .card form { text-align: left; display: flex; flex-direction: column; gap: 14px; }
        body > .card form label { margin-bottom: 6px; }
        .handoff { background: #fdf3d8; border-radius: 14px; padding: 12px 14px; margin-bottom: 18px; text-align: left; font-size: .9rem; color: #6b4e12; font-weight: 700; line-height: 1.5; }
        .handoff a { color: var(--teal-deep); font-weight: 800; }
        .or-code { display: flex; align-items: center; gap: 12px; margin: 22px 0 14px; color: #94a3b8; font-size: 13px; font-weight: 800; }
        .or-code::before, .or-code::after { content: ""; flex: 1; height: 1px; background: currentColor; opacity: .35; }
        /* Child-day audit: "Set sail" is the one filled button; new-child and pairing are secondary. */
        /* Journey audit: scoped to beat the auth shell's `body > .card .btn` gold, which won before. */
        body > .card .btn.btn-ghost { background: transparent !important; color: var(--teal-deep, #0a5c68) !important;
            border: 2px solid currentColor !important; box-shadow: none !important; }
        .auth-switch a { min-height: 44px; display: inline-flex; align-items: center; }
        .foot a { display: inline-block; padding: 12px 4px; }
        .pair-code { text-align: center; font-size: 28px !important; font-weight: 800; letter-spacing: .35em; font-variant-numeric: tabular-nums; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    @php
        $inApp = \App\Support\NativeApp::for(request())->isApp();
    @endphp
    <header class="auth-top">
        <a class="auth-brand" @unless ($inApp) href="{{ url('/') }}" @endunless><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32">SmoothSeas</a>
        @unless ($inApp)
            <nav class="auth-switch ss-web-only" aria-label="Parent or student">
                <a href="{{ route('login') }}">Parents</a>
                <a class="is-on" href="{{ route('student.login') }}">Students</a>
            </nav>
        @endunless
    </header>

    <div class="card">
        <img class="turtle" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="">
        <h1>Sign in to your voyage</h1>
        {{-- CS-01: a child can start on their own; their grown-up confirms by email. Kept at the
             top so it is on screen without scrolling on a phone. --}}
        <a href="{{ route('student.onboard') }}" class="btn btn-ghost" style="display:block; text-align:center; text-decoration:none; margin:8px 0 6px;">I'm new: start my voyage</a>
        <p class="or-code">or sign in</p>
        <p class="sub">Enter your login, then your password or PIN.</p>

        @auth
            @if (auth()->user()->isGuardian())
                @php
                    $firstChild = auth()->user()->students()->orderBy('id')->first();
                @endphp
                <div class="handoff">
                    You're signed in as a parent.
                    @if ($firstChild)
                        To let {{ $firstChild->name }} sign in on this device,
                        <a href="{{ route('student.handoff', $firstChild) }}">hand it over →</a>, or
                    @endif
                    <a href="{{ route('dashboard') }}">go to your dashboard</a>.
                </div>
            @endif
        @endauth

        @if (session('status'))
            <div class="err">{{ session('status') }}</div>
        @endif

        @if ($errors->any())
            <div class="err">Hmm, that login didn't work. Check it with your parent and try again.</div>
        @endif

        <form method="POST" action="{{ route('login') }}">
            @csrf
            <div>
                <label for="email">Your login</label>
                <input type="text" id="email" name="email" value="{{ old('email', request('login')) }}"
                       required autofocus autocomplete="username" autocapitalize="none" spellcheck="false"
                       placeholder="e.g. aali">
            </div>
            <div>
                <label for="password">Password or PIN</label>
                <input type="password" id="password" name="password" required autocomplete="current-password"
                       placeholder="Your secret words or PIN">
            </div>
            <button type="submit" class="btn">Set sail →</button>
        </form>
        {{-- CS-17: a forgotten code goes to the grown-up, never shown here. --}}
        <p class="foot"><a href="{{ route('student.forgot') }}">Forgot my code</a></p>

        {{-- FR-05: or sign in with the 6-digit code from the parent's dashboard or Parent app. --}}
        <p class="or-code">or use a code</p>
        @php
            $pairCode = $pairCode ?? old('code');
            $pairError = $errors->getBag('pair')->first('code');
        @endphp
        @if ($pairError)
            <div class="err">{{ $pairError }}</div>
        @endif
        <form method="POST" action="{{ route('student.pair.store') }}" id="pair-form">
            @csrf
            <div>
                <label for="code">Code from your grown-up</label>
                <input type="text" id="code" name="code" value="{{ $pairCode }}" inputmode="numeric" pattern="[0-9 ]*"
                       maxlength="7" autocomplete="one-time-code" class="pair-code" placeholder="000000" required>
            </div>
            <button type="submit" class="btn btn-ghost">Use code →</button>
        </form>
        @if (! $pairError && strlen((string) $pairCode) === 6)
            <script>document.getElementById('pair-form').submit();</script>
        @endif

        @unless ($inApp)
            <p class="foot ss-web-only">Are you a parent? <a href="{{ route('login') }}">Sign in here</a></p>
        @endunless
    </div>
</body>
</html>

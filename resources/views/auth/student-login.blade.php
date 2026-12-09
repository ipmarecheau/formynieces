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
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    @php($inApp = \App\Support\NativeApp::for(request())->isApp())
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
        <p class="sub">Child sign-in — enter the login your parent gave you.</p>

        @auth
            @if (auth()->user()->isGuardian())
                @php($firstChild = auth()->user()->students()->orderBy('id')->first())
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
                       placeholder="name@smoothseas.org">
            </div>
            <div>
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required autocomplete="current-password"
                       placeholder="Your secret words">
            </div>
            <button type="submit" class="btn">Set sail →</button>
        </form>

        @unless ($inApp)
            <p class="foot ss-web-only">Are you a parent? <a href="{{ route('login') }}">Sign in here</a></p>
        @endunless
    </div>
</body>
</html>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign In — {{ config('app.name', 'SmoothSeas') }}</title>
    <x-brand.head />
    <style>
        .meta-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 4px 0 8px; font-size: .92rem; }
        .remember { display: flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; }
        .remember input { width: 18px; height: 18px; accent-color: var(--teal); }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body class="ss-body">
@php($inApp = \App\Support\NativeApp::for(request())->isApp())

<header class="auth-top">
    <a class="auth-brand" @unless ($inApp) href="{{ url('/') }}" @endunless><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32">SmoothSeas</a>
    @unless ($inApp)
        <nav class="auth-switch ss-web-only" aria-label="Parent or student">
            <a class="is-on" href="{{ route('login') }}">Parents</a>
            <a href="{{ route('student.login') }}">Students</a>
        </nav>
    @endunless
</header>

<div class="ss-card login-card">
    <h1>Welcome back</h1>
    <p class="login-tag">Sign in to follow your child's voyage.</p>

    @if (session('status'))
        <div class="ss-status">{{ session('status') }}</div>
    @endif

    {{-- Lead funnel: the "your free month has started" confirmation lands here on redirect. --}}
    @if (session('trial_started'))
        <div class="ss-status">{{ session('trial_started') }}</div>
    @endif

    @if ($errors->any())
        <div class="ss-errors">
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form method="POST" action="{{ route('login') }}">
        @csrf

        <div class="ss-field">
            <label class="ss-label" for="email">Email address</label>
            <input class="ss-input" type="email" id="email" name="email"
                   value="{{ old('email') }}" placeholder="you@example.com"
                   required autofocus autocomplete="username">
        </div>

        <div class="ss-field">
            <label class="ss-label" for="password">Password</label>
            <input class="ss-input" type="password" id="password" name="password"
                   placeholder="••••••••" required autocomplete="current-password">
        </div>

        <div class="meta-row">
            <label class="remember">
                <input type="checkbox" name="remember" {{ old('remember') ? 'checked' : '' }}>
                Remember me
            </label>
            @if (Route::has('password.request'))
                <a class="forgot" href="{{ route('password.request') }}">Forgot password?</a>
            @endif
        </div>

        <button type="submit" class="ss-btn">Sign in</button>
    </form>

    <div class="soc-divider">or</div>

    @include('auth.partials.social-buttons', ['consent' => false])

    @if (Route::has('register'))
        <p class="foot">
            New here? <a href="{{ route('register') }}">Create your account</a> — about 2 minutes
        </p>
    @endif
    @unless ($inApp)
        <p class="foot ss-web-only" style="margin-top:10px;">
            Are you a student? <a href="{{ route('student.login') }}">Sign in here 🐢</a>
        </p>
    @endunless
</div>

</body>
</html>

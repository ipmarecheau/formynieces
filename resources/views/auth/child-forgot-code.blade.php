<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Forgot my code · SmoothSeas</title>
    <style>
        body > .card { text-align: center; }
        .turtle { width: 72px; margin: 0 auto 6px; }
        body > .card h1 { font-size: 1.5rem; }
        body > .card .sub { margin: 4px 0 20px; }
        body > .card form { text-align: left; display: flex; flex-direction: column; gap: 14px; }
        .asked { background: #e3f2f3; border-radius: 14px; padding: 12px 14px; margin-bottom: 16px; font-weight: 700; line-height: 1.5; }
        .foot a { display: inline-block; padding: 12px 4px; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    <header class="auth-top">
        <a class="auth-brand" href="{{ route('student.login') }}"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32">SmoothSeas</a>
    </header>

    <div class="card">
        <img class="turtle" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="">
        <h1>Forgot your secret code?</h1>

        @if (session('asked'))
            <p class="asked">We've asked your grown-up. Ask them to check their email, then sign in with your new code.</p>
        @else
            <p class="sub">Type your login and I'll ask your grown-up to set you a new code.</p>
            <form method="POST" action="{{ route('student.forgot.store') }}">
                @csrf
                <div>
                    <label for="login">Your login</label>
                    <input type="text" id="login" name="login" value="{{ old('login') }}" required autofocus
                           autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="e.g. zara25">
                </div>
                <button type="submit" class="btn">Ask my grown-up →</button>
            </form>
        @endif

        <p class="foot"><a href="{{ route('student.login') }}">← Back to sign in</a></p>
    </div>
</body>
</html>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Start your voyage · SmoothSeas</title>
    <style>
        body > .card { text-align: center; }
        .turtle { width: 72px; margin: 0 auto 6px; }
        body > .card h1 { font-size: 1.6rem; }
        body > .card .sub { margin: 4px 0 20px; }
        body > .card form { text-align: left; display: flex; flex-direction: column; gap: 14px; }
        body > .card form label { margin-bottom: 6px; }
        .hint { font-size: .82rem; color: #64748b; font-weight: 600; margin-top: 4px; }
        .pin { text-align: center; font-size: 26px !important; font-weight: 800; letter-spacing: .5em; }
        .classes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .classes label { display: block; margin: 0; }
        .classes input { position: absolute; opacity: 0; }
        .classes span { display: block; text-align: center; padding: 11px 6px; border-radius: 12px; border: 2px solid #cbd5e1; font-weight: 800; cursor: pointer; }
        .classes input:checked + span { border-color: var(--teal-deep, #0f766e); background: #e6f7f5; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    <header class="auth-top">
        <a class="auth-brand"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32">SmoothSeas</a>
    </header>

    <div class="card">
        <img class="turtle" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="">
        <h1>Start your voyage</h1>
        <p class="sub">New here? Tell Smooth a few things and you're on board.</p>

        @if ($errors->any())
            <div class="err">{{ $errors->first() }}</div>
        @endif

        <form method="POST" action="{{ route('student.signup.store') }}">
            @csrf
            <div>
                <label for="name">Your first name</label>
                <input type="text" id="name" name="name" value="{{ old('name') }}" required maxlength="40" autocomplete="given-name" placeholder="e.g. Maya">
            </div>
            <div>
                <label>Your class</label>
                <div class="classes">
                    @foreach ([3 => 'Std 3', 4 => 'Std 4', 5 => 'Std 5'] as $value => $label)
                        <label><input type="radio" name="standard" value="{{ $value }}" required @checked((int) old('standard', 5) === $value)><span>{{ $label }}</span></label>
                    @endforeach
                </div>
            </div>
            <div>
                <label for="pin">Make a 4-number PIN</label>
                <input type="password" id="pin" name="pin" class="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="new-password" placeholder="••••">
            </div>
            <div>
                <label for="pin_confirmation">Type your PIN again</label>
                <input type="password" id="pin_confirmation" name="pin_confirmation" class="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="new-password" placeholder="••••">
            </div>
            <div>
                <label for="guardian_email">Your grown-up's email</label>
                <input type="email" id="guardian_email" name="guardian_email" value="{{ old('guardian_email') }}" required autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="mum@example.com">
                <p class="hint">We'll email them so they can say yes. Ask them if you're not sure.</p>
            </div>
            <button type="submit" class="btn">Let's go →</button>
        </form>

        <p class="foot">Already have a login? <a href="{{ route('student.login') }}">Sign in</a></p>
    </div>
</body>
</html>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your grown-up needs to say yes · SmoothSeas</title>
    <style>
        body > .card { text-align: center; }
        .turtle { width: 88px; margin: 0 auto 6px; }
        body > .card form { text-align: left; display: flex; flex-direction: column; gap: 12px; margin-top: 14px; }
        .ok { background: #e6f7f5; color: #0f766e; border-radius: 12px; padding: 10px 12px; font-weight: 700; }
        details { text-align: left; margin-top: 16px; }
        summary { font-weight: 800; cursor: pointer; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    <div class="card">
        <img class="turtle" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="">
        <h1>Your grown-up needs to say yes</h1>
        <p class="sub">Your free days are up, {{ $child->name }}. Ask your grown-up to open the email from SmoothSeas and tap "Confirm". Everything you've done is saved and waiting.</p>

        @if (session('status'))
            <p class="ok">{{ session('status') }}</p>
        @endif

        <form method="POST" action="{{ route('student.pending.resend') }}">
            @csrf
            <button type="submit" class="btn">Send the email again</button>
        </form>

        <details>
            <summary>Wrong email?</summary>
            <form method="POST" action="{{ route('student.pending.resend') }}">
                @csrf
                <label for="guardian_email">Your grown-up's email</label>
                <input type="email" id="guardian_email" name="guardian_email" required autocapitalize="none" spellcheck="false">
                @error('guardian_email') <div class="err">{{ $message }}</div> @enderror
                <button type="submit" class="btn">Send to this email</button>
            </form>
        </details>

        <form method="POST" action="{{ route('logout') }}" style="margin-top: 18px;">
            @csrf
            <button type="submit" class="foot" style="background:none;border:none;text-decoration:underline;cursor:pointer;">Sign out</button>
        </form>
    </div>
</body>
</html>

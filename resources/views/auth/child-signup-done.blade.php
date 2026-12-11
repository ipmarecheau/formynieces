<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>You're on board · SmoothSeas</title>
    <style>
        body > .card { text-align: center; }
        .turtle { width: 88px; margin: 0 auto 6px; }
        .login-id { font-size: 2rem; font-weight: 900; letter-spacing: .02em; background: #fdf3d8; color: #6b4e12; border-radius: 16px; padding: 14px; margin: 14px 0 6px; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    <div class="card">
        <img class="turtle" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="">
        <h1>You're on board, {{ $child->name }}!</h1>
        <p class="sub">This is your login. Remember it with your PIN:</p>
        <p class="login-id">{{ $username }}</p>
        <p class="sub">You'll stay signed in on this device. We've emailed your grown-up so they can say yes.</p>
        <a href="{{ app(\App\Services\Auth\HomeRoute::class)->for($child) }}" class="btn" style="display:block; text-decoration:none; margin-top:14px;">Meet Smooth →</a>
    </div>
</body>
</html>

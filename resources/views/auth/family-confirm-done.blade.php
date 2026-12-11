<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmoothSeas</title>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    <div class="card" style="text-align:center;">
        @if ($already)
            <h1>All set</h1>
            <p class="sub">This account has already been confirmed. <a href="{{ route('login') }}">Sign in</a> to see it.</p>
        @else
            <h1>Account deleted</h1>
            <p class="sub">Thanks for letting us know. We've deleted that account and everything in it, and we won't email you about it again.</p>
        @endif
    </div>
</body>
</html>

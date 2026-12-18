<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Who's your grown-up? · SmoothSeas</title>
    <style>
        body > .card { text-align: center; }
        .turtle { width: 80px; margin: 0 auto 6px; }
        body > .card form { text-align: left; display: flex; flex-direction: column; gap: 12px; margin-top: 14px; }
        .later, .signout { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 14px; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    {{-- CS-21: from day 3 this screen holds the child until they add the email (no "Later"). --}}
    <div class="card">
        <img class="turtle" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="">
        <h1>Who's your grown-up?</h1>
        <p class="sub">
            @if ($isHeld)
                Before we sail on, {{ $child->displayName() }}, I need your grown-up's email so they can say yes. Ask them to type it for you.
            @else
                Add your grown-up's email so they can say yes. Ask them to type it for you.
            @endif
        </p>

        <form method="POST" action="{{ route('student.grownup.store') }}">
            @csrf
            <label for="guardian_email">Your grown-up's email</label>
            <input type="email" id="guardian_email" name="guardian_email" value="{{ old('guardian_email') }}" required autocapitalize="none" spellcheck="false" placeholder="mum@example.com">
            @error('guardian_email') <div class="err">{{ $message }}</div> @enderror
            <button type="submit" class="btn">Send it →</button>
        </form>

        @unless ($isHeld)
            <p class="foot"><a class="later" href="{{ route('student.voyage') }}">Later</a></p>
        @endunless

        <form method="POST" action="{{ route('logout') }}" style="margin-top: 18px;">
            @csrf
            <button type="submit" class="foot signout" style="background:none;border:none;text-decoration:underline;cursor:pointer;">Sign out</button>
        </form>
    </div>
</body>
</html>

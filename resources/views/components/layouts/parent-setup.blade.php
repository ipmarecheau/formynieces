{{-- PW-02: the parent onboarding wizard's shell — the Voyage's sea colours on a light ground, no
     navigation: one full-screen step at a time. --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Welcome aboard — SmoothSeas</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    <style>
        :root { --ink:#0c2440; --ink-soft:#2b4766; --ink-faint:#4d6580; --paper:#eaf4fb; --paper-2:#ffffff; --shadow-sm:0 2px 4px rgba(12,36,64,.05),0 10px 24px rgba(12,36,64,.08); --sea:#0b6e99; --sea-deep:#06456b; --sea-tint:#dff0fa; --amber:#f6b71e; --amber-ink:#4a3300; --line:#d3e4f0; --danger:#b42318; }
        *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; min-width:0; }
        body { min-height:100vh; font-family:'Nunito',system-ui,sans-serif; color:var(--ink); -webkit-font-smoothing:antialiased; overflow-x:clip;
               background:linear-gradient(180deg,#d9eefa 0%,#eef7fc 45%,#fff8e6 100%); }
        :focus-visible { outline:3px solid var(--sea); outline-offset:2px; border-radius:8px; }
        .pw-signout { display:flex; justify-content:center; padding:0 16px 24px; }
        .pw-signout button { min-height:44px; padding:0 14px; background:none; border:0; color:var(--ink-faint); font-family:'Nunito',sans-serif; font-weight:700; font-size:14px; text-decoration:underline; cursor:pointer; }
    </style>
    <x-mobile-base />
</head>
<body>
    {{ $slot }}
    <form method="POST" action="{{ route('logout') }}" class="pw-signout">@csrf<button type="submit">Sign out</button></form>
</body>
</html>

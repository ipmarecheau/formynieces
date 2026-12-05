@props(['code', 'title', 'message'])
{{-- Inside the iOS/Android apps there is no address bar or back button, so an error page must always
     carry its own way home. Kept free of database and session calls: it has to render when those fail. --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title }} — SmoothSeas</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { min-height: 100vh; min-height: 100dvh; display: grid; place-items: center; padding: 24px; background: linear-gradient(180deg, #06182e, #0e4d6e); color: #e6f2fb; font-family: 'Nunito', system-ui, sans-serif; text-align: center; }
        main { width: 100%; max-width: 420px; }
        img { width: 112px; height: 112px; object-fit: contain; }
        h1 { font-size: clamp(1.4rem, 6.5vw, 1.8rem); line-height: 1.25; margin: 14px 0 10px; color: #fde68a; }
        p { font-size: 1.05rem; line-height: 1.55; color: #cfe3f3; }
        a, button { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 54px; margin-top: 12px; border-radius: 999px; border: 0; font: 800 1.05rem 'Nunito', system-ui, sans-serif; text-decoration: none; cursor: pointer; }
        a { margin-top: 24px; background: #f6b71e; color: #2b1d0b; }
        button { background: transparent; color: #e6f2fb; border: 1.5px solid rgba(230,242,251,.4); }
        small { display: block; margin-top: 20px; color: #93b2cc; }
    </style>
</head>
<body>
    <main>
        <img src="/images/voyage/companion/smooth-chart.webp" alt="">
        <h1>{{ $title }}</h1>
        <p>{{ $message }}</p>
        <a href="/dashboard">Back to SmoothSeas</a>
        <button type="button" onclick="history.length > 1 ? history.back() : location.assign('/dashboard')">Go back a page</button>
        <small>Code {{ $code }}</small>
    </main>
</body>
</html>

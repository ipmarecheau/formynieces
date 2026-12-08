@props(['code', 'title', 'message'])
{{-- Inside the iOS/Android apps there is no address bar or back button, so an error page must always
     carry its own way home. Kept free of database and session calls: it has to render when those fail. --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title }} — SmoothSeas</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { min-height: 100vh; min-height: 100dvh; display: grid; place-items: center; padding: 24px; position: relative; isolation: isolate;
            background: #071d27; color: #fff; font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; text-align: center; }
        body::before { content: ''; position: fixed; inset: 0; z-index: -1;
            background: radial-gradient(60% 40% at 15% 0%, rgba(13,135,150,.55), transparent 70%),
                        radial-gradient(70% 50% at 50% 110%, rgba(19,163,180,.35), transparent 70%); }
        main { width: 100%; max-width: 420px; }
        img { width: 112px; height: 112px; object-fit: contain; margin: 0 auto; }
        h1 { font-size: clamp(1.5rem, 6.5vw, 2rem); line-height: 1.15; letter-spacing: -.025em; font-weight: 800; margin: 16px 0 10px; }
        p { font-size: 1.05rem; line-height: 1.55; color: #b9cdd4; }
        a, button { display: flex; align-items: center; justify-content: center; width: 100%; min-height: 54px; margin-top: 12px; border-radius: 16px; border: 0;
            font: 800 1.02rem 'Plus Jakarta Sans', system-ui, sans-serif; text-decoration: none; cursor: pointer; }
        a { margin-top: 26px; background: #f5b301; color: #2d2100; }
        button { background: rgba(255,255,255,.1); color: #fff; border: 1.5px solid rgba(255,255,255,.22); }
        a:focus-visible, button:focus-visible { outline: 3px solid #f5b301; outline-offset: 3px; }
        small { display: block; margin-top: 20px; color: #8fa7b0; }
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

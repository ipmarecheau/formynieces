@php
    $homeUrl = auth()->user() && auth()->user()->isStudent() ? route('student.voyage') : route('dashboard');
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <x-seo
        :title="View::yieldContent('title', 'SmoothSeas — SEA exam prep, sailed with a turtle named Smooth')"
        :description="View::yieldContent('description', 'SmoothSeas is the SEA companion for Caribbean primary-school children — Math, ELA and Writing in one adaptive daily plan, with weekly reports for parents.')" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Fredoka+One&family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── SmoothSeas light-ocean tokens (shared with the home page) ──
           The public pages style via these variables, so remapping them here
           re-skins About / FAQ / Contact / Booking to match the landing. */
        :root {
            --ink:        #12222e;
            --teal-deep:  #0a5c68;
            --teal:       #0d7d8c;
            --aqua:       #0d7d8c;   /* accent → teal on the light canvas */
            --gold:       #f2a900;
            --gold-light: #d98f00;   /* darkened so gold text stays legible on paper */
            --bg:         #fbf8f2;
            --card:       #ffffff;
            --card2:      #f6faf7;
            --border:     #e7ddcd;
            --text:       #12222e;
            --muted:      #40566a;
            --dim:        #6b8199;
            --amber:      #f2a900;
            --teal-tint:  #e6f3f4;
        }

        html { scroll-behavior: smooth; }

        body {
            background: var(--bg);
            background-attachment: fixed;
            font-family: 'Nunito', sans-serif;
            color: var(--text);
            overflow-x: hidden;
        }

        /* legacy dark-theme decorations — hidden on the light canvas */
        #stars, .orb { display: none !important; }

        .page { position: relative; z-index: 1; }
        .container { max-width: 880px; margin: 0 auto; padding: 0 24px; }

        nav {
            position: sticky; top: 0; z-index: 100;
            backdrop-filter: blur(10px);
            background: rgba(251,248,242,.9);
            border-bottom: 1px solid var(--border);
            padding: 0 24px;
        }
        .nav-inner {
            max-width: 1040px; margin: 0 auto;
            display: flex; align-items: center; justify-content: space-between;
            height: 62px; gap: 16px;
        }
        .nav-brand {
            display: flex; align-items: center; gap: 9px;
            font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 21px;
            color: var(--ink); text-decoration: none; flex-shrink: 0;
        }
        .nav-brand img { width: 34px; height: 34px; }
        .nav-links { display: flex; align-items: center; gap: 8px; }
        .nav-anchor {
            color: var(--muted); font-size: 14px; font-weight: 700;
            text-decoration: none; padding: 8px 12px; border-radius: 999px;
            transition: color .2s, background .2s;
        }
        .nav-anchor:hover { color: var(--teal); background: var(--teal-tint, #e6f3f4); }
        /* parent / student entry toggle — matches the home page */
        .entry-toggle { display: inline-flex; background: #fff; border: 1px solid var(--border); border-radius: 999px; padding: 4px; gap: 2px; }
        .entry-toggle a { font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 13px; color: var(--muted); padding: 7px 14px; border-radius: 999px; text-decoration: none; transition: background .16s, color .16s; }
        .entry-toggle a.is-on { background: var(--teal); color: #fff; }
        .entry-toggle a:hover { color: var(--teal); }
        .entry-toggle a.is-on:hover { color: #fff; }
        .nav-user { color: var(--text); font-size: 14px; font-weight: 700; margin-right: 4px; }
        .nav-logout { display: inline; margin: 0; }
        .btn-nav-ghost {
            padding: 8px 16px; border-radius: 999px;
            background: transparent; border: 1.5px solid var(--border);
            color: var(--muted); font-family: 'Nunito', sans-serif;
            font-size: 14px; font-weight: 700; cursor: pointer; text-decoration: none;
            transition: background .2s, color .2s, border-color .2s;
        }
        .btn-nav-ghost:hover { border-color: var(--teal); color: var(--teal); }
        .btn-nav-primary {
            padding: 9px 18px; border-radius: 999px;
            background: var(--amber, var(--gold)); border: none; color: #3a2900;
            font-family: 'Fredoka', sans-serif; font-weight: 600;
            font-size: 15px; cursor: pointer; text-decoration: none;
            transition: background .2s, transform .16s;
        }
        .btn-nav-primary:hover { background: #ffbc1f; transform: translateY(-1px); }

        .btn-primary {
            display: inline-block; padding: 15px 34px; border-radius: 14px;
            background: var(--amber); color: #3a2900;
            font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 17px;
            text-decoration: none; border: none; cursor: pointer;
            transition: background .2s, transform .16s, box-shadow .16s;
            box-shadow: 0 10px 26px rgba(242,169,0,.34);
        }
        .btn-primary:hover  { background: #ffbc1f; transform: translateY(-2px); }
        .btn-primary:active { transform: translateY(0); }
        .btn-ghost {
            display: inline-block; padding: 15px 30px; border-radius: 14px;
            background: transparent; border: 1.5px solid var(--border);
            color: var(--text); font-family: 'Nunito', sans-serif;
            font-size: 16px; font-weight: 700; text-decoration: none;
            transition: border-color .2s, color .2s;
        }
        .btn-ghost:hover { border-color: var(--teal); color: var(--teal); }

        section { padding: 64px 0; }
        .section-label {
            text-align: center; font-size: 12px; font-weight: 800;
            letter-spacing: .14em; text-transform: uppercase;
            color: var(--aqua); margin-bottom: 12px;
        }
        .section-title {
            font-family: 'Fredoka One', cursive;
            font-size: clamp(26px, 5vw, 38px); text-align: center;
            background: linear-gradient(135deg, var(--text) 30%, var(--muted));
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            background-clip: text; margin-bottom: 14px;
        }
        .section-sub {
            text-align: center; color: var(--dim);
            font-size: 16.5px; line-height: 1.7;
            max-width: 560px; margin: 0 auto 48px;
        }

        .divider { height: 1px; background: linear-gradient(90deg, transparent, var(--border), transparent); }

        [data-reveal] { opacity: 0; transform: translateY(26px); transition: opacity .7s ease var(--rd, 0s), transform .7s ease var(--rd, 0s); }
        [data-reveal].in { opacity: 1; transform: none; }

        footer { border-top: 1px solid var(--border); padding: 34px 24px; text-align: center; font-size: 13px; color: var(--dim); }
        footer a { color: var(--muted); text-decoration: none; }
        footer a:hover { color: var(--aqua); }

        @media (max-width: 620px) {
            .nav-anchor { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
            html { scroll-behavior: auto; }
            *, *::before, *::after { animation: none !important; transition: none !important; }
            [data-reveal] { opacity: 1 !important; transform: none !important; }
        }
    </style>
    @yield('styles')
    <x-mobile-base />
</head>
<body>
<div class="orb orb-1"></div>
<div class="orb orb-2"></div>
<div id="stars" aria-hidden="true"></div>

<div class="page">

    @include('partials.site-nav')

    @yield('content')

    <footer>
        <p>
            © {{ date('Y') }} SmoothSeas &nbsp;·&nbsp;
            Built with ❤️ in Trinidad &amp; Tobago &nbsp;·&nbsp;
            <a href="{{ route('about') }}">About</a> ·
            <a href="{{ route('faq') }}">FAQ</a> ·
            <a href="{{ route('contact') }}">Contact</a> ·
            <a href="{{ route('book.call') }}">Book a call</a>
            @guest · <a href="{{ route('login') }}">Sign In</a>@endguest
        </p>
    </footer>

</div>

<script>
    (function () {
        var stars = document.getElementById('stars');
        for (var i = 0; i < 70; i++) {
            var s = document.createElement('span');
            s.className = 'star';
            var size = Math.random() * 2.2 + 0.6;
            s.style.cssText =
                'left:' + (Math.random() * 100) + '%;' +
                'top:' + (Math.random() * 100) + '%;' +
                'width:' + size + 'px;height:' + size + 'px;' +
                '--d:' + (Math.random() * 5 + 2.5) + 's;' +
                '--dl:-' + (Math.random() * 5) + 's;';
            stars.appendChild(s);
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.15 });
        document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
    })();
</script>
@yield('scripts')
@auth
    @include('partials.help-button')
@endauth
@include('partials.chat-widget')
</body>
</html>

{{-- Phones only: once the page's own buttons scroll away, sign-up and the app stay within thumb
     reach (LP-08). Guests only. Watches [data-hero-cta] when the page has one, otherwise shows
     after most of a screen of scrolling. The chat bubble lifts above it while it is showing. --}}
@guest
    <style>
        .cta-bar { position: fixed; left: 0; right: 0; bottom: 0; z-index: 80; display: grid; grid-template-columns: 1.4fr 1fr; gap: 8px;
            padding: 10px 12px; background: rgba(7,29,39,.94); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
            border-top: 1px solid rgba(255,255,255,.12); transform: translateY(110%); transition: transform .25s ease; }
        .cta-bar .ui-btn { min-height: 48px; font-size: .95rem; padding: 10px 12px; border-radius: 14px; display: flex; }
        .cta-bar-on .cta-bar { transform: none; }
        .cta-bar-on .scw-bubble { bottom: 84px !important; }
        .cta-bar-on .scw-invite, .cta-bar-on .scw-panel { bottom: 156px !important; }
        @media (min-width: 960px) { .cta-bar { display: none; } }
    </style>
    <div class="cta-bar" data-cta-bar aria-hidden="true">
        <a class="ui-btn ui-btn--primary" href="{{ route('register') }}" tabindex="-1">Create account</a>
        <a class="ui-btn ui-btn--glass" href="{{ url('/') }}#get-the-app" tabindex="-1">Get the app</a>
    </div>
    <script>
        (function () {
            var bar = document.querySelector('[data-cta-bar]');
            if (!bar) { return; }
            var set = function (on) {
                document.body.classList.toggle('cta-bar-on', on);
                bar.setAttribute('aria-hidden', on ? 'false' : 'true');
                bar.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
            };
            var hero = document.querySelector('[data-hero-cta]');
            if (hero && 'IntersectionObserver' in window) {
                new IntersectionObserver(function (e) {
                    set(!e[0].isIntersecting && e[0].boundingClientRect.top < 0);
                }).observe(hero);
            } else {
                var check = function () { set(window.scrollY > window.innerHeight * 0.6); };
                window.addEventListener('scroll', check, { passive: true });
                check();
            }
        })();
    </script>
@endguest

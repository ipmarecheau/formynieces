{{-- Shared public site navigation — included by the home page and layouts/public,
     so every public page carries the identical bar. Self-contained styles.
     Mobile-first: on a phone it is brand + one action + a tap menu (no hover, no JS);
     from 860px the menu items sit inline. --}}
<style>
    .ss-nav { position: sticky; top: 0; z-index: 100; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        background: rgba(251,248,242,.94); border-bottom: 1px solid #e7ddcd; }
    .ss-nav-inner { max-width: 1080px; margin: 0 auto; padding: 0 12px; height: 60px;
        display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .ss-brand { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; min-height: 44px;
        font-family: 'Fredoka', 'Nunito', sans-serif; font-weight: 700; font-size: 19px; color: #12222e; flex-shrink: 0; }
    .ss-brand img { width: 32px; height: 32px; }
    .ss-brand-word { display: none; }
    .ss-right { display: flex; align-items: center; gap: 6px; }
    .ss-book, .ss-logout button { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px;
        background: #f2a900; color: #3a2900; border: none; font-family: 'Fredoka','Nunito',sans-serif; font-weight: 600;
        font-size: 15px; text-decoration: none; cursor: pointer; white-space: nowrap; }
    .ss-menu { position: relative; }
    .ss-menu > summary { list-style: none; display: inline-flex; align-items: center; justify-content: center;
        width: 44px; height: 44px; border-radius: 999px; border: 1.5px solid #e7ddcd; background: #fff; cursor: pointer; color: #12222e; }
    .ss-menu > summary::-webkit-details-marker { display: none; }
    .ss-menu[open] > summary { border-color: #0d7d8c; color: #0d7d8c; }
    .ss-panel { position: absolute; right: 0; top: calc(100% + 8px); width: min(260px, calc(100vw - 24px)); padding: 8px;
        background: #fff; border: 1px solid #e7ddcd; border-radius: 16px; box-shadow: 0 16px 36px rgba(12,31,44,.14);
        display: grid; gap: 2px; }
    .ss-panel a { display: flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: 10px;
        color: #12222e; font-weight: 700; font-size: 15px; text-decoration: none; }
    .ss-panel hr { border: 0; border-top: 1px solid #efe7da; margin: 4px 6px; }
    .ss-panel .ss-door { color: #0d7d8c; }
    .ss-panel .ss-logout { display: block; padding: 6px 4px 2px; }
    .ss-panel .ss-logout button { width: 100%; justify-content: center; }
    .ss-user { padding: 6px 12px 2px; font-size: 13px; font-weight: 700; color: #4a5e70; }
    .ss-inline { display: none; }
    @media (hover: hover) {
        .ss-panel a:hover { background: #e6f3f4; color: #0d7d8c; }
        .ss-book:hover, .ss-logout button:hover { background: #ffbc1f; }
        .ss-inline a:hover { color: #0d7d8c; background: #e6f3f4; }
    }
    .ss-nav a:focus-visible, .ss-nav summary:focus-visible, .ss-nav button:focus-visible { outline: 3px solid #0d7d8c; outline-offset: 2px; }
    @media (min-width: 360px) { .ss-brand-word { display: inline; } .ss-nav-inner { padding: 0 16px; } }
    @media (min-width: 860px) {
        .ss-nav-inner { padding: 0 28px; height: 64px; }
        .ss-menu { display: none; }
        .ss-inline { display: flex; align-items: center; gap: 4px; }
        .ss-inline a { color: #40566a; font-size: 14px; font-weight: 700; text-decoration: none; padding: 10px 12px; border-radius: 999px; }
        .ss-inline .ss-door { color: #0d7d8c; }
        .ss-inline .ss-user { padding: 0 8px; }
        .ss-right { gap: 10px; }
    }
</style>
<header class="ss-nav">
    <div class="ss-nav-inner">
        <a class="ss-brand" href="{{ url('/') }}" aria-label="SmoothSeas home">
            <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32"><span class="ss-brand-word">SmoothSeas</span>
        </a>
        <div class="ss-right">
            <nav class="ss-inline" aria-label="Site">
                <a href="{{ route('about') }}">About</a>
                <a href="{{ route('faq') }}">FAQ</a>
                <a href="{{ route('contact') }}">Contact</a>
                @auth
                    <span class="ss-user">Hi, {{ \Illuminate\Support\Str::of(auth()->user()->name)->before(' ') }} 👋</span>
                    <a class="ss-door" href="{{ auth()->user()->isStudent() ? route('student.voyage') : route('dashboard') }}">My Dashboard</a>
                @else
                    <a href="{{ route('book.call') }}">Book a call</a>
                    <a class="ss-door" href="{{ route('login') }}">Parents</a>
                    <a class="ss-door" href="{{ route('student.login') }}">Students</a>
                @endauth
            </nav>
            @auth
                <form method="POST" action="{{ route('logout') }}" class="ss-logout">@csrf<button type="submit">Log out</button></form>
            @else
                <a class="ss-book" href="{{ route('signup.start') }}">Sign up</a>
            @endauth
            <details class="ss-menu">
                <summary aria-label="Menu">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
                </summary>
                <div class="ss-panel">
                    @auth
                        <div class="ss-user">Hi, {{ \Illuminate\Support\Str::of(auth()->user()->name)->before(' ') }} 👋</div>
                        <a class="ss-door" href="{{ auth()->user()->isStudent() ? route('student.voyage') : route('dashboard') }}">My Dashboard</a>
                    @else
                        <a class="ss-door" href="{{ route('login') }}">Parent sign in</a>
                        <a class="ss-door" href="{{ route('student.login') }}">Student sign in</a>
                    @endauth
                    <hr>
                    @guest<a href="{{ route('book.call') }}">Book a free call</a>@endguest
                    <a href="{{ route('about') }}">About</a>
                    <a href="{{ route('faq') }}">FAQ</a>
                    <a href="{{ route('contact') }}">Contact</a>
                </div>
            </details>
        </div>
    </div>
</header>

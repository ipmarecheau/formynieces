{{-- Shared public site navigation — included by the home page and layouts/public,
     so every public page carries the identical bar. Self-contained styles. --}}
<style>
    .ss-nav { position: sticky; top: 0; z-index: 100; backdrop-filter: blur(10px);
        background: rgba(251,248,242,.92); border-bottom: 1px solid #e7ddcd; }
    .ss-nav-inner { max-width: 1040px; margin: 0 auto; padding: 0 22px; height: 62px;
        display: flex; align-items: center; justify-content: space-between; gap: 14px; }
    .ss-brand { display: inline-flex; align-items: center; gap: 9px; text-decoration: none;
        font-family: 'Fredoka', 'Nunito', sans-serif; font-weight: 700; font-size: 21px; color: #12222e; flex-shrink: 0; }
    .ss-brand img { width: 34px; height: 34px; }
    .ss-links { display: flex; align-items: center; gap: 8px; }
    .ss-anchor { color: #40566a; font-size: 14px; font-weight: 700; text-decoration: none;
        padding: 8px 12px; border-radius: 999px; transition: color .18s, background .18s; }
    .ss-anchor:hover { color: #0d7d8c; background: #e6f3f4; }
    .ss-toggle { display: inline-flex; background: #fff; border: 1px solid #e7ddcd; border-radius: 999px; padding: 4px; gap: 2px; }
    .ss-toggle a { font-family: 'Fredoka','Nunito',sans-serif; font-weight: 600; font-size: 13px; color: #40566a;
        padding: 7px 14px; border-radius: 999px; text-decoration: none; transition: background .16s, color .16s; }
    .ss-toggle a.is-on { background: #0d7d8c; color: #fff; }
    .ss-toggle a:hover { color: #0d7d8c; }
    .ss-toggle a.is-on:hover { color: #fff; }
    .ss-book { padding: 9px 18px; border-radius: 999px; background: #f2a900; color: #3a2900;
        font-family: 'Fredoka','Nunito',sans-serif; font-weight: 600; font-size: 15px; text-decoration: none;
        transition: background .18s, transform .16s; }
    .ss-book:hover { background: #ffbc1f; transform: translateY(-1px); }
    .ss-ghost { padding: 8px 16px; border-radius: 999px; background: transparent; border: 1.5px solid #e7ddcd;
        color: #40566a; font-family: 'Nunito',sans-serif; font-size: 14px; font-weight: 700; text-decoration: none;
        transition: border-color .18s, color .18s; }
    .ss-ghost:hover { border-color: #0d7d8c; color: #0d7d8c; }
    .ss-user { color: #12222e; font-size: 14px; font-weight: 700; margin-right: 4px; }
    .ss-logout { display: inline; margin: 0; }
    .ss-logout button { padding: 9px 18px; border-radius: 999px; background: #f2a900; color: #3a2900; border: none;
        font-family: 'Fredoka','Nunito',sans-serif; font-weight: 600; font-size: 15px; cursor: pointer; }
    @media (max-width: 680px) { .ss-anchor { display: none; } }
</style>
<header class="ss-nav">
    <div class="ss-nav-inner">
        <a class="ss-brand" href="{{ url('/') }}">
            <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="34" height="34"> SmoothSeas
        </a>
        <div class="ss-links">
            @auth
                <a class="ss-anchor" href="{{ route('about') }}">About</a>
                <a class="ss-anchor" href="{{ route('faq') }}">FAQ</a>
                <a class="ss-anchor" href="{{ route('contact') }}">Contact</a>
                <span class="ss-user">Hi, {{ \Illuminate\Support\Str::of(auth()->user()->name)->before(' ') }} 👋</span>
                <a class="ss-ghost" href="{{ auth()->user()->isStudent() ? route('student.voyage') : route('dashboard') }}">My Dashboard</a>
                <form method="POST" action="{{ route('logout') }}" class="ss-logout">@csrf<button type="submit">Log out</button></form>
            @else
                <a class="ss-anchor" href="{{ route('about') }}">About</a>
                <a class="ss-anchor" href="{{ route('faq') }}">FAQ</a>
                <a class="ss-anchor" href="{{ route('contact') }}">Contact</a>
                <nav class="ss-toggle" aria-label="Sign in">
                    <a class="is-on" href="{{ route('login') }}">Parents</a>
                    <a href="{{ route('student.login') }}">Students</a>
                </nav>
                <a class="ss-book" href="{{ route('book.call') }}">Book a call</a>
            @endauth
        </div>
    </div>
</header>

{{-- Shared public footer — the landing and every public page. --}}
<footer class="ui-footer">
    <style>
        .ui-footer { padding: 28px 0 110px; font-size: .88rem; color: var(--muted); border-top: 1px solid var(--line); }
        .ui-footer .foot { display: grid; gap: 12px; }
        .ui-footer .foot-brand { display: flex; align-items: center; gap: 8px; }
        .ui-footer nav { display: flex; flex-wrap: wrap; gap: 2px 16px; }
        .ui-footer nav a { color: var(--muted); text-decoration: none; font-weight: 700; padding: 8px 0; }
        @media (hover: hover) { .ui-footer nav a:hover { color: var(--teal); } }
        @media (min-width: 960px) {
            .ui-footer { padding-bottom: 36px; }
            .ui-footer .foot { grid-auto-flow: column; justify-content: space-between; align-items: center; }
        }
    </style>
    <div class="ui-wrap foot">
        <div class="foot-brand">
            <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="26" height="26">
            <span>© {{ date('Y') }} SmoothSeas · Built in Trinidad &amp; Tobago</span>
        </div>
        <nav aria-label="Footer">
            <a href="{{ route('about') }}">About</a>
            <a href="{{ route('how-we-teach') }}">How we teach</a>
            <a href="{{ route('faq') }}">FAQ</a>
            <a href="{{ route('blog.index') }}">Blog</a>
            <a href="{{ route('contact') }}">Contact</a>
            <a href="{{ route('terms') }}">Terms</a>
            <a href="{{ route('privacy') }}">Privacy</a>
            <a href="{{ route('login') }}">Parent sign in</a>
            <a href="{{ route('student.login') }}">Student sign in</a>
        </nav>
    </div>
</footer>

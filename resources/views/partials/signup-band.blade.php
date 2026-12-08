{{-- Closing call to action for every public page: sign up and the app lead, a call stays one
     tap away. Signed-in visitors get their dashboard instead of the pitch. --}}
@php
    $bandTitle = $title ?? "Set your child's course for SEA.";
    $bandLede = $lede ?? 'Create your account in about 2 minutes — your child can be practising tonight.';
@endphp
<section class="ui-signup">
    <style>
        .ui-signup { position: relative; isolation: isolate; overflow: hidden; background: var(--sea); color: #fff; text-align: center; padding: 56px 0; }
        .ui-signup::before { content: ''; position: absolute; inset: 0; z-index: -1; background: radial-gradient(50% 70% at 50% 0%, rgba(13,135,150,.5), transparent 70%); }
        .ui-signup h2 { font-size: clamp(1.6rem, 1.25rem + 1.8vw, 2.4rem); }
        .ui-signup .ui-lede { color: #b9cdd4; max-width: 34rem; margin-inline: auto; }
        .ui-signup .ui-actions { max-width: 420px; margin: 24px auto 0; }
        .ui-signup .sub { color: #a9bec6; font-size: .9rem; margin-top: 16px; }
        .ui-signup .sub a { color: #fff; font-weight: 700; }
        @media (min-width: 600px) { .ui-signup { padding: 80px 0; } .ui-signup .ui-actions { max-width: none; justify-content: center; } }
    </style>
    <div class="ui-wrap">
        <h2>{{ $bandTitle }}</h2>
        @auth
            <p class="ui-lede">Your child's voyage is already under way.</p>
            <div class="ui-actions">
                <a class="ui-btn ui-btn--primary" href="{{ auth()->user()->isStudent() ? route('student.voyage') : route('dashboard') }}">Go to your dashboard →</a>
            </div>
        @else
            <p class="ui-lede">{{ $bandLede }}</p>
            <div class="ui-actions">
                <a class="ui-btn ui-btn--primary" href="{{ route('register') }}">Create your account →</a>
                <a class="ui-btn ui-btn--glass" href="{{ url('/') }}#get-the-app">Get the app</a>
            </div>
            <p class="sub">Prefer to talk first? <a href="{{ route('book.call') }}">Book a free call</a> — 15 minutes with our team.</p>
        @endauth
    </div>
</section>

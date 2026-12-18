{{-- Week-sim audit W5: the landing page stays the landing page for anyone signed in on the web (a
     child's sign-in is remembered for months, often on a parent's browser). A slim bar says who is
     signed in, goes straight to their home, and offers "Not you? Sign out". Inside the apps the
     home page never renders (NativeAppScreens sends app users home). --}}
@auth
    @php
        $signedInUser = auth()->user();
        $signedInHome = $signedInUser->isStudent()
            ? route('student.voyage')
            : app(\App\Services\Auth\HomeRoute::class)->for($signedInUser);
        $signedInName = \Illuminate\Support\Str::before(trim((string) $signedInUser->name), ' ') ?: 'you';
    @endphp
    <style>
        .sib { position: relative; z-index: 60; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 14px;
            padding: 8px 14px; background: #0b3a4a; color: #e6f6fb; font: 600 .95rem/1.3 'Nunito', system-ui, sans-serif;
            border-bottom: 1px solid rgba(255,255,255,.14); text-align: center; }
        .sib-who b { color: #fde68a; }
        .sib-go { display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 999px;
            background: #f6b71e; color: #1c1300; font-weight: 800; text-decoration: none; }
        .sib-go:focus-visible, .sib-out:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
        .sib form { margin: 0; }
        .sib-out { min-height: 44px; padding: 0 10px; background: none; border: 0; color: #cfe9f2; font: inherit; text-decoration: underline; cursor: pointer; }
    </style>
    <div class="sib" role="region" aria-label="Signed in" data-testid="signed-in-bar">
        <span class="sib-who">Signed in as <b>{{ $signedInName }}</b></span>
        <a class="sib-go" href="{{ $signedInHome }}">{{ $signedInUser->isStudent() ? 'Go to my Voyage ⛵' : 'Go to my dashboard →' }}</a>
        <form method="POST" action="{{ route('logout') }}">
            @csrf
            <button type="submit" class="sib-out">Not you? Sign out</button>
        </form>
    </div>
@endauth

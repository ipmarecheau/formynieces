{{-- The child's "me" button, top right of the Voyage (child-day audit, 2026-12-12): their name and
     XP, a way to the personal + crew XP boards, and Log out tucked in here so it can't be tapped by
     accident in the header. A plain <details> menu — no Alpine, so nothing wraps a wire:click. --}}
@php
    $me = auth()->user();
    $myXp = $me ? app(\App\Services\Crews\Leaderboards::class)->lifetimeXp($me) : 0;
    $initial = mb_strtoupper(mb_substr($me?->displayName() ?? $me?->name ?? '?', 0, 1));
@endphp
<style>
    .spm { position: relative; flex: none; }
    .spm > summary { list-style: none; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
        min-height: 44px; padding: 0 6px 0 4px; border-radius: 999px; background: rgba(255,255,255,0.12);
        color: #fff; font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.85rem; }
    .spm > summary::-webkit-details-marker { display: none; }
    .spm-avatar { width: 36px; height: 36px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
        background: linear-gradient(135deg, #f6b71e, #f97316); color: #fff; font-family: 'Fredoka One', 'Fredoka', cursive; font-size: 1.1rem; }
    .spm-xp { color: #fde68a; padding-right: 6px; }
    .spm-panel { position: absolute; right: 0; top: calc(100% + 8px); z-index: 80; width: 240px; background: #0c2440;
        border: 1.5px solid rgba(246,183,30,0.45); border-radius: 18px; padding: 14px; box-shadow: 0 18px 40px rgba(0,0,0,0.45);
        color: #e6f2fb; font-family: 'Nunito', sans-serif; }
    .spm-name { font-family: 'Fredoka One', 'Fredoka', cursive; font-size: 1.1rem; color: #fde68a; margin: 0 0 2px; }
    .spm-sub { font-size: 0.85rem; color: #93b2cc; margin: 0 0 12px; }
    .spm-link, .spm-out { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 46px; padding: 0 12px; border-radius: 12px;
        text-decoration: none; color: #e6f2fb; font-weight: 800; font-size: 0.95rem; background: #12335a; border: none; cursor: pointer;
        font-family: inherit; margin-bottom: 8px; text-align: left; }
    .spm-out { background: transparent; border: 1px solid rgba(255,255,255,0.18); color: #bcd3e6; margin-bottom: 0; }
    /* Smallest phone (320×453): slimmer bars, headings and padding; reading text, 44px taps and map markers keep their size. */
    @media (max-width: 360px) {
        .spm > summary { font-size: 0.76rem; gap: 4px; padding: 0 4px 0 3px; }
        .spm-avatar { width: 30px; height: 30px; font-size: 0.95rem; }
        .spm-xp { padding-right: 4px; }
    }
</style>
<details class="spm" data-testid="profile-menu">
    <summary aria-label="My profile">
        <span class="spm-avatar" aria-hidden="true">{{ $initial }}</span>
        <span class="spm-xp">{{ number_format($myXp) }} XP</span>
    </summary>
    <div class="spm-panel">
        <p class="spm-name">{{ $me?->displayName() ?? $me?->name }}</p>
        <p class="spm-sub">⭐ {{ number_format($myXp) }} XP earned so far</p>
        <a class="spm-link" href="{{ route('student.crew') }}">🏆 My XP &amp; crew boards</a>
        <a class="spm-link" href="{{ route('student.homework') }}">📚 My homework</a>
        <a class="spm-link" href="{{ route('student.past-papers') }}" data-testid="past-papers-link">📝 Real SEA papers</a>
        <form method="POST" action="{{ route('logout') }}">
            @csrf
            <button type="submit" class="spm-out">Log out</button>
        </form>
    </div>
</details>

{{-- LP-16 — the live class timetable, rendered from config/classes.php. Mobile-first: the two
     class cards stack on a phone and sit side by side from 600px. --}}
@php
    $classDays = config('classes.days', []);
    $classTime = fn (string $time): string => \Illuminate\Support\Carbon::createFromFormat('H:i', $time)->format('g:i');
    $classMinutes = fn (array $group): int => (int) \Illuminate\Support\Carbon::createFromFormat('H:i', $group['start'])
        ->diffInMinutes(\Illuminate\Support\Carbon::createFromFormat('H:i', $group['end']));
@endphp
<div class="tt">
    <style>
        .ui-acc .tt { margin-top: 12px; }
        .tt-grid { display: grid; gap: 12px; }
        .tt-card { position: relative; background: var(--card); border: 1px solid var(--line); border-radius: var(--r, 22px); padding: 20px 18px; }
        .tt-card.is-fast { background: var(--sea); color: #fff; border-color: var(--sea); }
        .tt-tag { display: inline-block; font-size: .72rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--teal); }
        .tt-card.is-fast .tt-tag { color: #ffd25e; }
        .tt-card h3 { font-size: 1.2rem; margin-top: 6px; letter-spacing: -.015em; }
        .tt-for { color: var(--muted); font-size: .95rem; margin-top: 2px; }
        .tt-card.is-fast .tt-for { color: #b9cdd4; }
        .tt-time { font-size: 1.9rem; font-weight: 800; letter-spacing: -.03em; margin-top: 14px; }
        .tt-time span { font-size: 1rem; font-weight: 700; color: var(--muted); letter-spacing: 0; }
        .tt-card.is-fast .tt-time span { color: #a9bec6; }
        .tt-days { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
        .tt-days li { list-style: none; padding: 5px 10px; border-radius: 999px; font-size: .82rem; font-weight: 800; background: var(--teal-soft); color: var(--teal-deep); }
        .tt-card.is-fast .tt-days li { background: rgba(255,255,255,.1); color: #fff; }
        .tt-price { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); font-weight: 800; }
        .tt-price span { font-weight: 600; color: var(--muted); font-size: .9rem; }
        .tt-card.is-fast .tt-price { border-color: rgba(255,255,255,.14); }
        .tt-card.is-fast .tt-price span { color: #a9bec6; }
        .tt-note { text-align: center; color: var(--muted); font-size: .9rem; margin-top: 14px; }
        @media (min-width: 600px) { .tt-grid { grid-template-columns: 1fr 1fr; } .tt-card { padding: 24px 22px; } }
    </style>
    <div class="tt-grid">
        @foreach (config('classes.groups', []) as $group)
            <div class="tt-card {{ $group['accelerated'] ? 'is-fast' : '' }}">
                <span class="tt-tag">{{ $group['accelerated'] ? 'Accelerated · '.$classMinutes($group).' min' : 'Live class · '.$classMinutes($group).' min' }}</span>
                <h3>{{ $group['name'] }}</h3>
                <p class="tt-for">{{ $group['for'] }}</p>
                <p class="tt-time">{{ $classTime($group['start']) }}–{{ $classTime($group['end']) }} <span>pm</span></p>
                <ul class="tt-days" aria-label="Class days">
                    @foreach ($classDays as $day)
                        <li>{{ $day }}</li>
                    @endforeach
                </ul>
                <p class="tt-price">${{ $group['price'] }} {{ config('classes.currency') }} <span>/ month · Math, ELA &amp; Writing</span></p>
            </div>
        @endforeach
    </div>
    <p class="tt-note">{{ count($classDays) }} live classes a week · {{ config('classes.timezone_label') }}</p>
</div>

{{-- TD-03 — Smooth's greeting, the next (or live) class and quick actions. --}}
<x-filament-widgets::widget class="ss-widget">
    <section class="ss-hero" data-testid="today-hero">
        <div class="ss-hero-greet">
            <img src="{{ asset('images/voyage/companion/'.($waiting === 0 ? 'smooth-cheer.webp' : 'smooth.webp')) }}" alt="Smooth the turtle" class="ss-hero-smooth" width="96" height="96">
            <div>
                <p class="ss-hero-date">{{ $date }}</p>
                <h2 class="ss-hero-title">{{ $greeting }}@if ($firstName !== ''), {{ $firstName }}@endif</h2>
                <p class="ss-hero-sub">
                    @if ($waiting === 0)
                        Calm seas — nothing needs you right now.
                    @else
                        {{ $waiting }} {{ str('thing')->plural($waiting) }} {{ $waiting === 1 ? 'needs' : 'need' }} you today.
                    @endif
                </p>
            </div>
        </div>

        <div @class(['ss-next', 'is-live' => $next && $next['joinable']]) data-testid="next-class">
            @if ($next)
                <span class="ss-next-eyebrow">
                    @if ($next['live'])
                        <span class="ss-dot"></span> Live now
                    @elseif ($next['joinable'])
                        <span class="ss-dot"></span> Starting soon
                    @else
                        Next class
                    @endif
                </span>
                <strong class="ss-next-name">{{ $next['name'] }}</strong>
                <span class="ss-next-when">{{ $next['when'] }} · {{ $next['students'] }} {{ str('student')->plural($next['students']) }}</span>
                <span class="ss-next-acts">
                    <a href="{{ $liveClassUrl }}" class="ss-btn ss-btn--amber">{{ $next['joinable'] ? 'Join class' : 'Open class room' }}</a>
                    @if ($next['meeting_url'])
                        <a href="{{ $next['meeting_url'] }}" target="_blank" rel="noopener" class="ss-btn ss-btn--ghost">Zoom</a>
                    @endif
                </span>
            @else
                <span class="ss-next-eyebrow">Next class</span>
                <strong class="ss-next-name">No class on the timetable</strong>
            @endif
        </div>
    </section>

    <nav class="ss-quick" aria-label="Quick actions">
        @foreach ($quickActions as $action)
            <a href="{{ $action['url'] }}" class="ss-quick-item">
                <x-filament::icon :icon="$action['icon']" class="ss-quick-icon" />
                <span>{{ $action['label'] }}</span>
            </a>
        @endforeach
    </nav>
</x-filament-widgets::widget>

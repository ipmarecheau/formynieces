{{-- TD-04 — what needs the teacher: numbers first, each a link. --}}
<x-filament-widgets::widget class="ss-widget">
    <section class="ss-panel" data-testid="needs-you">
        <h3 class="ss-panel-title">Needs you</h3>
        <div class="ss-tiles">
            @foreach ($tiles as $tile)
                <a href="{{ $tile['url'] }}" @class(['ss-tile', 'ss-tone-'.$tile['tone'] => $tile['count'] > 0, 'is-clear' => $tile['count'] === 0]) data-testid="needs-{{ $tile['key'] }}">
                    <span class="ss-tile-icon"><x-filament::icon :icon="$tile['icon']" /></span>
                    <span class="ss-tile-count">{{ $tile['count'] }}</span>
                    <span class="ss-tile-label">{{ $tile['label'] }}</span>
                </a>
            @endforeach
        </div>
    </section>
</x-filament-widgets::widget>

{{-- TD-05 — each class at a glance: size, average Voyage progress, and pace mix. --}}
<x-filament-widgets::widget class="ss-widget">
    <section class="ss-panel" data-testid="class-snapshot">
        <h3 class="ss-panel-title">Your classes</h3>
        <div class="ss-classes">
            @foreach ($classes as $class)
                <a href="{{ $class['url'] }}" class="ss-class" data-testid="class-{{ $class['group'] }}" wire:key="class-{{ $class['group'] }}">
                    @include('filament.admin.ring', ['percent' => $class['voyage_percent'], 'size' => 60, 'label' => $class['voyage_percent'].'% of the Voyage conquered, class average'])
                    <span class="ss-class-body">
                        <strong>{{ $class['name'] }}</strong>
                        <span class="ss-muted">{{ $class['students'] }} {{ str('student')->plural($class['students']) }} · avg Voyage</span>
                        <span class="ss-chips">
                            <span class="ss-badge ss-badge--good">{{ $class['on_track'] }} on track</span>
                            <span class="ss-badge ss-badge--warn">{{ $class['gap'] }} gap</span>
                            <span class="ss-badge ss-badge--sea">{{ $class['sprint'] }} sprint</span>
                            @if ($class['no_plan'] > 0)
                                <span class="ss-badge">{{ $class['no_plan'] }} no plan</span>
                            @endif
                        </span>
                    </span>
                </a>
            @endforeach
        </div>
    </section>
</x-filament-widgets::widget>

{{-- Orders re-audit 2: the return moment. The first learning screen she sees after "Sail the map" ticks
     today says so, and hands her on to the next order ("Next: Writer's Log →"). Once a day, then quiet;
     the lesson or practice stays the main button. --}}
@php
    $mapTicked = null;
    $mapStudent = auth()->user();
    $mapShownKey = 'orders.map-ticked-shown';
    if ($mapStudent?->isStudent() && session($mapShownKey) !== today()->toDateString()
        && app(\App\Services\Motivation\DailyPlanComposer::class)->hasMapActivity($mapStudent->id, today())) {
        $mapOrders = app(\App\Services\Motivation\TodaysOrders::class)->for($mapStudent);
        $mapRow = collect($mapOrders['rows'])->firstWhere('key', 'map');
        if (($mapRow['state'] ?? null) === 'done') {
            $mapTicked = ['next' => \App\Livewire\CaptainsOrders::nextOrderFor($mapStudent, 'map')];
            session([$mapShownKey => today()->toDateString()]);
        }
    }
@endphp
@if ($mapTicked)
    <div class="ss-map-ticked" role="status" data-testid="map-order-ticked"
         style="width:100%;max-width:600px;margin:0 auto 12px;padding:10px 14px;border-radius:14px;background:linear-gradient(160deg,#f4e8c8,#e3cf9c);border:2px solid #5a3d21;color:#3d2b16;font-weight:800;font-size:15px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;">
        <span>Sail the map — done for today!</span>
        @if ($mapTicked['next'])
            <a href="{{ $mapTicked['next']['url'] }}" style="display:inline-flex;align-items:center;min-height:44px;color:#4a3119;text-decoration:underline;text-underline-offset:3px;">Next: {{ $mapTicked['next']['label'] }} →</a>
        @else
            <span>All today's orders are done, Captain.</span>
        @endif
    </div>
@endif

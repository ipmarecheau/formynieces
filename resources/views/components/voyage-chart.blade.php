{{-- OV-04..06 — the parchment sea chart the placement quiz draws, route by route.
     drawn: routes inked so far; animate: the route to ink now (0 = none);
     named: show every island's name; boat: show the child's boat at the first island.
     Islands not reached yet show "?" (OV-05). Every animation's base style is its
     finished frame, so "reduce motion" simply shows the still chart (OV-07). --}}
@props(['drawn' => 0, 'animate' => 0, 'named' => false, 'boatColour' => null, 'boatName' => null, 'width' => 260])
@php
    $islands = \App\Support\VoyageChart::ISLANDS;
    $boatHex = \App\Support\VoyageChart::boatHex($boatColour);
@endphp
<div class="ov-chart" style="max-width: {{ $width }}px">
    <svg viewBox="0 0 220 260" role="img" aria-label="Your sea chart: {{ $drawn }} of {{ \App\Support\VoyageChart::ROUTES }} routes drawn">
        <rect x="3" y="3" width="214" height="254" rx="14" fill="#f3ead2" stroke="#d9c79c" stroke-width="3"/>
        @foreach ([[30, 60], [150, 92], [104, 248], [196, 222], [24, 160]] as [$wx, $wy])
            <path d="M{{ $wx }} {{ $wy }} q6 -5 12 0 t12 0" fill="none" stroke="#bcd3cf" stroke-width="2" stroke-linecap="round"/>
        @endforeach

        {{-- Routes still to draw: faint dotted guides. --}}
        @for ($r = 1; $r <= \App\Support\VoyageChart::ROUTES; $r++)
            @if ($r > $drawn)
                <path d="{{ \App\Support\VoyageChart::routePath($r) }}" fill="none" stroke="#b9a983" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
            @endif
        @endfor

        {{-- Routes drawn: red ink. The newest one draws itself when animate names it. --}}
        @for ($r = 1; $r <= min($drawn, \App\Support\VoyageChart::ROUTES); $r++)
            <path d="{{ \App\Support\VoyageChart::routePath($r) }}" fill="none" stroke="#b3412f" stroke-width="3.5" stroke-linecap="round"
                  pathLength="100" @class(['ov-ink', 'ov-draw' => $r === $animate]) data-route="{{ $r }}"/>
        @endfor
        @if ($animate > 0 && $animate <= $drawn)
            <circle r="4.5" fill="#0f3d5e" class="ov-pen" style="offset-path: path('{{ \App\Support\VoyageChart::routePath($animate) }}')"/>
        @endif

        {{-- Islands: reached ones get a palm; the rest stay a mystery. --}}
        @foreach ($islands as $i => $island)
            @php($reached = $i <= $drawn)
            <g transform="translate({{ $island['x'] }} {{ $island['y'] }})" @if (! $reached) data-hidden-island @endif>
                <ellipse rx="17" ry="8" fill="{{ $reached ? '#e8c77a' : '#ddd2b4' }}" stroke="{{ $reached ? '#c99a3d' : '#c4b48e' }}" stroke-width="2"/>
                @if ($reached)
                    <ellipse rx="11" ry="4.5" cy="-1" fill="#7fbf6a"/>
                    <path d="M0 -2 q1 -9 -1 -15" stroke="#7a5a2b" stroke-width="2.2" fill="none"/>
                    <path d="M-1 -17 q-8 -2 -11 4 M-1 -17 q8 -3 11 3 M-1 -17 q-2 -7 -8 -9 M-1 -17 q4 -7 10 -7" stroke="#3f8f3a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
                    @if ($i === count($islands) - 1)
                        <text y="-22" text-anchor="middle" font-size="12">🏆</text>
                    @endif
                @else
                    <text y="4" text-anchor="middle" font-size="12" font-weight="800" fill="#9c8a62" font-family="Nunito, sans-serif">?</text>
                @endif
                @if ($named && $reached)
                    <text y="22" text-anchor="{{ $island['x'] > 170 ? 'end' : 'middle' }}" x="{{ $island['x'] > 170 ? 18 : 0 }}" font-size="10" font-weight="800" fill="#0f3d5e" font-family="Nunito, sans-serif">{{ $island['name'] }}</text>
                @endif
            </g>
        @endforeach

        @if ($boatName !== null)
            {{-- The child's boat, moored at the first island (OV-02/06). --}}
            <g transform="translate({{ $islands[0]['x'] - 38 }} {{ $islands[0]['y'] - 52 }})" data-boat>
                <path d="M0 14 h24 l-4 7 h-16 z" fill="{{ $boatHex }}" stroke="#0f3d5e" stroke-width="1.5"/>
                <path d="M12 13 V0 L22 11 Z" fill="#ffffff" stroke="#0f3d5e" stroke-width="1.2"/>
            </g>
        @endif
        <g transform="translate(196 236)"><circle r="10" fill="#fff" stroke="#c99a3d" stroke-width="1.5"/><path d="M0 -7 L3 0 L0 7 L-3 0 Z" fill="#b3412f"/></g>
    </svg>
    @if ($boatName !== null)
        <p class="ov-boat-tag"><span style="color: {{ $boatHex }}">⛵</span> {{ $boatName }}</p>
    @endif
</div>

@once
<style>
    .ov-chart { margin: 0 auto; }
    .ov-chart svg { display: block; width: 100%; height: auto; filter: drop-shadow(0 10px 22px rgba(0,0,0,0.35)); }
    .ov-boat-tag { text-align: center; font-weight: 800; color: #fde68a; margin-top: 8px; font-size: 14px; }
    .ov-ink { stroke-dasharray: 100; stroke-dashoffset: 0; }
    .ov-draw { animation: ov-draw 2.8s ease-in-out 0.3s both; }
    .ov-pen { offset-distance: 100%; opacity: 0; animation: ov-pen 2.8s ease-in-out 0.3s both; }
    @keyframes ov-draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
    @keyframes ov-pen { 0% { offset-distance: 0%; opacity: 1; } 95% { opacity: 1; } 100% { offset-distance: 100%; opacity: 0; } }
    @media (prefers-reduced-motion: reduce) {
        .ov-draw, .ov-pen { animation: none !important; }
    }
</style>
@endonce

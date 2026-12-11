{{-- OV-10: the child's own boat on their map — the colour and name they chose in onboarding. --}}
@php
    $sailor = auth()->user();
    $boatName = $sailor?->boat_name ?: 'Your boat';
@endphp
<span {{ $attributes->merge(['data-boat' => $sailor?->boat_colour ?? 'sunny']) }} title="{{ $boatName }}" role="img" aria-label="{{ $boatName }}">
    <svg viewBox="0 0 60 44" style="width: 1.25em; height: auto; display: block; overflow: visible;" aria-hidden="true">
        <path d="M30 26 V3 L50 23 Z" fill="#ffffff" stroke="#0c2440" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M4 28 h52 l-9 12 h-34 z" fill="{{ \App\Support\VoyageChart::boatHex($sailor?->boat_colour) }}" stroke="#0c2440" stroke-width="2" stroke-linejoin="round"/>
    </svg>
</span>

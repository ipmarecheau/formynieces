{{-- TD-05/08 — a progress ring (0–100). $percent, optional $size (px), $caption (inside), $label (aria). --}}
@php
    $size = $size ?? 56;
    $percent = max(0, min(100, (int) $percent));
    $radius = 15.9155;
@endphp
<span class="ss-ring" style="--ss-ring-size: {{ $size }}px" role="img" aria-label="{{ $label ?? $percent.'% conquered' }}">
    <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle class="ss-ring-track" cx="18" cy="18" r="{{ $radius }}" />
        @if ($percent > 0)
            <circle class="ss-ring-fill" cx="18" cy="18" r="{{ $radius }}" stroke-dasharray="{{ $percent }} {{ 100 - $percent }}" stroke-dashoffset="25" />
        @endif
    </svg>
    <span class="ss-ring-caption">{{ $caption ?? $percent.'%' }}</span>
</span>

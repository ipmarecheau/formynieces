{{-- CO-32: small drawn icons for Captain's Orders, in place of emoji (which look different on each
     phone and are read aloud by screen readers). Decorative: always aria-hidden. --}}
@props(['name', 'size' => 18])
<svg {{ $attributes->merge(['class' => 'co-ico']) }} width="{{ $size }}" height="{{ $size }}" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    @switch($name)
        @case('scroll')
            <path d="M7 4h11a2 2 0 0 1 2 2v1h-4" /><path d="M16 7v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h10" /><path d="M7 4a2 2 0 0 0-2 2v11" /><path d="M9 9h4M9 12h4" />
            @break
        @case('anchor')
            <circle cx="12" cy="5" r="2" /><path d="M12 7v14" /><path d="M5 13a7 7 0 0 0 14 0" /><path d="M9 10h6" />
            @break
        @case('compass')
            <circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" />
            @break
        @case('ship')
            <path d="M3 17h18l-2 3H5z" /><path d="M12 3v11" /><path d="M12 4l6 8h-6" /><path d="M11 6 6 12h5" />
            @break
        @case('book')
            <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /><path d="M8 7h7" />
            @break
        @case('wave')
            <path d="M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" /><path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
            @break
        @case('crew')
            <circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 19a6 6 0 0 1 12 0" /><path d="M14 19a4 4 0 0 1 7-2.5" />
            @break
        @case('check')
            <path d="m5 12 5 5 9-10" />
            @break
        @case('chevron-down')
            <path d="m6 9 6 6 6-6" />
            @break
        @case('chevron-left')
            <path d="m15 6-6 6 6 6" />
            @break
        @case('arrow-right')
            <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
            @break
        @default
            <circle cx="12" cy="12" r="4" />
    @endswitch
</svg>

@props(['size' => 120])
{{-- Level climb audit: the one drawn treasure chest (the welcome screen's), used wherever a chest is
     earned — never the 🧰 toolbox emoji, which reads as a red toolbox. --}}
<svg viewBox="0 0 200 160" width="{{ $size }}" height="{{ round($size * 0.8) }}" aria-hidden="true" {{ $attributes }}>
    <circle cx="100" cy="72" r="58" fill="#fde68a" opacity=".35"/>
    <rect x="30" y="78" width="140" height="70" rx="10" fill="#8a4b1f"/>
    <rect x="30" y="78" width="140" height="14" fill="#6b3712"/>
    <rect x="92" y="74" width="16" height="74" fill="#f6b71e"/>
    <rect x="30" y="118" width="140" height="8" fill="#6b3712"/>
    <path d="M30 78 Q30 40 100 40 Q170 40 170 78 Z" fill="#a85d27"/>
    <rect x="92" y="40" width="16" height="38" fill="#f6b71e"/>
    <rect x="94" y="70" width="12" height="14" rx="3" fill="#fde68a"/>
</svg>

{{-- TD-01 — the SmoothSeas brand layer for the admin panel: Fredoka for headings, then the theme. --}}
@php($themePath = \App\Providers\Filament\AdminPanelProvider::THEME_STYLESHEET)
<link rel="preconnect" href="https://fonts.bunny.net">
<link rel="stylesheet" href="https://fonts.bunny.net/css?family=fredoka:500,600,700&display=swap">
<link rel="stylesheet" href="{{ asset($themePath) }}?v={{ @filemtime(public_path($themePath)) ?: 1 }}" data-smoothseas-theme>
<meta name="theme-color" content="#084a62">

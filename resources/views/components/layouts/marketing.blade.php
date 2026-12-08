<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ $title ?? 'Free SEA Mock + Placement Report — SmoothSeas' }}</title>
    {{-- Funnel pages share the public theme, nav and footer with the rest of the site. --}}
    @include('partials.theme')
    @vite(['resources/js/app.js'])
    <x-mobile-base />
    @livewireStyles
</head>
<body>
    @include('partials.site-nav')
    <main>{{ $slot }}</main>
    @include('partials.site-footer')
    @livewireScripts
</body>
</html>

<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <title>{{ config('app.name', 'SmoothSeas') }}</title>
        <x-brand.head />
        <style>
            .guest-card .text-sm { font-size: .92rem; }
            .guest-card .mb-4 { margin-bottom: 16px; }
            .guest-card .mt-4 { margin-top: 16px; }
            .guest-card .mt-2 { margin-top: 6px; color: var(--danger); font-size: .85rem; font-weight: 700; }
            .guest-card .flex { display: block; }
            .guest-card p, .guest-card .text-gray-600 { color: var(--muted); }
        </style>
        @include('partials.auth-shell')
        <x-mobile-base />
    </head>
    <body class="ss-body">
        <header class="auth-top">
            <a class="auth-brand" href="{{ url('/') }}"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32">SmoothSeas</a>
            <a class="forgot" style="color:#fff" href="{{ route('login') }}">Sign in</a>
        </header>

        <div class="guest-wrap">
            <div class="guest-card">
                {{ $slot }}
            </div>
        </div>
    </body>
</html>

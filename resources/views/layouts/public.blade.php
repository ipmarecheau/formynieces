<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    @hasSection('seo')
        @yield('seo')
    @else
        <x-seo
            :title="html_entity_decode(View::yieldContent('title', 'SmoothSeas — SEA prep with a real teacher and a smart tutor app'), ENT_QUOTES)"
            :description="html_entity_decode(View::yieldContent('description', 'SEA prep for Trinidad & Tobago families: live classes with a real teacher, a smart daily tutor app and free past-paper booklets — Math, ELA and Writing.'), ENT_QUOTES)" />
    @endif
    {{-- One theme for every page a visitor sees without an account (shared with the landing). --}}
    @include('partials.theme')
    @yield('styles')
    <x-mobile-base />
</head>
<body>

@include('partials.site-nav')

<main>
    @yield('content')
</main>

{{-- Every public page closes on the same low-friction ask, unless it is itself a form. --}}
@unless (View::hasSection('no_signup_band'))
    @include('partials.signup-band', array_filter([
        'title' => html_entity_decode(View::yieldContent('signup_title'), ENT_QUOTES) ?: null,
        'lede' => html_entity_decode(View::yieldContent('signup_lede'), ENT_QUOTES) ?: null,
    ]))
@endunless

@include('partials.site-footer')

@unless (View::hasSection('no_cta_bar'))
    @include('partials.cta-bar')
@endunless

@yield('scripts')
@auth
    @include('partials.help-button')
@endauth
@include('partials.chat-widget')
</body>
</html>

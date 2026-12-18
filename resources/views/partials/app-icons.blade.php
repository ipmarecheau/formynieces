{{-- Home-screen identity: the web app manifest and icons, so "Add to Home Screen" (the iPhone
     route until the App Store listing is live) gets the SmoothSeas icon instead of a screenshot.
     @once: some pages pull in both the public theme and the brand head. --}}
@once
    <link rel="manifest" href="{{ route('manifest') }}">
    <link rel="icon" type="image/png" sizes="192x192" href="{{ asset('icon-192.png') }}">
    <link rel="apple-touch-icon" href="{{ asset('apple-touch-icon.png') }}">
    <meta name="theme-color" content="#071d27">
    <meta name="apple-mobile-web-app-title" content="SmoothSeas">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="mobile-web-app-capable" content="yes">
@endonce

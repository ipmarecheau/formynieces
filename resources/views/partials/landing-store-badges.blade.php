{{-- One store-style download badge for the landing page (LP-15).
     $store: 'android' | 'ios'; $url: the store/APK link, or null when not released yet;
     $beta: true when the iPhone link is the public TestFlight beta.
     An unreleased store never shows a dead link — Android falls back to nothing (the APK
     is the default), iPhone points to the web app's Add-to-Home-Screen help instead. --}}
@php($beta = $beta ?? false)
@if ($store === 'android')
    @if ($url)
        <a class="badge-store" href="{{ $url }}" @unless (str_contains($url, 'play.google')) download @endunless rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#3ddc84" d="M17.6 9.48l1.84-3.18a.39.39 0 0 0-.68-.39l-1.87 3.22a11.4 11.4 0 0 0-9.78 0L5.24 5.91a.39.39 0 1 0-.68.39L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>
            <span><small>{{ str_contains($url, 'play.google') ? 'Get it on' : 'Download for' }}</small><strong>{{ str_contains($url, 'play.google') ? 'Google Play' : 'Android' }}</strong></span>
        </a>
    @else
        <span class="badge-store soon"><span><small>Google Play</small><strong>Coming soon</strong></span></span>
    @endif
@else
    <a class="badge-store {{ $url ? '' : 'soon' }}" href="{{ $url ?: '#ios' }}" @if ($url) rel="noopener" @endif>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.77-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.750 2.27-1.6 2.78-.41 6.89 1.15 9.14.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.970-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.010.61-2.66 1.37-.58.67-1.1 1.76-.96 2.8 1.01.08 2.05-.52 2.68-1.28z"/></svg>
        <span><small>{{ $url ? ($beta ? 'iPhone beta on' : 'Download on the') : 'iPhone & iPad' }}</small><strong>{{ $url ? ($beta ? 'TestFlight' : 'App Store') : 'Use web app' }}</strong></span>
    </a>
@endif

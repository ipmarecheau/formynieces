<x-mail::message>
# {{ $child->name }} is all set to sail 🐢

Their SmoothSeas account is ready. Here is the **login ID** to keep on file:

<x-mail::panel>
**{{ $loginId }}**
</x-mail::panel>

For safety, we don't email passwords. You can **reveal or reset {{ $child->name }}'s password anytime** from your Parent Portal:

<x-mail::button :url="$manageUrl">
Manage {{ $child->name }}'s login
</x-mail::button>

@php($kidsApp = config('apps.kids'))
@if ($kidsApp['app_store'] || $kidsApp['play_store'] || $kidsApp['apk'])
**Get the SmoothSeas Kids app** for {{ $child->name }}'s phone or tablet:
@if ($kidsApp['app_store'])
[iPhone / iPad]({{ $kidsApp['app_store'] }})
@endif
@if ($kidsApp['play_store'])
· [Google Play]({{ $kidsApp['play_store'] }})
@elseif ($kidsApp['apk'])
· [Android]({{ $kidsApp['apk'] }})
@endif

The quickest sign-in is a 6-digit code: tap **Get a Kids app code** on your dashboard and {{ $child->name }} types it into the app.
@endif

Fair winds,<br>
The SmoothSeas crew
</x-mail::message>

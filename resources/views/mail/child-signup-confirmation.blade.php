<x-mail::message>
@if ($isReminder && ($daysLeft ?? 1) > 1)
# {{ $child->name }} has {{ $daysLeft }} free days left ⛵

{{ $child->name }} is sailing with SmoothSeas, live classes included, and gave this email as their grown-up's. They have **{{ $daysLeft }} free days left**. After that their account waits, with nothing lost, until a grown-up confirms.
@elseif ($isReminder)
# {{ $child->name }}'s voyage pauses tomorrow ⏳

{{ $child->name }} signed up for SmoothSeas {{ \App\Models\User::PENDING_GRACE_DAYS - 1 }} days ago and gave this email as their grown-up's. Their free days end **tomorrow**: after that their account waits, with nothing lost, until a grown-up confirms.
@else
# {{ $child->name }} has started SmoothSeas 🐢

{{ $child->name }} just signed up for SmoothSeas, our SEA preparation app, and gave this email as their grown-up's.

They can use everything, live classes included, free for **{{ \App\Models\User::PENDING_GRACE_DAYS }} days**.
@endif
To keep their voyage going, please confirm you're their grown-up and set up your parent account. It takes about a minute. The plan (live classes plus the app) is from ${{ config('classes.groups.foundation.price') }} {{ config('classes.currency') }} a month, billed monthly by our team. {{ $child->name }} has {{ \App\Models\User::PENDING_GRACE_DAYS }} free days, live classes included, and your first bill falls when they end.

<x-mail::panel>
**{{ $child->name }}'s login:** {{ \App\Services\Onboarding\ChildSignup::usernameOf($child) }}<br>
For safety we never email the secret code (PIN). Once you confirm, you can see or reset it from your dashboard.
</x-mail::panel>

<x-mail::button :url="$confirmUrl">
Confirm and set up my account
</x-mail::button>

Once you confirm, you'll see {{ $child->name }}'s progress, choose their SEA year, and their crew chat opens.

**Not your child?** [This isn't my child]({{ $notMineUrl }}) and we'll delete the account straight away.

Fair winds,<br>
The SmoothSeas crew
</x-mail::message>

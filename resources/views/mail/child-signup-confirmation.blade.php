<x-mail::message>
# {{ $child->name }} has started SmoothSeas 🐢

{{ $child->name }} just signed up for SmoothSeas, our SEA preparation app, and gave this email as their grown-up's.

They can explore everything for **{{ \App\Models\User::PENDING_GRACE_DAYS }} days**. To keep their voyage going, please confirm you're their grown-up and set up your free parent account. It takes about a minute, and nothing is charged until you confirm.

<x-mail::panel>
**{{ $child->name }}'s login** (a copy, in case they forget it)<br>
Login: **{{ \App\Services\Onboarding\ChildSignup::usernameOf($child) }}**<br>
@if ($child->child_password_enc)
Secret code (PIN): **{{ $child->child_password_enc }}**
@endif
</x-mail::panel>

<x-mail::button :url="$confirmUrl">
Confirm and set up my account
</x-mail::button>

Once you confirm, you'll see {{ $child->name }}'s progress, choose their SEA year, and their crew chat opens.

**Not your child?** [This isn't my child]({{ $notMineUrl }}) and we'll delete the account straight away.

Fair winds,<br>
The SmoothSeas crew
</x-mail::message>

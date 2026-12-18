<x-mail::message>
# {{ $child->name }} forgot their secret code 🐢

{{ $child->name }} (login **{{ \App\Services\Onboarding\ChildSignup::usernameOf($child) }}**) tapped "Forgot my code" on SmoothSeas and asked us to let you know.

@if ($isPending)
Confirm you're their grown-up and set up your parent account. From your dashboard you can then set them a new code. It takes about a minute.
@else
Sign in to your dashboard and open your children to see or reset their code.
@endif

<x-mail::button :url="$actionUrl">
{{ $isPending ? 'Confirm and reset their code' : 'Reset their code' }}
</x-mail::button>

If this wasn't {{ $child->name }}, you can ignore this email. Nothing has changed.

Fair winds,<br>
The SmoothSeas crew
</x-mail::message>

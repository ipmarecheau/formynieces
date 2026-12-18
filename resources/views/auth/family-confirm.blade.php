<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirm {{ $child->name }} · SmoothSeas</title>
    <style>
        body > .card form { display: flex; flex-direction: column; gap: 12px; }
        .check { display: flex; gap: 9px; align-items: flex-start; font-size: 14px; font-weight: 600; }
        .check input { width: 18px; height: 18px; flex: none; margin-top: 2px; }
        .email-fixed { background: #f1f5f9; border-radius: 10px; padding: 10px 12px; font-weight: 800; }
    </style>
    @include('partials.auth-shell')
    <x-mobile-base />
</head>
<body>
    <header class="auth-top">
        <a class="auth-brand" href="{{ url('/') }}"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="32" height="32">SmoothSeas</a>
    </header>

    <div class="card">
        <h1>Confirm {{ $child->name }}'s account</h1>
        <p class="sub">{{ $child->name }} signed up for SmoothSeas and gave your email. Set up your parent account to keep their voyage going and see their progress. The plan is from ${{ config('classes.groups.foundation.price') }} {{ config('classes.currency') }} a month, billed monthly by our team. {{ $child->name }} has {{ \App\Models\User::PENDING_GRACE_DAYS }} free days, live classes included; your first bill falls when they end.</p>

        @if ($hasAccount)
            <p class="sub">You already have a SmoothSeas account with this email.</p>
            <a href="{{ route('login') }}" class="btn" style="display:block;text-align:center;text-decoration:none;">Sign in to confirm →</a>
        @else
            {{-- One consent for every path: it unlocks the social buttons and is sent with the password form. --}}
            <label class="check" for="soc-agree">
                <input type="checkbox" id="soc-agree" name="consent" value="1" form="confirm-form" required @checked(old('consent'))>
                <span>I am {{ $child->name }}'s parent or guardian, I am 18 or older, and I accept the
                    <a href="{{ route('terms') }}" target="_blank" rel="noopener">Terms &amp; Conditions</a>.</span>
            </label>

            @include('auth.partials.social-buttons', ['consent' => true, 'consentOutside' => true])
            @if (! empty(\App\Services\Auth\SocialProviders::enabled()))
                <p class="soc-divider">or with a password</p>
            @endif

            @if ($errors->any())
                <div class="err">{{ $errors->first() }}</div>
            @endif

            <form method="POST" action="{{ route('family.confirm.store') }}" id="confirm-form">
                @csrf
                <div>
                    <label>Your email</label>
                    <p class="email-fixed">{{ $child->guardian_email }}</p>
                </div>
                <div>
                    <label for="name">Your name</label>
                    <input type="text" id="name" name="name" value="{{ old('name') }}" autocomplete="name">
                </div>
                <div>
                    <label for="password">Choose a password</label>
                    <input type="password" id="password" name="password" required autocomplete="new-password">
                </div>
                <div>
                    <label for="password_confirmation">Type it again</label>
                    <input type="password" id="password_confirmation" name="password_confirmation" required autocomplete="new-password">
                </div>
                <div>
                    <label for="target_sea_year">{{ $child->name }}'s SEA year</label>
                    <select id="target_sea_year" name="target_sea_year" required>
                        @foreach (\App\Services\Onboarding\SeaYears::options() as $year => $label)
                            <option value="{{ $year }}" @selected((int) old('target_sea_year', $child->target_sea_year) === $year)>{{ $label }}</option>
                        @endforeach
                    </select>
                </div>
                <button type="submit" class="btn">Confirm and set up →</button>
            </form>
        @endif
    </div>
</body>
</html>

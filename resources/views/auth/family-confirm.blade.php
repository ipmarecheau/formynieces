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
        <p class="sub">{{ $child->name }} signed up for SmoothSeas and gave your email. Set up your free parent account to keep their voyage going. You'll see their progress, and billing only starts once you confirm.</p>

        @if ($hasAccount)
            <p class="sub">You already have a SmoothSeas account with this email.</p>
            <a href="{{ route('login') }}" class="btn" style="display:block;text-align:center;text-decoration:none;">Sign in to confirm →</a>
        @else
            @include('auth.partials.social-buttons', ['consent' => true])
            <p class="soc-divider">or with a password</p>

            @if ($errors->any())
                <div class="err">{{ $errors->first() }}</div>
            @endif

            <form method="POST" action="{{ route('family.confirm.store') }}">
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
                        @for ($year = (int) now()->format('Y'); $year <= (int) now()->format('Y') + 3; $year++)
                            <option value="{{ $year }}" @selected((int) old('target_sea_year', $child->target_sea_year) === $year)>{{ $year }}</option>
                        @endfor
                    </select>
                </div>
                <label class="check"><input type="checkbox" name="age_attestation" value="1" required> I am {{ $child->name }}'s parent or guardian and I am 18 or older.</label>
                <label class="check"><input type="checkbox" name="terms" value="1" required> I accept the <a href="{{ route('terms') }}" target="_blank" rel="noopener">Terms &amp; Conditions</a>.</label>
                <button type="submit" class="btn">Confirm and set up →</button>
            </form>
        @endif
    </div>
</body>
</html>

@extends('layouts.public')

@section('title', 'Book a free SmoothSeas call — SEA prep for your child')
@section('description', 'Book a free 15-minute call with the SmoothSeas founder to see how the SEA voyage can help your child in Math, ELA and Writing — no pressure, no obligation.')

@section('no_cta_bar', true)
@section('no_signup_band', true)

@section('styles')
<style>
    .window { margin-top: 18px; display: inline-flex; padding: 8px 14px; border-radius: 12px; font-size: .88rem; font-weight: 700;
        background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); color: #d7e8ec; }
    .book-grid { display: grid; gap: 14px; }
    .skip h3 { font-size: 1.05rem; }
    .skip p { font-size: .95rem; margin: 4px 0 14px; }
    .booked { text-align: center; }
    .booked .icon { font-size: 2.4rem; }
    .booked h2 { font-size: 1.6rem; margin: 6px 0 8px; }
    .booked .when { display: inline-block; margin: 12px 0; padding: 10px 16px; border-radius: 14px; background: var(--teal-soft); color: var(--teal-deep); font-weight: 800; font-size: 1.1rem; }
    .booked p + p { margin-top: 8px; }
    @media (min-width: 860px) { .book-grid { grid-template-columns: 1.4fr 1fr; align-items: start; } }
</style>
@endsection

@section('content')
    <section class="ui-hero">
        <div class="ui-wrap">
            <span class="ui-eyebrow">Free call</span>
            <h1>Book your onboarding call.</h1>
            <p class="ui-lede">Fifteen minutes, free, no pressure. We will look at where your child is, answer your questions, and show you exactly how their voyage would look — Math, ELA and Writing.</p>
            <div class="window">🕒 Weekdays 5pm–8pm · Saturdays 8am–5pm · Trinidad &amp; Tobago time</div>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap">
            @if ($booked)
                <div class="ui-card ui-lift booked ui-narrow" style="margin-inline:auto">
                    <div class="icon">⚓</div>
                    <h2>Request received!</h2>
                    <p>Thanks, {{ $booked->parent_name }}. You asked for a 15-minute onboarding call on:</p>
                    <span class="when">{{ $booked->call_date->format('l j F') }} at {{ $booked->call_time->format('g:ia') }}</span>
                    <p>It isn't booked yet: we'll confirm this time (or suggest the nearest free one) by email at <strong>{{ $booked->email }}</strong>{{ $booked->phone ? ' or WhatsApp' : '' }}. If anything changes, just <a href="{{ route('contact') }}">send us a message</a>.</p>
                    @guest
                        <div class="ui-actions" style="justify-content:center;margin-top:18px"><a class="ui-btn ui-btn--primary" href="{{ route('register') }}">Create your account meanwhile →</a></div>
                    @endguest
                </div>
            @else
                <div class="book-grid">
                    <form method="POST" action="{{ route('book.store') }}" class="ui-card ui-lift">
                        @csrf
                        <div class="ui-row">
                            <div class="ui-field">
                                <label class="ui-label" for="call_date">Preferred date</label>
                                <input class="ui-input" id="call_date" name="call_date" type="date" value="{{ old('call_date') }}" min="{{ now()->toDateString() }}" required>
                                @error('call_date')<div class="ui-error">{{ $message }}</div>@enderror
                            </div>
                            <div class="ui-field">
                                <label class="ui-label" for="call_time">Preferred time</label>
                                <input class="ui-input" id="call_time" name="call_time" type="time" value="{{ old('call_time') }}" min="08:00" max="19:45" step="900" required>
                                @error('call_time')<div class="ui-error">{{ $message }}</div>@enderror
                            </div>
                        </div>
                        <div class="ui-field">
                            <label class="ui-label" for="parent_name">Your name</label>
                            <input class="ui-input" id="parent_name" name="parent_name" type="text" value="{{ old('parent_name') }}" required autocomplete="name">
                            @error('parent_name')<div class="ui-error">{{ $message }}</div>@enderror
                        </div>
                        <div class="ui-row">
                            <div class="ui-field">
                                <label class="ui-label" for="email">Email</label>
                                <input class="ui-input" id="email" name="email" type="email" value="{{ old('email') }}" required autocomplete="email">
                                @error('email')<div class="ui-error">{{ $message }}</div>@enderror
                            </div>
                            <div class="ui-field">
                                <label class="ui-label" for="phone">Phone <span class="opt">(for follow-up)</span></label>
                                <input class="ui-input" id="phone" name="phone" type="tel" value="{{ old('phone') }}" autocomplete="tel">
                                @error('phone')<div class="ui-error">{{ $message }}</div>@enderror
                            </div>
                        </div>
                        <div class="ui-actions"><button type="submit" class="ui-btn ui-btn--primary">Request my call</button></div>
                        <p class="ui-help">Pick a time inside our hours: weekdays 5pm–8pm, Saturdays 8am–5pm. This sends a request; we'll confirm the time by email or WhatsApp.</p>
                    </form>

                    @guest
                        <div class="ui-card skip">
                            <h3>🚀 Ready now?</h3>
                            <p>You don't need a call to start. Create your account in about 2 minutes — your child can be practising tonight, and you can still talk to us any time.</p>
                            <div class="ui-actions"><a class="ui-btn ui-btn--dark" href="{{ route('register') }}">Create your account</a></div>
                        </div>
                    @endguest
                </div>
            @endif
        </div>
    </section>
@endsection

@extends('layouts.public')

@section('title', 'Book a free SmoothSeas call — SEA prep for your child')
@section('description', 'Book a free 15-minute call with the SmoothSeas founder to see how the SEA voyage can help your child in Math, ELA and Writing — no pressure, no obligation.')

@section('styles')
<style>
    .book-hero { text-align: center; padding: 76px 0 40px; }
    .book-hero h1 {
        font-family: 'Fredoka One', cursive; font-size: clamp(30px, 5.4vw, 46px);
        background: linear-gradient(135deg, var(--teal-deep) 0%, var(--teal) 55%, #c98400 100%);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        margin-bottom: 16px;
    }
    .book-hero p { font-size: 17.5px; line-height: 1.7; color: var(--muted); max-width: 600px; margin: 0 auto; }
    .window-note {
        display: inline-flex; align-items: center; gap: 8px; margin-top: 22px;
        background: rgba(34,211,238,.14); border: 1.5px solid rgba(34,211,238,.4);
        border-radius: 999px; padding: 8px 18px; font-size: 13.5px; font-weight: 700; color: var(--aqua);
    }

    .book-grid { display: grid; grid-template-columns: 1fr; gap: 22px; max-width: 540px; margin: 0 auto; }

    .details-card { background: var(--card); border: 1.5px solid var(--border); border-radius: 22px; padding: 30px 28px; }
    .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 460px) { .field-row { grid-template-columns: 1fr; } }
    .field { margin-bottom: 18px; }
    .field label { display: block; font-size: 13.5px; font-weight: 800; color: var(--muted); margin-bottom: 7px; }
    .field input, .field select, .field textarea {
        width: 100%; background: var(--card2); border: 1.5px solid var(--border); border-radius: 12px;
        padding: 12px 14px; color: var(--text); font-family: 'Nunito', sans-serif; font-size: 15px;
        outline: none; transition: border-color .2s;
    }
    .field input:focus, .field select:focus, .field textarea:focus { border-color: rgba(34,211,238,.6); }
    .field textarea { min-height: 90px; resize: vertical; }
    .field .err { color: #fda4af; font-size: 12.5px; font-weight: 700; margin-top: 6px; }

    .booked-banner {
        background: linear-gradient(135deg, rgba(13,148,136,.25), rgba(34,211,238,.18));
        border: 1.5px solid rgba(94,234,212,.55); border-radius: 22px; padding: 34px 30px; text-align: center;
    }
    .booked-banner .b-icon { font-size: 38px; display: block; margin-bottom: 12px; }
    .booked-banner h2 { font-family: 'Fredoka One', cursive; font-size: 24px; margin-bottom: 12px; color: var(--teal-deep); }
    .booked-banner p { font-size: 15.5px; line-height: 1.7; color: var(--muted); max-width: 460px; margin: 0 auto 8px; }
    .booked-when { font-family: 'Fredoka One', cursive; font-size: 19px; color: var(--gold-light); margin: 10px 0 18px; display: block; }
</style>
@endsection

@section('content')
    <section class="book-hero">
        <div class="container">
            <h1 data-reveal>Book your onboarding call.</h1>
            <p data-reveal style="--rd:.08s">
                Fifteen minutes, free, no pressure. We will look at where your child is, answer your
                questions, and show you exactly how their voyage would look — Math, ELA and Writing.
            </p>
            <div class="window-note" data-reveal style="--rd:.14s">🕒 Weekdays 5pm–8pm · Saturdays 8am–5pm · Trinidad &amp; Tobago time</div>
        </div>
    </section>

    <section>
        <div class="container">
            @if ($booked)
                <div class="booked-banner" data-reveal>
                    <span class="b-icon">⚓</span>
                    <h2>You are on the calendar!</h2>
                    <p>{{ $booked->parent_name }}, your 15-minute onboarding call is booked for:</p>
                    <span class="booked-when">{{ $booked->call_date->format('l j F') }} at {{ $booked->call_time->format('g:ia') }}</span>
                    <p>We will confirm by email at <strong>{{ $booked->email }}</strong>. If anything changes, just <a href="{{ route('contact') }}" style="color: var(--aqua);">send us a message</a>.</p>
                </div>
            @else
                <div class="book-grid">
                    <form method="POST" action="{{ route('book.store') }}" data-reveal>
                        @csrf
                        <div class="details-card">
                            <div class="field-row">
                                <div class="field">
                                    <label for="call_date">Preferred date</label>
                                    <input id="call_date" name="call_date" type="date" value="{{ old('call_date') }}"
                                           min="{{ now()->toDateString() }}" required>
                                    @error('call_date')<div class="err">{{ $message }}</div>@enderror
                                </div>
                                <div class="field">
                                    <label for="call_time">Preferred time</label>
                                    <input id="call_time" name="call_time" type="time" value="{{ old('call_time') }}" required>
                                    @error('call_time')<div class="err">{{ $message }}</div>@enderror
                                </div>
                            </div>

                            <div class="field">
                                <label for="parent_name">Your name</label>
                                <input id="parent_name" name="parent_name" type="text" value="{{ old('parent_name') }}" required>
                                @error('parent_name')<div class="err">{{ $message }}</div>@enderror
                            </div>
                            <div class="field">
                                <label for="email">Email</label>
                                <input id="email" name="email" type="email" value="{{ old('email') }}" required>
                                @error('email')<div class="err">{{ $message }}</div>@enderror
                            </div>
                            <div class="field">
                                <label for="phone">Phone (for follow-up)</label>
                                <input id="phone" name="phone" type="tel" value="{{ old('phone') }}">
                                @error('phone')<div class="err">{{ $message }}</div>@enderror
                            </div>

                            <button type="submit" class="btn-primary">Request my call</button>
                            <p style="font-size: 12.5px; color: var(--dim); text-align: center; margin: 14px 0 0;">
                                We'll confirm your 15-minute call by email and phone.
                            </p>
                        </div>
                    </form>
                </div>
            @endif
        </div>
    </section>
@endsection

@extends('layouts.public')

@section('title', 'Contact SmoothSeas — SEA prep support for parents')
@section('description', 'Get in touch with the SmoothSeas team about SEA exam preparation, your account, or a question about the voyage. A real person will reply.')

@section('no_cta_bar', true)
@section('signup_title', 'Ready when you are.')

@section('styles')
<style>
    .contact-grid { display: grid; gap: 14px; }
    .side { display: grid; gap: 12px; align-content: start; }
    .side .ui-card { padding: 18px; }
    .side h3 { font-size: 1rem; }
    .side p { font-size: .95rem; margin-top: 4px; }
    .side a { font-weight: 800; }
    @media (min-width: 860px) { .contact-grid { grid-template-columns: 1.4fr 1fr; align-items: start; } }
</style>
@endsection

@section('content')
    <section class="ui-hero">
        <div class="ui-wrap">
            <span class="ui-eyebrow">Contact</span>
            <h1>Talk to a human.</h1>
            <p class="ui-lede">A question about the programme, billing, or whether SmoothSeas fits your child? Send it — we answer within one business day.</p>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap">
            <div class="contact-grid">
                <div class="ui-card ui-lift">
                    @if (session('trial_started'))
                        <div class="ui-alert ui-alert--ok">✅ {{ session('trial_started') }}</div>
                    @endif
                    @if (session('contact_sent'))
                        <div class="ui-alert ui-alert--ok">✅ Message received — thank you. We will reply within one business day.</div>
                    @endif

                    <form method="POST" action="{{ route('contact.send') }}">
                        @csrf
                        <div class="ui-row">
                            <div class="ui-field">
                                <label class="ui-label" for="name">Your name</label>
                                <input class="ui-input" id="name" name="name" type="text" value="{{ old('name') }}" required autocomplete="name">
                                @error('name')<div class="ui-error">{{ $message }}</div>@enderror
                            </div>
                            <div class="ui-field">
                                <label class="ui-label" for="email">Email</label>
                                <input class="ui-input" id="email" name="email" type="email" value="{{ old('email') }}" required autocomplete="email">
                                @error('email')<div class="ui-error">{{ $message }}</div>@enderror
                            </div>
                        </div>
                        <div class="ui-field">
                            <label class="ui-label" for="topic">Topic</label>
                            <select class="ui-input" id="topic" name="topic" required>
                                <option value="general" @selected(old('topic', 'general') === 'general')>General question</option>
                                <option value="onboarding" @selected(old('topic') === 'onboarding')>Onboarding my child</option>
                                <option value="billing" @selected(old('topic') === 'billing')>Billing</option>
                                <option value="technical" @selected(old('topic') === 'technical')>Technical trouble</option>
                                <option value="feedback" @selected(old('topic') === 'feedback')>Feedback</option>
                            </select>
                            @error('topic')<div class="ui-error">{{ $message }}</div>@enderror
                        </div>
                        <div class="ui-field">
                            <label class="ui-label" for="message">Message</label>
                            <textarea class="ui-input" id="message" name="message" required>{{ old('message') }}</textarea>
                            @error('message')<div class="ui-error">{{ $message }}</div>@enderror
                        </div>
                        <div class="ui-actions"><button type="submit" class="ui-btn ui-btn--primary">Send message</button></div>
                    </form>
                </div>

                <div class="side">
                    <div class="ui-card"><h3>📞 Prefer to just talk?</h3><p>Book a free <a href="{{ route('book.call') }}">15-minute onboarding call</a> — weekdays 5–8pm, Saturdays 8–5.</p></div>
                    <div class="ui-card"><h3>🚀 Ready to start?</h3><p><a href="{{ route('register') }}">Create your account</a> in about 2 minutes — your child can start today.</p></div>
                    <div class="ui-card"><h3>🛟 Already a member?</h3><p>Billing questions go straight to the front of the queue.</p></div>
                    <div class="ui-card"><h3>🇹🇹 Where we are</h3><p>A small family team in Trinidad &amp; Tobago — <a href="{{ route('about') }}">read our story</a>.</p></div>
                </div>
            </div>
        </div>
    </section>
@endsection

@extends('layouts.public')

@section('title', 'Terms & Conditions — SmoothSeas')
@section('description', 'The Terms & Conditions for using SmoothSeas, the SEA exam preparation platform for Caribbean families.')
@section('no_cta_bar', true)
@section('no_signup_band', true)

@section('styles')
<style>
    .terms-meta { font-size: .88rem; font-weight: 700; color: var(--muted); }
</style>
@endsection

@section('content')
    <section class="ui-hero">
        <div class="ui-wrap ui-narrow">
            <span class="ui-eyebrow">Legal</span>
            <h1>Terms &amp; Conditions</h1>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap ui-narrow">
            <div class="ui-card ui-lift ui-prose terms-body">
                @include('legal._terms-body')
            </div>
        </div>
    </section>
@endsection

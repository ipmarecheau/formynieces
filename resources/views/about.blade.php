@extends('layouts.public')

@section('title', 'About SmoothSeas — SEA prep built for Caribbean families')
@section('description', 'Why we built SmoothSeas: a calmer, kinder way to prepare Caribbean children for the SEA exam, with Smooth the turtle guiding every day and honest weekly reports for parents.')

@section('signup_title', 'Come meet the crew.')
@section('signup_lede', 'Create your account in about 2 minutes and see the voyage for yourself — your child can be practising tonight.')

@section('styles')
<style>
    .about-hero .ui-wrap { display: grid; gap: 22px; align-items: center; }
    .about-hero img { width: 150px; margin: 0 auto; filter: drop-shadow(0 18px 30px rgba(0,0,0,.45)); }
    .story { font-size: 1.05rem; }
    .story p + p { margin-top: 14px; }
    .story .drop::first-letter { font-size: 3em; font-weight: 800; color: var(--gold); float: left; line-height: .85; margin: 6px 10px 0 0; }
    .turtle { display: grid; gap: 18px; align-items: center; }
    .turtle img { width: 140px; margin: 0 auto; }
    .turtle p + p { margin-top: 10px; }
    .talk { text-align: center; margin-top: 18px; color: var(--muted); }
    .talk a { font-weight: 800; }
    @media (min-width: 760px) {
        .about-hero .ui-wrap { grid-template-columns: 1fr 200px; }
        .about-hero img { width: 200px; }
        .turtle { grid-template-columns: 180px 1fr; }
        .turtle img { width: 180px; }
    }
</style>
@endsection

@section('content')
    <section class="ui-hero about-hero">
        <div class="ui-wrap">
            <div>
                <span class="ui-eyebrow">About SmoothSeas</span>
                <h1>We started this for two little girls. Then we kept going.</h1>
                <p class="ui-lede">SmoothSeas began as a gift — a learning companion built by an uncle for his two nieces preparing for the SEA in Trinidad &amp; Tobago. It grew into a platform for every Caribbean family sailing the same waters.</p>
            </div>
            <img src="{{ asset('images/voyage/companion/smooth-chart.webp') }}" alt="Smooth the turtle, charting the course">
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap ui-narrow">
            <div class="ui-card ui-lift story">
                <p class="drop">Like most Caribbean parents, our founder watched the same cycle every year: expensive workbooks abandoned by February, extra lessons that teach to the test, and report cards that arrive too late to change anything. Nobody could answer the only question that mattered — <strong>how is my child actually doing, and what should we do tonight?</strong></p>
                <p>So he built the answer for his own family first. A platform that plans the whole SEA journey — <strong>Math, English Language Arts and Writing</strong> — re-plans it every single day around each child, reports honestly to the parent each week, and makes the child <strong>want</strong> to log in by putting a warm, patient companion named Smooth at the helm.</p>
                <p>Everything you see on this site was built for two real children first — our nieces — and only then offered to yours. We are a small, family-run team in Trinidad &amp; Tobago. We make no claims we have not watched happen at our own kitchen table.</p>
            </div>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap">
            <div class="ui-head">
                <span class="ui-eyebrow">What we believe</span>
                <h2 class="ui-h2">Four promises we build by.</h2>
                <p class="ui-lede">They shape every screen your child sees — and every report you read.</p>
            </div>
            <div class="ui-grid ui-grid--2">
                <div class="ui-card"><div class="ui-ico">🧭</div><h3>Honest progress, always</h3><p>You get the truth every week — real pace, real gaps, no rosy spin. A parent who knows exactly where the child stands can actually help.</p></div>
                <div class="ui-card"><div class="ui-ico">💛</div><h3>No shame in re-learning</h3><p>The child never sees red-ink percentages or failure screens. A missed rule triggers a gentle re-teach with Smooth — never a scolding.</p></div>
                <div class="ui-card"><div class="ui-ico">🏫</div><h3>We work with schools</h3><p>We complement the classroom, never compete with it. Graded school papers join the child's journal so one picture forms — at home and at school.</p></div>
                <div class="ui-card"><div class="ui-ico">🇹🇹</div><h3>Caribbean first</h3><p>Built in Trinidad &amp; Tobago for the SEA — our words, our context, our exam. Not a foreign course with a flag stickered on.</p></div>
            </div>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap ui-narrow">
            <div class="ui-card turtle">
                <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle, waving">
                <div>
                    <h3>Why a turtle?</h3>
                    <p>Because the SEA is a crossing, and nobody crosses an ocean in a sprint. A turtle is steady, calm, and carries its home on its back — it never panics, and it never stops.</p>
                    <p>That is exactly how we want a child to feel on exam day: <strong>prepared, unhurried, and sure of the way.</strong> So the companion who walks them through every lesson is a turtle named Smooth.</p>
                </div>
            </div>
            <p class="talk">Rather talk to us first? <a href="{{ route('book.call') }}">Book a free 15-minute call</a></p>
        </div>
    </section>
@endsection

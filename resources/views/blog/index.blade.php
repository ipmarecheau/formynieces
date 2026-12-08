@extends('layouts.public')

@section('seo')
    <x-seo title="SmoothSeas Resources — SEA prep, adaptive learning & AI, for T&T parents"
           description="Honest, practical guides for Trinidad & Tobago families preparing for the SEA: study plans, placement and composite scores, one-on-one adaptive learning, and what the evidence really says about AI in a child's education.">
        @php
            $k = '@';
            $home = url('/');
            $ld = [
                $k.'context' => 'https://schema.org',
                $k.'type' => 'Blog',
                'name' => 'SmoothSeas Resources',
                'url' => route('blog.index'),
                'description' => 'Guides on SEA preparation, adaptive learning and AI in education for Caribbean families.',
                'publisher' => [
                    $k.'type' => 'Organization',
                    'name' => 'SmoothSeas',
                    'url' => $home,
                ],
            ];
        @endphp
        <script type="application/ld+json">{!! json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    </x-seo>
@endsection
@section('signup_title', 'Put this into practice tonight.')

@section('styles')
<style>
    .filters { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 2px 0 6px; margin-bottom: 18px; }
    .filters::-webkit-scrollbar { display: none; }
    .chip { flex: none; display: inline-flex; align-items: center; min-height: 40px; font-size: .85rem; font-weight: 800; padding: 0 14px; border-radius: 999px;
        text-decoration: none; border: 1px solid var(--line); color: var(--muted); background: var(--card); }
    .chip.is-active { background: var(--ink); color: #fff; border-color: var(--ink); }
    .post { display: flex; flex-direction: column; text-decoration: none; color: inherit; transition: transform .15s, box-shadow .15s; }
    .post .cat { font-size: .72rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--teal); }
    .post h2 { font-size: 1.15rem; margin: 8px 0; letter-spacing: -.015em; }
    .post p { font-size: .95rem; flex: 1; }
    .post .meta { font-size: .8rem; font-weight: 700; color: var(--muted); margin-top: 14px; }
    @media (hover: hover) { .post:hover { transform: translateY(-2px); box-shadow: 0 18px 40px -24px rgba(7,29,39,.4); } }
</style>
@endsection

@section('content')
    <section class="ui-hero">
        <div class="ui-wrap">
            <span class="ui-eyebrow">Resources</span>
            <h1>Straight talk on SEA prep, learning &amp; AI</h1>
            <p class="ui-lede">Practical, honest guides for Trinidad &amp; Tobago parents — how placement really works, how children actually learn a topic to mastery, and what the evidence says (good and bad) about AI in your child's education.</p>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap">
        <nav class="filters" aria-label="Filter articles by category">
            <a href="{{ route('blog.index') }}" class="chip @if(! $activeCategory) is-active @endif">All</a>
            @foreach ($categories as $category)
                <a href="{{ route('blog.index', ['category' => $category]) }}"
                   class="chip @if($activeCategory === $category) is-active @endif">{{ $category }}</a>
            @endforeach
        </nav>

        <div class="ui-grid ui-grid--3 posts">
            @foreach ($articles as $article)
                <a class="ui-card post" href="{{ route('blog.show', $article->slug) }}">
                    <span class="cat">{{ $article->category }}</span>
                    <h2>{{ $article->title }}</h2>
                    <p>{{ $article->excerpt }}</p>
                    <span class="meta">{{ $article->published_at->format('M j, Y') }} · {{ $article->read_minutes }} min read</span>
                </a>
            @endforeach
        </div>
        </div>
    </section>
@endsection

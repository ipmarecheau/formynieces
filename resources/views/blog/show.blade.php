@extends('layouts.public')

@section('seo')
    <x-seo :title="$article->title . ' — SmoothSeas'"
           :description="$article->meta_description"
           type="article">
        @php
            $k = '@';
            $home = url('/');
            $ld = [
                $k.'context' => 'https://schema.org',
                $k.'type' => 'Article',
                'headline' => $article->title,
                'description' => $article->meta_description,
                'datePublished' => $article->published_at->toIso8601String(),
                'dateModified' => $article->updated_at->toIso8601String(),
                'author' => [
                    $k.'type' => 'Organization',
                    'name' => $article->author,
                ],
                'publisher' => [
                    $k.'type' => 'Organization',
                    'name' => 'SmoothSeas',
                    'url' => $home,
                ],
                'mainEntityOfPage' => route('blog.show', $article->slug),
                'keywords' => implode(', ', $article->keywords ?? []),
            ];
        @endphp
        <script type="application/ld+json">{!! json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
    </x-seo>
@endsection
@section('signup_title', "See your child's real progress — in one place.")
@section('signup_lede', 'SmoothSeas builds an adaptive daily plan for Math, ELA and Writing, re-teaches what your child misses, and gives you an honest parent view. Create your account in about 2 minutes.')

@section('styles')
<style>
    .art-hero .ui-eyebrow { text-decoration: none; }
    .art-hero h1 { max-width: 26ch; }
    .art-meta { margin-top: 14px; font-size: .88rem; font-weight: 700; color: #a9bec6; }
    .related { margin-top: 26px; }
    .related h3 { font-size: .78rem; text-transform: uppercase; letter-spacing: .12em; color: var(--muted); margin-bottom: 12px; }
    .related ul { list-style: none; display: grid; gap: 8px; }
    .related a { display: block; padding: 14px 16px; border-radius: 16px; background: var(--card); border: 1px solid var(--line); font-weight: 800; text-decoration: none; color: var(--ink); }
    .related .r-cat { display: block; font-size: .7rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--teal); margin-bottom: 2px; }
</style>
@endsection

@section('content')
    <section class="ui-hero art-hero">
        <div class="ui-wrap ui-narrow">
            <a class="ui-eyebrow" href="{{ route('blog.index', ['category' => $article->category]) }}">{{ $article->category }}</a>
            <h1>{{ $article->title }}</h1>
            <p class="art-meta">{{ $article->published_at->format('F j, Y') }} · {{ $article->read_minutes }} min read · {{ $article->author }}</p>
        </div>
    </section>

    <section class="ui-band">
        <div class="ui-wrap ui-narrow">
            <article class="ui-card ui-lift ui-prose">
                {!! $article->body_html !!}
            </article>

            @if ($related->isNotEmpty())
        <section class="related">
            <h3>Keep reading</h3>
            <ul>
                @foreach ($related as $item)
                    <li>
                        <span class="r-cat">{{ $item->category }}</span>
                        <a href="{{ route('blog.show', $item->slug) }}">{{ $item->title }}</a>
                    </li>
                @endforeach
            </ul>
        </section>
    @endif
        </div>
    </section>
@endsection

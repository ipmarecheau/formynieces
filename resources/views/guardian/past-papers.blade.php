<x-layouts::guardian>
@php($first = explode(' ', trim($student->name))[0])
<style>
    /* Audit r2 N10: practice papers in the parent app's own components — plain words, 14px+ labels. */
    .pp-form { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:0 14px; align-items:end; }
    @media (max-width:620px) { .pp-form { grid-template-columns:minmax(0,1fr); } }
    .pp-paper { display:flex; align-items:center; gap:12px; min-height:64px; padding:10px 0; border-top:1px solid var(--line); text-decoration:none; color:var(--ink); }
    .pp-paper:first-of-type { border-top:0; }
    .pp-paper .g-row-t { flex:1; }
</style>
<a href="{{ route('guardian.class') }}" class="g-btn g-btn-quiet" style="margin-left:-6px;">← Class</a>
<h1 class="g-page-h">Practice papers</h1>
<p class="g-page-sub">A real paper at the table, then a calm review together.</p>

@if (session('paper_created'))
    <div class="g-flash" role="status">Your paper is ready. Download it, give {{ $first }} time to sit it, then upload the pages for review.</div>
@endif

<section class="g-card" aria-labelledby="pp-new">
    <h2 id="pp-new">Make a paper for {{ $first }}</h2>
    <p class="g-muted" style="margin-bottom:14px;">Questions come only from topics {{ $first }} has already reached. You check every answer before it's marked.</p>
    <form method="POST" action="{{ route('guardian.past-papers.store', $student) }}" class="pp-form">
        @csrf
        <div class="g-field">
            <label for="subject">Subject</label>
            <select id="subject" name="subject"><option value="Math">Maths</option><option value="ELA">English</option></select>
        </div>
        <div class="g-field">
            <label for="length">Length</label>
            <select id="length" name="length"><option value="short">Short · 4 questions</option><option value="standard">Standard · 10 questions</option><option value="long">Long · 20 questions</option></select>
        </div>
        <div><button class="g-btn" type="submit"><x-guardian.icon name="paper" :size="18" /> Make the paper</button></div>
    </form>
</section>

<section class="g-card" aria-labelledby="pp-list">
    <h2 id="pp-list" style="margin-bottom:6px;">{{ $first }}'s papers</h2>
    @if ($sittings->isEmpty())
        <p class="g-muted">No papers yet. Make the first one above.</p>
    @else
        @foreach ($sittings as $sitting)
            <a href="{{ route('guardian.past-papers.show', [$student, $sitting]) }}" class="pp-paper">
                <x-guardian.icon name="paper" />
                <span class="g-row-t">{{ $sitting->subject === 'ELA' ? 'English' : 'Maths' }} · {{ ucfirst($sitting->length) }}
                    <span class="g-row-s">{{ $sitting->paper_code }} · {{ $sitting->issued_at->format('j M Y') }}</span>
                </span>
                <span class="g-badge {{ $sitting->status === 'graded' ? 'good' : '' }}">{{ $sitting->status === 'graded' ? $sitting->score.'/'.$sitting->total_marks : ucfirst(str_replace('_', ' ', $sitting->status)) }}</span>
                <x-guardian.icon name="chevron" :size="18" />
            </a>
        @endforeach
    @endif
</section>
</x-layouts::guardian>

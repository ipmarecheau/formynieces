{{--
    PB-06..16 — the SEA exam booklet. The page structure (toolbar, score banner, exam-page / page-inner /
    section-heading / exam-box / q-block / q-row / q-num / q-body / ans-area / page-footer) is the same
    markup the repo's framework/build_html.mjs compiles, styled by its exam_styles.css unchanged
    (public/css/sea-exam.css). Question text and diagrams are the repo's own rendered HTML.
    Before marking, no answer or worked solution is in the page (PB-08).
--}}
@php
    use App\Models\PastPaperAttempt;
    $isExam = $attempt->mode === PastPaperAttempt::MODE_EXAM;
    $isDrill = $attempt->marksOneAtATime();   // drills and mission questions are checked one at a time
    $isCheck = $attempt->mode === PastPaperAttempt::MODE_CHECK;
    $total = collect($pages)->sum(fn ($p) => $p['items']->count());
    $answered = collect($pages)->sum(fn ($p) => $p['items']->filter(fn ($i) => $i->response !== null && $i->response !== '' && $i->response !== [])->count());
    $minutes = intdiv((int) $attempt->seconds_used, 60);
    $exitUrl = match (true) {
        $isCheck && $attempt->module !== null => route('practice.enter', $attempt->module),
        $attempt->mode === PastPaperAttempt::MODE_MISSION => route('student.mission'),
        default => route('student.past-papers'),
    };
    $exitLabel = match (true) {
        $isCheck => 'Back to the level',
        $attempt->mode === PastPaperAttempt::MODE_MISSION => "Today's mission",
        default => 'All Papers',
    };
    $items = collect($pages)->flatMap(fn ($p) => $p['items']);
    $bootstrap = [
        'mode' => $attempt->mode,
        'review' => $review,
        'remaining' => $review ? null : $attempt->secondsRemaining(),
        'saveUrl' => route('student.past-papers.save', $attempt),
        'submitUrl' => route('student.past-papers.submit', $attempt),
        'checkUrl' => route('student.past-papers.check-item', [$attempt, '__POS__']),
        'guideUrl' => route('student.past-papers.guide', [$attempt, '__POS__']),
        'replyUrl' => route('student.past-papers.guide-reply', [$attempt, '__POS__']),
        'reloadUrl' => route('student.past-papers.attempt', $attempt),
        'symmetry' => $items->filter(fn ($i) => $i->version->question->answer_type === 'symmetry_grid')
            ->mapWithKeys(fn ($i) => [$i->position => is_array($i->response) ? $i->response : []]),
    ];
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<meta name="csrf-token" content="{{ csrf_token() }}">
<title>{{ $title }} — SmoothSeas</title>
<link rel="stylesheet" href="{{ asset('css/sea-exam.css') }}?v={{ filemtime(public_path('css/sea-exam.css')) }}">
<link rel="stylesheet" href="{{ asset('css/sea-exam-app.css') }}?v={{ filemtime(public_path('css/sea-exam-app.css')) }}">
</head>
<body @class(['show-solutions' => $review, 'sea-review' => $review, 'sea-mode-'.$attempt->mode])>

<header class="toolbar" role="toolbar" aria-label="Exam controls">
  <div class="tb-group">
    <a class="tb-pill" href="{{ $exitUrl }}" data-testid="exit">&larr; {{ $exitLabel }}</a>
    <span class="tb-brand">{{ $title }}</span>
    <span class="progress-chip" id="progress-chip">{{ $answered }} / {{ $total }} answered</span>
  </div>
  <div class="tb-group">
    @if (! $review && $attempt->time_limit_seconds)
      <span class="timer-display" id="timer-display" data-testid="timer">{{ sprintf('%02d:%02d', intdiv((int) $attempt->secondsRemaining(), 60), (int) $attempt->secondsRemaining() % 60) }}</span>
    @endif
  </div>
  <div class="tb-group">
    @if ($review)
      <button type="button" class="tb-pill success" id="btn-solutions">Hide Solutions</button>
    @elseif (! $isDrill)
      <form method="POST" action="{{ route('student.past-papers.submit', $attempt) }}" id="hand-in-form" style="display:inline;">
        @csrf
        <button type="submit" class="tb-pill primary" id="btn-hand-in" data-testid="hand-in">Hand in paper</button>
      </form>
    @endif
  </div>
</header>

@if ($review)
<div class="score-banner visible" id="score-banner" role="status" data-testid="score-banner">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
    <div>
      <strong>Results &amp; SEA Strand Breakdown</strong>
      @if ($isCheck)
        &mdash; {!! $attempt->passed ? '<b style="color:#15803d">Exam-ready!</b> This level stands up to real SEA questions.' : '<b style="color:#b45309">Not exam-ready yet.</b> Your star is safe — tap <b>Show me how</b>, then try fresh questions.' !!}
      @else
        &mdash; Read each worked solution, or tap <b>Show me how</b> on any question to walk through it.
      @endif
    </div>
    <a class="tb-pill" href="{{ $exitUrl }}" style="background:#f1f5f9;color:#0f172a;border-color:#cbd5e1;">Done</a>
  </div>
  <div class="score-grid" id="score-grid">
    <div class="score-card"><div class="sc-lbl">Auto-Graded</div><div class="sc-val" data-testid="score">{{ $attempt->score }} / {{ $attempt->auto_marks }} ({{ $attempt->percent() ?? 0 }}%)</div></div>
    @foreach ($attempt->strand_breakdown ?? [] as $strand => $row)
      <div class="score-card"><div class="sc-lbl">{{ $strand }}</div><div class="sc-val">{{ $row['earned'] }} / {{ $row['possible'] }}</div></div>
    @endforeach
    @if ($attempt->open_marks)
      <div class="score-card"><div class="sc-lbl">Written Self-Check</div><div class="sc-val">{{ $attempt->open_marks }} {{ \Illuminate\Support\Str::plural('mark', (int) $attempt->open_marks) }}</div></div>
    @endif
    <div class="score-card"><div class="sc-lbl">Time used</div><div class="sc-val" data-testid="time-used">{{ $minutes }} min{{ $attempt->time_limit_seconds ? ' / '.intdiv($attempt->time_limit_seconds, 60) : '' }}</div></div>
  </div>
</div>
@endif

<main id="exam-container">
@foreach ($pages as $idx => $page)
  <section class="exam-page" id="page-{{ $idx + 1 }}" data-printed-page="{{ $page['printed_page'] }}">
    <div class="page-inner">
      @if ($page['heading'])<div class="section-heading">{{ $page['heading'] }}</div>@endif
      <div class="exam-box">
        @foreach ($page['items'] as $qi => $item)
          @php
            $version = $item->version;
            $q = $version->question;
            $objective = $q->objectives->first();
            $shown = $review || $item->checked_at !== null;
          @endphp
          <!-- Question {{ $q->number }} | SEA Strand: {{ $objective?->strand }} | MOE Objective #{{ $q->objectives->pluck('id')->implode(', #') }} -->
          <div class="q-block{{ $qi > 0 ? ' q-div' : '' }}" id="q{{ $item->position }}" data-pos="{{ $item->position }}" data-type="{{ $q->answer_type }}" data-testid="question">
            @if (! $isExam || $review)
              <div class="q-meta-bar no-compare">
                <span class="q-syl-pill syl-{{ $objective?->strand }}" title="{{ $objective?->text }}">{{ $objective?->strand }} &bull; Obj #{{ $objective?->id }}</span>
                <div class="q-drill-bar"><span class="qd-lbl {{ $version->version > 0 ? 'is-drill' : '' }}">{{ $version->isOriginal() ? ($q->paper->year.' Orig') : ($q->paper->year.' Q'.$q->number.' · Drill '.$version->version.'/'.$drillCount) }}</span></div>
              </div>
            @endif
            <div class="q-row">
              <span class="q-num">{{ $isExam ? $q->number : $item->position }}.</span>
              <div class="q-body">
                <div class="q-prompt-slot">{!! $version->prompt_html !!}</div>
                <div class="q-diagram q-diagram-slot">{!! $shown ? $version->diagram_html : $version->examDiagramHtml() !!}</div>
                @include('sea-papers.partials.answer', ['q' => $q, 'item' => $item, 'shown' => $shown])
                @if ($isDrill && ! $shown)
                  <div class="sea-actions"><button type="button" class="sea-btn" data-check="{{ $item->position }}">Check answer</button></div>
                @endif
                <div class="solution-drawer">{!! $shown ? $version->solution_html : '' !!}</div>
                <div class="sea-actions sea-guide-actions" @if (! $shown) hidden @endif>
                  <button type="button" class="sea-btn sea-btn-ghost" data-guide="{{ $item->position }}">Show me how</button>
                </div>
                <div class="sea-guide" data-guide-panel="{{ $item->position }}" hidden></div>
              </div>
            </div>
          </div>
        @endforeach
      </div>
      @if ($page['is_last'])
        <div class="end-of-test">END OF TEST<br><span style="font-size:13.5px;">IF YOU FINISH BEFORE TIME IS CALLED, YOU MAY CHECK YOUR WORK BEFORE HANDING IN YOUR PAPER</span></div>
      @endif
      <div class="page-footer">
        <div class="footer-double-rule"></div>
        <div class="footer-meta">
          <span>{{ $code }}</span>
          <span>Page {{ $page['printed_page'] }}</span>
        </div>
        @unless ($page['is_last'])<div class="go-next">GO ON TO THE NEXT PAGE</div>@endunless
      </div>
    </div>
  </section>
@endforeach
@if (! $review && ! $isDrill)
  <div class="sea-hand-in-foot"><button type="submit" form="hand-in-form" class="sea-btn">Hand in paper</button></div>
@endif
</main>

<script>window.__SEA_ATTEMPT__ = @json($bootstrap);</script>
<script src="{{ asset('js/sea-exam.js') }}?v={{ filemtime(public_path('js/sea-exam.js')) }}"></script>
</body>
</html>

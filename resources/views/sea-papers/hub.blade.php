{{-- PB-05/13/14 — the child's Past papers hub: sit a real paper, or drill a topic or an MOE objective. --}}
<x-layouts.diagnostic title="Past papers — SmoothSeas">
<style>
    .pp { max-width: 980px; margin: 0 auto; padding: 14px 14px 64px; }
    .pp-top { display: flex; align-items: center; gap: 12px; margin: 4px 0 18px; }
    .pp-top img { width: 64px; height: 64px; flex: none; }
    .pp-top h1 { font-family: 'Fredoka One', 'Nunito', sans-serif; font-size: clamp(24px, 6vw, 34px); color: #fff; line-height: 1.1; }
    .pp-top p { color: var(--muted); font-weight: 700; }
    .pp-back { display: inline-flex; align-items: center; min-height: 44px; color: #7fd3dd; font-weight: 800; text-decoration: none; }
    .pp-h2 { display: flex; align-items: center; gap: 8px; font-size: 1.15rem; font-weight: 900; color: #fff; margin: 22px 0 10px; }
    .pp-h2 span { font-size: 1.4rem; }
    .pp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
    .pp-card { background: #fbf7ec; color: #0f1e2c; border-radius: 18px; padding: 14px; box-shadow: 0 10px 26px -18px rgba(0,0,0,.6); display: flex; flex-direction: column; gap: 8px; position: relative; }
    .pp-year { font-family: 'Fredoka One', 'Nunito', sans-serif; font-size: 2rem; line-height: 1; color: #0b5d7a; }
    .pp-meta { font-size: .8rem; font-weight: 800; color: #56697a; }
    .pp-ring { position: absolute; top: 12px; right: 12px; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center;
        background: conic-gradient(#f4b740 calc(var(--p) * 1%), #e5dcc5 0); }
    .pp-ring b { width: 36px; height: 36px; border-radius: 50%; background: #fbf7ec; display: grid; place-items: center; font-size: .78rem; font-weight: 900; color: #0f1e2c; }
    .pp-btn { width: 100%; min-height: 44px; border-radius: 12px; border: 0; font: 900 .95rem 'Nunito', sans-serif; cursor: pointer; }
    .pp-btn.main { background: #0b5d7a; color: #fff; }
    .pp-btn.alt { background: #e3f3f5; color: #086773; }
    .pp-btn.resume { background: #f4b740; color: #2d2100; }
    .pp-drill { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 14px; display: grid; gap: 10px; }
    .pp-drill label { font-weight: 800; color: var(--muted); font-size: .9rem; }
    .pp-drill select { width: 100%; min-height: 48px; border-radius: 12px; border: 1px solid #93b2cc; padding: 8px 10px; font: 700 1rem 'Nunito', sans-serif; color: #0f1e2c; background: #fff; }
    .pp-drill .pp-btn { background: #f4b740; color: #2d2100; }
    .pp-two { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; }
    .pp-recent { display: grid; gap: 8px; }
    .pp-row { display: flex; align-items: center; gap: 12px; background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 10px 12px; color: var(--text); text-decoration: none; min-height: 56px; }
    .pp-row b { font-size: 1.1rem; color: #f4b740; margin-left: auto; white-space: nowrap; }
    .pp-row small { display: block; color: var(--muted); font-weight: 700; }
    .pp-review { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
    .pp-tile { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 14px; display: grid; gap: 8px; align-content: start; }
    .pp-stats { display: flex; gap: 10px; }
    .pp-stat { flex: 1; background: rgba(255,255,255,.06); border-radius: 14px; padding: 10px; text-align: center; }
    .pp-stat b { display: block; font-family: 'Fredoka One', 'Nunito', sans-serif; font-size: 1.8rem; line-height: 1.1; color: #f4b740; }
    .pp-stat small { color: var(--muted); font-weight: 800; font-size: .78rem; }
    .pp-unlock { display: flex; align-items: center; gap: 10px; background: rgba(127,211,221,.12); border-radius: 14px; padding: 10px 12px; font-weight: 800; color: var(--text); }
    .pp-unlock span { font-size: 1.4rem; }
    .pp-tide-head { display: flex; align-items: center; gap: 8px; font-weight: 900; color: #fff; font-size: 1.05rem; }
    .pp-tide-head span { font-size: 1.5rem; }
    .pp-muted { color: var(--muted); font-weight: 700; font-size: .9rem; }
    .pp-drill option:disabled { color: #8a98a6; }
    .pp-status { background: #e6f6ee; color: #067647; border-radius: 12px; padding: 10px 12px; font-weight: 800; margin-bottom: 10px; }
</style>
<div class="pp">
    <a class="pp-back" href="{{ route('student.voyage') }}">← Back to my voyage</a>
    <div class="pp-top">
        <img src="{{ asset('images/voyage/companion/smooth-chart.webp') }}" alt="Smooth the turtle">
        <div>
            <h1>Real SEA papers</h1>
            <p>{{ $papers->count() }} papers · {{ $versionCount }} versions of every question</p>
        </div>
    </div>

    @if (session('status'))<div class="pp-status">{{ session('status') }}</div>@endif

    {{-- RQ-16/17: her review at a glance and this week's timed mixed tide. --}}
    <h2 class="pp-h2"><span>🌊</span> My review</h2>
    <div class="pp-review">
        <div class="pp-tile" data-testid="review-summary">
            <div class="pp-stats">
                <div class="pp-stat"><b data-testid="review-due">{{ $review['due'] }}</b><small>skills due</small></div>
                <div class="pp-stat"><b data-testid="review-ready">{{ $review['ready'] }}</b><small>questions ready</small></div>
            </div>
            @if ($review['unlock'])
                <div class="pp-unlock" data-testid="review-unlock"><span>🔓</span><div>Finish <b>{{ $review['unlock']['module']->childTitle() }}</b> and {{ $review['unlock']['count'] }} more real questions unlock</div></div>
            @elseif ($review['ready'] === 0)
                <div class="pp-unlock"><span>🔓</span><div>Conquer a Math level and its real SEA questions unlock here</div></div>
            @endif
            @if ($review['scheduled'] > 0 && $review['due'] === 0 && $review['next_due_at'])
                <p class="pp-muted">All fresh. Next skill comes due {{ $review['next_due_at']->isToday() ? 'later today' : $review['next_due_at']->diffForHumans(['parts' => 1]) }}.</p>
            @endif
        </div>
        <div class="pp-tile" data-testid="tide">
            <div class="pp-tide-head"><span>⏱️</span> Weekly mixed tide</div>
            @if ($tide && $tide->isSubmitted())
                <p class="pp-muted" data-testid="tide-done">Done this week: <b style="color:#f4b740">{{ $tide->score }}/{{ $tide->auto_marks }}</b>. The next tide opens Monday.</p>
                <a class="pp-btn alt" style="display:grid;place-items:center;text-decoration:none;" href="{{ route('student.past-papers.attempt', $tide) }}">See my tide</a>
            @elseif ($tide)
                <p class="pp-muted">Your tide is waiting — the clock is running.</p>
                <a class="pp-btn resume" style="display:grid;place-items:center;text-decoration:none;" href="{{ route('student.past-papers.attempt', $tide) }}">Carry on ▶</a>
            @elseif ($review['ready'] > 0)
                <p class="pp-muted">10 real questions from levels you know, all mixed up. 90 seconds a mark.</p>
                <form method="POST" action="{{ route('student.past-papers.tide') }}">@csrf<button class="pp-btn main" data-testid="tide-start">Start this week's tide</button></form>
            @else
                <p class="pp-muted">Opens once real questions are ready for you.</p>
            @endif
        </div>
    </div>

    <h2 class="pp-h2"><span>⏱️</span> Exam simulator</h2>
    <div class="pp-grid" data-testid="paper-list">
        @foreach ($papers as $row)
            @php $paper = $row['paper']; $pct = $row['best']?->percent(); @endphp
            <div class="pp-card" data-testid="paper-{{ $paper->year }}">
                <div class="pp-year">{{ $paper->year }}</div>
                <div class="pp-meta">{{ $paper->duration_minutes }} min · {{ $paper->total_marks }} marks</div>
                @if ($pct !== null)
                    <div class="pp-ring" style="--p: {{ $pct }}" title="Best score"><b data-testid="best-{{ $paper->year }}">{{ $pct }}%</b></div>
                    <div class="pp-meta">Best {{ $pct }}% · {{ $row['last_sat']->format('j M') }}</div>
                @endif
                @if ($row['open'])
                    <a class="pp-btn resume" style="display:grid;place-items:center;text-decoration:none;" href="{{ route('student.past-papers.attempt', $row['open']) }}">Carry on ▶</a>
                @else
                    <form method="POST" action="{{ route('student.past-papers.start', $paper) }}">@csrf<input type="hidden" name="strategy" value="original"><button class="pp-btn main">Sit the real paper</button></form>
                    <form method="POST" action="{{ route('student.past-papers.start', $paper) }}">@csrf<input type="hidden" name="strategy" value="fresh"><button class="pp-btn alt">Fresh version</button></form>
                @endif
            </div>
        @endforeach
    </div>

    <h2 class="pp-h2"><span>🎯</span> Drill real questions</h2>
    <div class="pp-two">
        <form class="pp-drill" method="POST" action="{{ route('student.past-papers.drill') }}">
            @csrf
            <label for="pp-module">By topic</label>
            <select id="pp-module" name="module_id" required>
                {{-- RQ-03: a topic with no ready questions says which level is needed first. --}}
                @foreach ($modules as $module)
                    @php $st = $moduleStatus[$module->id] ?? ['ready' => 0, 'total' => 0, 'needs' => null]; @endphp
                    <option value="{{ $module->id }}" @disabled($st['ready'] === 0)>{{ $module->topic }} — {{ match (true) { $st['ready'] > 0 => $st['ready'].' ready', $st['needs']?->id === $module->id => 'conquer this level first', $st['needs'] !== null => 'needs '.$st['needs']->topic.' first', default => 'no questions yet' } }}</option>
                @endforeach
            </select>
            <button class="pp-btn">Drill 5 questions</button>
        </form>
        <form class="pp-drill" method="POST" action="{{ route('student.past-papers.drill') }}">
            @csrf
            <label for="pp-objective">By SEA objective</label>
            <select id="pp-objective" name="objective_id" required>
                @foreach ($objectives as $strand => $list)
                    <optgroup label="{{ $strand }}">
                        @foreach ($list as $objective)
                            @php $st = $objectiveStatus[$objective->id] ?? ['ready' => 0, 'needs' => null]; @endphp
                            <option value="{{ $objective->id }}" @disabled($st['ready'] === 0)>#{{ $objective->id }} {{ \Illuminate\Support\Str::limit($objective->text, 60) }}{{ $st['ready'] === 0 && $st['needs'] ? ' — needs '.$st['needs']->topic.' first' : '' }}</option>
                        @endforeach
                    </optgroup>
                @endforeach
            </select>
            <button class="pp-btn">Drill 5 questions</button>
        </form>
    </div>

    @if ($recent->isNotEmpty())
        <h2 class="pp-h2"><span>📈</span> My last results</h2>
        <div class="pp-recent">
            @foreach ($recent as $attempt)
                <a class="pp-row" href="{{ route('student.past-papers.attempt', $attempt) }}">
                    <span>
                        {{ match ($attempt->mode) { 'exam' => $attempt->paper?->year.' paper', 'check' => 'Exam check', 'mission' => 'Mission', 'tide' => 'Weekly tide', default => 'Drill' } }}
                        <small>{{ $attempt->module?->topic ?? ($attempt->objective ? 'Objective #'.$attempt->objective->id : $attempt->submitted_at->format('j M')) }}</small>
                    </span>
                    <b>{{ $attempt->score }}/{{ $attempt->auto_marks }}</b>
                </a>
            @endforeach
        </div>
    @endif
</div>
</x-layouts.diagnostic>

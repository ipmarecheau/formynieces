<div>
    <style>
        /* PH-03 Progress — same numbers as Home, more detail. */
        .p-sum { display:flex; flex-wrap:wrap; align-items:flex-end; gap:6px 18px; }
        .p-big { font-family:'Fredoka','Nunito',sans-serif; font-weight:600; font-size:clamp(34px,8vw,46px); line-height:1; color:var(--ink); }
        .p-bar { height:12px; border-radius:999px; background:var(--paper); overflow:hidden; margin:12px 0 8px; }
        .p-bar i { display:block; height:100%; background:var(--teal); border-radius:999px; }
        .p-subjects { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
        @media (max-width:760px) { .p-subjects { grid-template-columns:minmax(0,1fr); } }
        .p-subj-h { display:flex; justify-content:space-between; align-items:baseline; gap:10px; }
        .p-subj-h b { font-size:15px; font-weight:800; color:var(--ink-soft); white-space:nowrap; }
        .p-bucket { margin-top:14px; }
        .p-bucket-h { display:flex; align-items:center; gap:8px; font-size:15px; font-weight:800; color:var(--ink); margin:0 0 4px; }
        .p-dot { width:10px; height:10px; border-radius:50%; flex:none; }
        .p-dot.working { background:#c27a12; } .p-dot.checking { background:#5aa9b3; } .p-dot.mastered { background:var(--good); } .p-dot.not_started { background:#93a3b3; }
        .p-count { color:var(--ink-faint); font-weight:700; }
        .p-list { list-style:none; }
        .p-list li { font-size:15px; color:var(--ink-soft); padding:7px 0; border-top:1px solid var(--line); }
        .p-more > summary { display:flex; align-items:center; min-height:44px; cursor:pointer; font-size:15px; font-weight:800; color:var(--teal-deep); list-style:none; }
        .p-more > summary::-webkit-details-marker { display:none; }
        .p-more > summary::after { content:'Show'; margin-left:auto; font-size:14px; }
        .p-more[open] > summary::after { content:'Hide'; }
        .p-step { display:flex; gap:10px; align-items:baseline; font-size:16px; padding:8px 0; border-top:1px solid var(--line); }
        .p-range { font-family:'Fredoka',sans-serif; font-weight:600; font-size:32px; color:var(--ink); }
        .p-cal-m { border:1px solid var(--line); border-radius:12px; margin-top:8px; }
        .p-cal-m > summary { display:flex; justify-content:space-between; gap:10px; min-height:48px; align-items:center; padding:0 14px; cursor:pointer; font-weight:800; list-style:none; }
        .p-cal-m > summary::-webkit-details-marker { display:none; }
        .p-cal-w { padding:8px 14px; border-top:1px solid var(--line); }
        .p-cal-w.now { background:var(--teal-tint); }
        .p-cal-w p { font-size:14px; font-weight:800; color:var(--ink-faint); margin-bottom:4px; }
        .p-tags { display:flex; flex-wrap:wrap; gap:6px; }
        .p-tag { display:inline-flex; align-items:center; gap:6px; font-size:14px; color:var(--ink-soft); background:var(--paper-2); border:1px solid var(--line); border-radius:8px; padding:4px 8px; }
    </style>

    @unless ($hasChild)
        <h1 class="g-page-h">Progress</h1>
        <div class="g-card" style="text-align:center; padding:36px 22px;">
            <h2>Add your first child</h2>
            <p class="g-p" style="margin:6px 0 16px;">Their progress shows here once they start.</p>
            <a href="{{ route('child.setup') }}" class="g-btn"><x-guardian.icon name="plus" /> Add child</a>
        </div>
    @else
        @php
            $name = $report['first_name'];
            $mastery = $report['mastery'];
            $active = in_array($report['stage'], ['on_track', 'slightly_behind', 'behind'], true);
        @endphp

        <h1 class="g-page-h">{{ $name }}'s progress</h1>
        <p class="g-page-sub">{{ $report['headline'] }}.</p>

        <section class="g-card" aria-labelledby="sum-h">
            <h2 id="sum-h" class="g-label" style="font-family:'Nunito',sans-serif;">Topics mastered</h2>
            <div class="p-sum">
                <span class="p-big">{{ $mastery['mastered'] }} of {{ $mastery['total'] }}</span>
                <span class="g-muted">{{ $mastery['working'] }} working on · {{ $mastery['checking'] }} being checked</span>
            </div>
            <div class="p-bar"><i style="width:{{ $mastery['total'] > 0 ? round($mastery['mastered'] / $mastery['total'] * 100) : 0 }}%"></i></div>
            <p class="g-muted">"Being checked" means the placement check suggested {{ $name }} already knows a topic; a few practice questions confirm it before it counts as mastered.</p>
        </section>

        @if ($active && $report['pace']['topics_behind'] > 0)
            <section class="g-card" aria-labelledby="plan-h">
                <h2 id="plan-h">Catch-up plan</h2>
                <p class="g-p">{{ $report['pace']['topics_behind'] }} {{ $report['pace']['topics_behind'] === 1 ? 'topic is' : 'topics are' }} due by now and not yet mastered. Steady weekly steps close the gap:</p>
                @foreach ($report['pace']['plan'] as $step)
                    <div class="p-step"><x-guardian.icon name="target" :size="18" /><span><strong>{{ $step['subject'] }}:</strong> about {{ $step['per_week'] }} {{ $step['per_week'] === 1 ? 'topic' : 'topics' }} a week</span></div>
                @endforeach
                <p class="g-muted" style="margin-top:8px;">Start with {{ $report['pace']['plan'][0]['subject'] ?? 'Maths' }} — it is half of the SEA mark. {{ $name }}'s weekly topics already put catch-up work first.</p>
            </section>
        @endif

        <div class="p-subjects">
            @foreach ($mastery['subjects'] as $subject)
                <section class="g-card" aria-label="{{ $subject['label'] }}">
                    <div class="p-subj-h"><h2>{{ $subject['label'] }}</h2><b>{{ $subject['mastered'] }} of {{ $subject['total'] }} mastered</b></div>
                    <div class="p-bar"><i style="width:{{ $subject['percent'] }}%"></i></div>
                    @foreach (\App\Services\Guardian\ChildProgressReport::BUCKET_LABELS as $key => $label)
                        @php $items = $subject['buckets'][$key]; @endphp
                        @if (in_array($key, ['working', 'checking'], true))
                            <div class="p-bucket">
                                <p class="p-bucket-h"><span class="p-dot {{ $key }}"></span>{{ $label }} <span class="p-count">{{ count($items) }}</span></p>
                                @if ($items)
                                    {{-- Audit r2 N8: the first three name what's next; the rest fold away. --}}
                                    <ul class="p-list">@foreach (array_slice($items, 0, 3) as $item)<li>{{ $item['topic'] }}</li>@endforeach</ul>
                                    @if (count($items) > 3)
                                        <details class="p-more">
                                            <summary>{{ count($items) - 3 }} more</summary>
                                            <ul class="p-list">@foreach (array_slice($items, 3) as $item)<li>{{ $item['topic'] }}</li>@endforeach</ul>
                                        </details>
                                    @endif
                                @else
                                    <p class="g-muted">None right now.</p>
                                @endif
                            </div>
                        @elseif (count($items) > 0)
                            <details class="p-more p-bucket">
                                <summary><span class="p-dot {{ $key }}" style="margin-right:8px;"></span>{{ $label }} <span class="p-count" style="margin-left:6px;">{{ count($items) }}</span></summary>
                                <ul class="p-list">@foreach ($items as $item)<li>{{ $item['topic'] }}</li>@endforeach</ul>
                            </details>
                        @endif
                    @endforeach
                </section>
            @endforeach
        </div>

        <section class="g-card" aria-labelledby="w-h">
            <h2 id="w-h">Writing</h2>
            @if ($report['writing'])
                <p class="g-p">{{ $report['writing']['count'] }} marked {{ $report['writing']['count'] === 1 ? 'essay' : 'essays' }} · averaging {{ $report['writing']['average'] }} out of 10{{ $report['writing']['count'] > 1 ? ' over the latest '.min(4, $report['writing']['count']) : '' }} · latest {{ $report['writing']['latest_at']->format('j M') }}</p>
            @else
                <p class="g-p">No marked essays yet. Writing is marked separately from the topic questions — the first essay starts the record.</p>
            @endif
        </section>

        <section class="g-card" aria-labelledby="e-h">
            <h2 id="e-h">Exam projection</h2>
            @if ($report['exam']['label'])
                <p class="g-muted" style="margin-bottom:10px;">SEA {{ $report['exam']['passed'] ? 'date on file (passed)' : 'exam' }}: {{ $report['exam']['label'] }}{{ $report['exam']['passed'] ? '' : ' · in '.$report['exam']['days'].' days' }}</p>
            @endif
            @if ($estimate && $estimate['ready'])
                <p class="p-range">{{ $estimate['range'][0] }}–{{ $estimate['range'][1] }}%</p>
                <p class="g-p"><strong>{{ $estimate['placement']['tier'] }}.</strong> {{ $estimate['placement']['note'] }}</p>
                <p class="g-muted" style="margin-top:8px;">From {{ $name }}'s own answers: Maths {{ collect($estimate['subjects'])->firstWhere('subject', 'Math')['accuracy'] }}% right, English {{ collect($estimate['subjects'])->firstWhere('subject', 'ELA')['accuracy'] }}% right{{ collect($estimate['subjects'])->firstWhere('subject', 'Writing') ? ', writing '.collect($estimate['subjects'])->firstWhere('subject', 'Writing')['accuracy'].'%' : '' }}. A {{ $estimate['confidence'] }}-confidence range from public SEA cut-off bands — a guide, not a promise.</p>
                @foreach ($estimate['missing'] as $gap)<p class="g-muted">Still to come: {{ $gap }}.</p>@endforeach
            @else
                <p class="g-p">Not enough answers yet to project fairly. We show a range once both Maths and English have enough of {{ $name }}'s own answers.</p>
                @if ($estimate && $estimate['missing'])
                    <ul class="p-list" style="margin-top:8px;">@foreach ($estimate['missing'] as $gap)<li>{{ $gap }}</li>@endforeach</ul>
                @endif
            @endif
        </section>

        @if ($calendar)
            <section class="g-card" aria-labelledby="c-h">
                <details class="p-more">
                    <summary><h2 id="c-h" style="font-size:19px; flex:1;">The whole year, month by month</h2></summary>
                    @foreach ($calendar as $month)
                        <details class="p-cal-m" @if ($month['is_current']) open @endif>
                            <summary><span>{{ $month['label'] }}{{ $month['is_current'] ? ' · this month' : '' }}</span><span class="p-count">{{ $month['mastered'] }}/{{ $month['total'] }} mastered</span></summary>
                            @foreach ($month['weeks'] as $week)
                                <div class="p-cal-w {{ $week['is_current'] ? 'now' : '' }}">
                                    <p>Week {{ $week['week_no'] }} · {{ $week['date'] }}{{ $week['is_current'] ? ' · this week' : '' }}</p>
                                    <div class="p-tags">@foreach ($week['topics'] as $t)<span class="p-tag"><span class="p-dot {{ $t['bucket'] }}"></span>{{ $t['topic'] }}</span>@endforeach</div>
                                </div>
                            @endforeach
                        </details>
                    @endforeach
                </details>
            </section>
        @endif
    @endunless
</div>

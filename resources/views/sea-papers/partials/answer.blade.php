{{--
    PB-06 — the answer lines under a question: a Blade port of renderAnswerSkeleton() in the repo's
    framework/build_html.mjs, so the inputs sit on the printed answer lines exactly as in the booklet.
    In review (or a checked drill question) the inputs are filled, read-only and coloured, with the badge.
    Vars: $q (PastPaperQuestion), $item (PastPaperAttemptItem), $shown (bool: marked and visible).
--}}
@php
    $meta = $q->answer_meta ?? [];
    $marksHtml = ($q->section > 1 || $q->marks > 1) ? '<span class="marks">('.$q->marks.' mark'.($q->marks === 1 ? '' : 's').')</span>' : '';
    $response = $item->response;
    $state = ! $shown ? '' : ($item->is_correct === true ? 'input-correct' : ($item->is_correct === false && $item->response !== null ? 'input-wrong' : ''));
    $badgeClass = ! $shown ? 'grade-badge' : ($item->is_correct === null ? 'grade-badge info' : ($item->is_correct ? 'grade-badge ok' : 'grade-badge err'));
    $badgeText = ! $shown ? '' : ($item->is_correct === null ? 'Self-check ('.$q->marks.'m) — see solution' : ($item->is_correct ? '✓ +'.$q->marks : '✗ 0/'.$q->marks));
    $value = fn ($v) => is_scalar($v) ? (string) $v : '';
    $ro = $shown ? 'readonly' : '';
@endphp

@if ($q->answer_type === 'symmetry_grid')
    <div class="ans-area">
        <div class="ans-row">
            <div class="ans-left no-compare">
                @unless ($shown)
                    <button type="button" class="tb-pill sym-undo" style="background:#f8fafc;color:#1e293b;border-color:#cbd5e1;">Undo Point</button>
                    <button type="button" class="tb-pill sym-clear" style="background:#f8fafc;color:#1e293b;border-color:#cbd5e1;">Clear</button>
                @endunless
                <span class="{{ $badgeClass }}">{{ $badgeText }}</span>
            </div>
            {!! $marksHtml !!}
        </div>
    </div>
@elseif ($q->answer_type === 'open_rubric')
    @php $lines = is_array($response) ? $response : [$value($response), '', '']; @endphp
    <div class="ans-area">
        <div class="ans-row"><div class="ans-left"><span>Answer</span><input type="text" class="ans-input {{ $state }}" style="flex:1;" autocomplete="off" aria-label="Q{{ $q->number }} answer line 1" value="{{ $lines[0] ?? '' }}" {{ $ro }}/></div></div>
        <input type="text" class="ans-input full-line {{ $state }}" autocomplete="off" aria-label="Q{{ $q->number }} answer line 2" value="{{ $lines[1] ?? '' }}" {{ $ro }}/>
        <div class="ans-row"><div class="ans-left"><input type="text" class="ans-input {{ $state }}" style="flex:1;" autocomplete="off" aria-label="Q{{ $q->number }} answer line 3" value="{{ $lines[2] ?? '' }}" {{ $ro }}/><span class="{{ $badgeClass }}">{{ $badgeText }}</span></div>{!! $marksHtml !!}</div>
    </div>
@elseif ($q->answer_type === 'unordered_pair')
    @php $pair = is_array($response) ? $response : ['', '']; @endphp
    <div class="ans-area"><div class="ans-row">
        <div class="ans-left">
            <span>Answer</span>
            <input type="text" class="ans-input w-sm {{ $state }}" autocomplete="off" aria-label="Q{{ $q->number }} first" value="{{ $value($pair[0] ?? '') }}" {{ $ro }}/>
            <span>and</span>
            <input type="text" class="ans-input w-sm {{ $state }}" autocomplete="off" aria-label="Q{{ $q->number }} second" value="{{ $value($pair[1] ?? '') }}" {{ $ro }}/>
            <span class="{{ $badgeClass }}">{{ $badgeText }}</span>
        </div>
        {!! $marksHtml !!}
    </div></div>
@elseif ($q->answer_type === 'multi_field')
    @php $fields = $meta['fields'] ?? []; $given = is_array($response) ? $response : []; @endphp
    <div class="ans-area">
        @foreach ($fields as $i => $f)
            <div class="ans-row">
                <div class="ans-left">
                    <span>{!! $f['label'] !!}</span>
                    @if (! empty($f['prefix']))<span>{!! $f['prefix'] !!}</span>@endif
                    <input type="text" class="ans-input w-med {{ $state }}" data-fkey="{{ $f['key'] }}" autocomplete="off" aria-label="Q{{ $q->number }} {{ strip_tags($f['label']) }}" value="{{ $value($given[$f['key']] ?? '') }}" {{ $ro }}/>
                    @if (! empty($f['unit']))<span>{!! $f['unit'] !!}</span>@endif
                    @if ($loop->last)<span class="{{ $badgeClass }}">{{ $badgeText }}</span>@endif
                </div>
                @if ($loop->last){!! $marksHtml !!}@endif
            </div>
        @endforeach
    </div>
@else
    <div class="ans-area"><div class="ans-row">
        <div class="ans-left">
            <span>Answer</span>
            @if (! empty($meta['prefix']))<span>{!! $meta['prefix'] !!}</span>@endif
            <input type="text" class="ans-input w-long {{ $state }}" autocomplete="off" aria-label="Q{{ $q->number }} answer" value="{{ $value($response) }}" {{ $ro }}/>
            @if (! empty($meta['unit']))<span>{!! $meta['unit'] !!}</span>@endif
            <span class="{{ $badgeClass }}">{{ $badgeText }}</span>
        </div>
        {!! $marksHtml !!}
    </div></div>
@endif

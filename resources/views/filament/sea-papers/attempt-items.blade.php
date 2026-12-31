{{-- PB-25 — one attempt question by question: what she wrote, the mark, and the seconds spent. --}}
<div class="ss-sea-items" style="display:grid;gap:8px;">
    @foreach ($items as $item)
        @php
            $q = $item->version->question;
            $response = $item->response;
            $wrote = is_array($response) ? collect($response)->map(fn ($v) => is_array($v) ? json_encode($v) : $v)->filter()->implode(' · ') : (string) $response;
        @endphp
        <div data-testid="attempt-item" style="display:flex;gap:12px;align-items:center;border:1px solid rgba(15,30,44,.12);border-radius:14px;padding:10px 12px;">
            <span style="font-weight:900;min-width:44px;">Q{{ $attempt->mode === 'exam' ? $q->number : $item->position }}</span>
            <span style="flex:1;min-width:0;">
                <span style="display:block;font-weight:700;">{{ $wrote !== '' ? $wrote : '— blank —' }}</span>
                <span style="display:block;font-size:.85rem;opacity:.7;">Answer: {{ $marker->display($q->answer_type, $item->version->answer, $item->version->sample_text, $q->answer_meta ?? []) }} · {{ $q->objectives->first()?->strand }} #{{ $q->objectives->first()?->id }}</span>
            </span>
            <span style="font-weight:900;color:{{ $item->is_correct === null ? '#b45309' : ($item->is_correct ? '#15803d' : '#b91c1c') }};">
                {{ $item->is_correct === null ? 'Self-check' : ($item->marks_awarded.'/'.$item->max_marks) }}
            </span>
            <span style="font-variant-numeric:tabular-nums;min-width:52px;text-align:right;">{{ $item->seconds_spent }}s</span>
        </div>
    @endforeach
</div>

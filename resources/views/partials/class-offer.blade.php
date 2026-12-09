{{-- CL-20 — the live class a child will join: its plan, days, times and price, and the Zoom
     check. $classGroup = 'foundation' | 'accelerated', or null to show both. --}}
@php
    $offerGroups = $classGroup ? [$classGroup => config("classes.groups.{$classGroup}")] : config('classes.groups');
    $offerTime = fn (string $time): string => \Illuminate\Support\Carbon::createFromFormat('H:i', $time)->format('g:i a');
@endphp
<div class="cls-offer" style="margin-top:18px;padding:16px;border-radius:16px;border:1px solid var(--line,#e6e1d7);background:var(--teal-soft,#e3f3f5);text-align:left;">
    <p style="font-weight:800;margin:0 0 8px;">{{ $classGroup ? 'Your child\'s live class' : 'Your child joins a live class' }}</p>
    @foreach ($offerGroups as $key => $offer)
        <div style="margin-bottom:10px;">
            <strong>{{ $offer['name'] }}</strong> <span style="color:var(--muted,#56697a);">· {{ $offer['for'] }}</span><br>
            {{ implode(', ', config('classes.days')) }}, {{ $offerTime($offer['start']) }}–{{ $offerTime($offer['end']) }} {{ config('classes.timezone_label') }} ·
            <strong>${{ $offer['price'] }} {{ config('classes.currency') }}</strong> a month<br>
            <span style="color:var(--muted,#56697a);">{{ $offer['accelerated'] ? 'The accelerated plan to SEA 2027: three new topics a week.' : 'The steady plan: two new topics a week, restarting each September at a harder level.' }}</span>
        </div>
    @endforeach
    <p style="margin:6px 0 0;font-size:.92rem;">🎥 Classes run on <strong>Zoom</strong>. Please install the Zoom app — best on a laptop or TV, with SmoothSeas on a phone for the class quizzes.</p>
</div>

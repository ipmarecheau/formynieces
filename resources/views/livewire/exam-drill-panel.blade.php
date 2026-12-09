{{-- ED-02 — the fortnightly exam drill, sat in class time. Phone-first. --}}
<div class="hw" wire:poll.30s>
    <style>
        .hw { max-width: 640px; margin: 0 auto; padding: 16px 14px 60px; font-family: 'Nunito', system-ui, sans-serif; color: #0b1b24; }
        .hw h1 { font-size: 1.5rem; font-weight: 900; margin: 4px 0 14px; color: #fff; }
        .hw-back { display: inline-flex; align-items: center; min-height: 44px; color: #7fd3dd; font-weight: 800; text-decoration: none; }
        .hw-card { background: #fff; border-radius: 18px; padding: 16px; margin-bottom: 12px; box-shadow: 0 8px 24px -16px rgba(7,29,39,.45); }
        .hw-muted { color: #56697a; font-size: .92rem; }
        .ed-opt { display: block; width: 100%; min-height: 52px; margin-top: 10px; text-align: left; padding: 12px 14px; border-radius: 14px; border: 2px solid #e6e1d7; background: #fbfaf7; font: inherit; font-weight: 700; cursor: pointer; }
        .ed-score { font-size: 2.2rem; font-weight: 900; color: #086773; margin: 4px 0; }
        .ed-done { width: 100%; min-height: 48px; margin-top: 14px; border: 0; border-radius: 14px; background: #eef2f5; font-weight: 800; cursor: pointer; }
    </style>

    <a class="hw-back" href="{{ route('student.voyage') }}">← Back to the Voyage</a>
    <h1>Exam drill</h1>

    @if ($attempt->finished_at)
        <div class="hw-card">
            <p class="hw-muted">Your score</p>
            <p class="ed-score">{{ $attempt->score }} / {{ $attempt->total }}</p>
            <p>{{ $kindWord }}</p>
        </div>
    @elseif ($question)
        <div class="hw-card">
            <p class="hw-muted">Question {{ $number }} of {{ $count }} · about {{ intdiv($secondsLeft, 60) }} min left</p>
            <p style="font-weight:800;font-size:1.1rem;">{!! nl2br(e($question->prompt)) !!}</p>
            @foreach ((array) $question->options as $i => $option)
                <button type="button" class="ed-opt" wire:click="choose({{ $question->id }}, {{ $i }})">{{ $option }}</button>
            @endforeach
            <button type="button" class="ed-done" wire:click="finishNow" wire:confirm="Hand in your drill now?">I'm finished — hand it in</button>
        </div>
    @endif
</div>

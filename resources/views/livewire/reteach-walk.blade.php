<div>
@include('partials.guided-heartbeat')
<x-loop-rail stage="practice" :reteach="true" />
<style>
    .rw-wrap { min-height: 100vh; display: flex; flex-direction: column; padding: clamp(8px, 3vw, 28px) clamp(14px, 4vw, 20px) 48px; max-width: 720px; margin: 0 auto; }
    .rw-tag { font-size: 14px; font-weight: 800; color: #fcd34d; margin-bottom: 6px; }
    .rw-topic { font-family: 'Fredoka One', cursive; font-size: 24px; color: #e6f2fb; margin-bottom: 6px; }
    .rw-lead { font-size: 16px; color: rgba(214,232,246,0.92); margin-bottom: 20px; }
    .rw-card { background: #0c2440; border: 1.5px solid rgba(246,183,30,0.35); border-radius: 24px; padding: clamp(18px, 5vw, 28px); }
    .rw-progress { display: flex; align-items: center; gap: 8px; font-size: 15px; color: rgba(214,232,246,0.9); margin-bottom: 16px; }
    .rw-pip { width: 14px; height: 14px; border-radius: 50%; background: rgba(255,255,255,0.18); }
    .rw-pip.done { background: #fcd34d; }
    .rw-label { font-size: 14px; font-weight: 800; color: #67e8f9; margin: 0 0 6px; }
    .rw-q { font-size: 21px; font-weight: 700; color: #eaf3ff; margin: 0 0 16px; line-height: 1.4; }
    .rw-input { width: 100%; background: rgba(255,255,255,0.06); border: 2px solid rgba(103,232,249,0.4); border-radius: 14px; padding: 14px 18px; color: #eaf3ff; font-size: 18px; box-sizing: border-box; min-height: 52px; }
    .rw-input:focus { outline: none; border-color: #67e8f9; box-shadow: 0 0 0 3px rgba(103,232,249,0.25); }
    .rw-feedback { margin: 14px 0 0; font-size: 17px; line-height: 1.6; }
    .rw-feedback.ok { color: #86efac; }
    .rw-feedback.hint { color: #fde68a; }
    .rw-feedback.reveal { color: #e6f2fb; }
    .rw-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 50px; margin-top: 16px; background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; border-radius: 999px; padding: 13px 28px; color: #06182e; font-family: 'Fredoka One', cursive; font-size: 16px; cursor: pointer; text-decoration: none; }
    .rw-btn:focus-visible { outline: 3px solid #67e8f9; outline-offset: 2px; }
</style>

<div class="rw-wrap">
    @include('partials.voyage-crumb', ['islandSlug' => $islandSlug])
    <p class="rw-tag">Show you've got it</p>
    <p class="rw-topic">{{ $topic }}</p>
    @php $proofsLeft = max(0, $proofTarget - $proofsDone); @endphp
    <p class="rw-lead">Nice work revisiting the lesson. Get {{ match ($proofsLeft) { 1 => 'one more', 2 => 'two', default => $proofsLeft } }} right and you're straight back to practice. 🐢</p>

    <div class="rw-card">
        <p class="rw-progress" aria-label="{{ $proofsDone }} of {{ $proofTarget }} right">
            @for ($p = 0; $p < $proofTarget; $p++)<span class="rw-pip {{ $p < $proofsDone ? 'done' : '' }}"></span>@endfor
            <span>{{ $proofsDone }} of {{ $proofTarget }} right</span>
        </p>
        @if ($question)
            <p class="rw-label">Your answer to:</p>
            <p class="rw-q" data-testid="proof-question">{{ $question['question'] }}</p>
            @if (! $feedback || $this->awaitingRetry())
                @if ($feedback)
                    {{-- LL-33: a first miss gives the rule as a hint and another go on the same one. --}}
                    <p class="rw-feedback hint" data-testid="proof-hint">Not yet — here's a clue: {{ $feedback['rule'] !== '' ? $feedback['rule'] : 'read it once more, slowly.' }} Have another go.</p>
                @endif
                <form wire:submit="submit">
                    <label for="rw-answer" class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);">Your answer</label>
                    <input id="rw-answer" type="text" class="rw-input" wire:model="typed" placeholder="Type your answer…" autocomplete="off" autocapitalize="off" spellcheck="false" autofocus
                        @if ($question['numeric']) inputmode="decimal" @endif>
                    <button type="submit" class="rw-btn">Check →</button>
                </form>
            @elseif ($feedback['correct'])
                <p class="rw-feedback ok">Yes! That's it. ⭐</p>
                <button type="button" class="rw-btn" wire:click="nextQuestion">Next one →</button>
            @else
                <p class="rw-feedback reveal" data-testid="proof-reveal">That one's tricky — the answer is <b>“{{ $feedback['answer'] }}”</b>. {{ $feedback['rule'] }}</p>
                @if ($ended)
                    {{-- LL-58: five words without two right — the re-teach ends and the level rests until tomorrow. --}}
                    <p class="rw-feedback" data-testid="proof-ended">Great effort today! 🐢 Let's rest this one until tomorrow — we'll come back to it a different way. Your other levels are open now.</p>
                    <a href="{{ $islandSlug ? route('student.voyage.island', $islandSlug) : route('student.voyage') }}" class="rw-btn">Back to the island →</a>
                @else
                    <button type="button" class="rw-btn" wire:click="nextQuestion">Try another →</button>
                @endif
            @endif
        @else
            <p class="rw-lead">No practice words are ready for this lesson yet.</p>
            <a href="{{ $islandSlug ? route('student.voyage.island', $islandSlug) : route('student.voyage') }}" class="rw-btn">Back to the island →</a>
        @endif
    </div>
</div>
</div>

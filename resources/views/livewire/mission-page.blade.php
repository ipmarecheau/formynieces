<div>
<style>
    .mp-wrap { min-height: 100vh; display: flex; flex-direction: column; padding: clamp(8px, 3vw, 28px) clamp(14px, 4vw, 20px) 48px; max-width: 720px; margin: 0 auto; }
    .mp-tag { font-size: 14px; font-weight: 800; color: #fcd34d; margin-bottom: 6px; }
    .mp-head { font-family: 'Fredoka One', cursive; font-size: 26px; color: #e6f2fb; margin: 0 0 6px; }
    .mp-lead { font-size: 16px; color: rgba(214,232,246,0.92); margin: 0 0 18px; line-height: 1.5; }
    .mp-parts { list-style: none; padding: 0; margin: 0 0 20px; display: flex; flex-direction: column; gap: 12px; }
    .mp-part { display: flex; align-items: center; gap: 14px; background: #0c2440; border: 1.5px solid rgba(34,211,238,0.3); border-radius: 18px; padding: 14px 16px; }
    .mp-part.is-done { border-color: rgba(52,211,153,0.6); }
    .mp-mark { flex: 0 0 auto; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font-weight: 900; background: rgba(255,255,255,0.08); color: #e6f2fb; }
    .mp-part.is-done .mp-mark { background: rgba(52,211,153,0.25); color: #6ee7b7; }
    .mp-text { flex: 1 1 auto; display: flex; flex-direction: column; min-width: 0; }
    .mp-text b { font-family: 'Fredoka One', cursive; font-size: 17px; color: #e6f2fb; }
    .mp-text small { font-size: 14px; color: rgba(186,214,235,0.85); }
    .mp-go { flex: 0 0 auto; min-height: 44px; display: inline-flex; align-items: center; padding: 8px 16px; border-radius: 999px; background: linear-gradient(135deg, #fcd34d, #f59e0b); color: #06182e; font-family: 'Fredoka One', cursive; font-size: 15px; text-decoration: none; }
    .mp-card { background: #0c2440; border: 1.5px solid rgba(246,183,30,0.35); border-radius: 24px; padding: clamp(18px, 5vw, 28px); margin-bottom: 18px; }
    .mp-q { font-size: 20px; font-weight: 700; color: #eaf3ff; margin: 0 0 14px; line-height: 1.4; }
    .mp-opt { display: block; width: 100%; text-align: left; background: rgba(255,255,255,0.05); border: 1.5px solid rgba(103,232,249,0.35); border-radius: 14px; padding: 13px 16px; margin: 8px 0; color: #eaf3ff; font-size: 17px; font-weight: 700; cursor: pointer; min-height: 50px; }
    .mp-feedback { margin: 14px 0 0; font-size: 17px; line-height: 1.6; color: #e6f2fb; }
    .mp-feedback.ok { color: #86efac; }
    .mp-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; margin-top: 14px; background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; border-radius: 999px; padding: 13px 28px; color: #06182e; font-family: 'Fredoka One', cursive; font-size: 16px; cursor: pointer; text-decoration: none; }
    .mp-ghost { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; margin-top: 10px; border: 2px solid rgba(103,232,249,0.45); border-radius: 999px; padding: 12px 24px; color: #e6f2fb; font-family: 'Fredoka One', cursive; font-size: 15px; text-decoration: none; }
    .mp-done { background: rgba(52,211,153,0.12); border: 1.5px solid rgba(52,211,153,0.5); border-radius: 20px; padding: 18px; text-align: center; }
</style>

<div class="mp-wrap">
    @include('partials.voyage-crumb', ['islandSlug' => null])
    <p class="mp-tag">Today's mission · about 10–15 min</p>

    @if ($complete)
        <div class="mp-done" data-testid="mission-complete">
            <p class="mp-head">Mission complete! 🏁</p>
            <p class="mp-lead">That's today done, captain. Smooth is proud of you. 🐢 Rest up — or, if you fancy more, there's a bonus round.</p>
            <a href="{{ $bonusUrl }}" class="mp-ghost" data-testid="bonus-round">Bonus round (only if you want) →</a>
        </div>
    @else
        <p class="mp-head">Three short parts, then you're done</p>
        <p class="mp-lead">Tick them off in any order. When all are ticked, today is finished.</p>
    @endif

    <ul class="mp-parts" data-testid="mission-parts">
        @foreach ($parts as $part)
            <li class="mp-part {{ $part['done'] ? 'is-done' : '' }}" data-testid="mission-part-{{ $part['key'] }}">
                <span class="mp-mark">{{ $part['done'] ? '✓' : $loop->iteration }}</span>
                <span class="mp-text"><b>{{ $part['label'] }}</b>@if ($part['detail'])<small>{{ $part['detail'] }}</small>@endif</span>
                @if (! $part['done'] && $part['url'])
                    <a href="{{ $part['url'] }}" class="mp-go">Go →</a>
                @endif
            </li>
        @endforeach
    </ul>

    @if ($question)
        <div class="mp-card">
            <p class="mp-tag">Exam mix — one try, doesn't count for or against you</p>
            <p class="mp-q" data-testid="mix-question">{{ $question['prompt'] }}</p>
            @if (! $feedback)
                @foreach ($question['order'] as $original)
                    <button type="button" class="mp-opt" wire:click="choose({{ $original }})" wire:key="mp-{{ $question['id'] }}-{{ $original }}">{{ $question['options'][$original] ?? '' }}</button>
                @endforeach
            @else
                <p class="mp-feedback {{ $feedback['correct'] ? 'ok' : '' }}" data-testid="mix-feedback">
                    {{ $feedback['correct'] ? 'Yes! ⭐' : 'The answer is “'.$feedback['answer'].'”.' }}
                    {{ $feedback['explanation'] }}
                </p>
                <button type="button" class="mp-btn" wire:click="next">Next →</button>
            @endif
        </div>
    @endif
</div>
</div>

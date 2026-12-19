<div>
<x-loop-rail stage="practice" :reteach="true" />
<style>
    .ww-wrap { min-height: 100vh; display: flex; flex-direction: column; padding: clamp(8px, 3vw, 28px) clamp(14px, 4vw, 20px) 48px; max-width: 720px; margin: 0 auto; }
    .ww-tag { font-size: 14px; font-weight: 800; color: #fcd34d; margin-bottom: 6px; }
    .ww-topic { font-family: 'Fredoka One', cursive; font-size: 24px; color: #e6f2fb; margin-bottom: 6px; }
    .ww-lead { font-size: 16px; color: rgba(214,232,246,0.92); margin-bottom: 20px; }
    .ww-card { background: #0c2440; border: 1.5px solid rgba(246,183,30,0.35); border-radius: 24px; padding: clamp(18px, 5vw, 28px); }
    .ww-count { font-size: 15px; color: rgba(214,232,246,0.9); margin-bottom: 10px; }
    .ww-from { font-size: 14px; font-weight: 800; color: #67e8f9; margin: 0 0 6px; }
    .ww-q { font-size: 21px; font-weight: 700; color: #eaf3ff; margin: 0 0 16px; line-height: 1.4; }
    .ww-opt { display: block; width: 100%; text-align: left; background: rgba(255,255,255,0.05); border: 1.5px solid rgba(103,232,249,0.35); border-radius: 14px; padding: 13px 16px; margin: 8px 0; color: #eaf3ff; font-size: 17px; font-weight: 700; cursor: pointer; min-height: 50px; }
    .ww-feedback { margin: 14px 0 0; font-size: 17px; line-height: 1.6; color: #e6f2fb; }
    .ww-feedback.ok { color: #86efac; }
    .ww-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; margin-top: 16px; background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; border-radius: 999px; padding: 13px 28px; color: #06182e; font-family: 'Fredoka One', cursive; font-size: 16px; cursor: pointer; text-decoration: none; }
</style>

<div class="ww-wrap">
    @include('partials.voyage-crumb', ['islandSlug' => $islandSlug])
    <p class="ww-tag">A quick warm-up</p>
    <p class="ww-topic">{{ $topic }}</p>

    @if ($done)
        <p class="ww-lead" data-testid="warmup-done">Warmed up! 🌊 Now let's look at the worked examples again — then you're back to practice.</p>
        <a href="{{ route('practice.tutorial', $moduleId) }}" class="ww-btn">Next: worked examples →</a>
    @elseif ($question)
        <p class="ww-lead">We're coming at this a new way: three quick ones on the skill it builds on. These don't count for or against you. 🐢</p>
        <div class="ww-card">
            <p class="ww-count">{{ $index + 1 }} of {{ count($questionIds) }}</p>
            @if ($question['from'])
                <p class="ww-from">From: {{ $question['from'] }}</p>
            @endif
            <p class="ww-q" data-testid="warmup-question">{{ $question['prompt'] }}</p>
            @if (! $feedback)
                @foreach ($question['order'] as $original)
                    <button type="button" class="ww-opt" wire:click="choose({{ $original }})" wire:key="ww-{{ $question['id'] }}-{{ $original }}">{{ $question['options'][$original] ?? '' }}</button>
                @endforeach
            @else
                <p class="ww-feedback {{ $feedback['correct'] ? 'ok' : '' }}" data-testid="warmup-feedback">
                    {{ $feedback['correct'] ? 'Yes! ⭐' : 'The answer is “'.$feedback['answer'].'”.' }}
                    {{ $feedback['explanation'] }}
                </p>
                <button type="button" class="ww-btn" wire:click="next">{{ $index + 1 >= count($questionIds) ? 'Done →' : 'Next →' }}</button>
            @endif
        </div>
    @endif
</div>
</div>

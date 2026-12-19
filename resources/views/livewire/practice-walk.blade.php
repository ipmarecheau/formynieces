<div>
{{-- Loop re-audit 2: the tip offer sits in the page flow, never floating over the question. --}}
<livewire:smooth-guide guide="practice" :inline="true" wire:key="guide-practice" />
<x-loop-rail :stage="$isMastered ? 'mastered' : 'practice'" />
<style>
    .pw-wrap { min-height: 100vh; display: flex; flex-direction: column; align-items: center; padding: clamp(8px, 3vw, 32px) clamp(14px, 4vw, 20px) 104px; }
    .pw-topic { font-family: 'Fredoka One', cursive; font-size: clamp(18px, 4.8vw, 20px); line-height: 1.3; color: #e6f2fb; text-align: center; margin-bottom: 6px; }
    /* LL-49: practice rungs are Easy, Medium, Tricky — never "steps". */
    .pw-rungs { display: flex; gap: 6px; align-items: center; justify-content: center; margin-bottom: 8px; font-size: 14px; font-weight: 800; color: rgba(186,214,235,0.75); }
    .pw-rungs .is-now { color: #fcd34d; }
    .pw-rungs .is-done { color: #86efac; }
    .pw-rules { font-size: 14px; font-weight: 600; color: rgba(214,232,246,0.88); margin: 0 auto 12px; max-width: 420px; line-height: 1.45; text-align: center; }
    .pw-ladder { display: flex; gap: 10px; margin-bottom: 14px; }
    .pw-rung-pip { width: 46px; height: 8px; border-radius: 999px; background: rgba(34,211,238,0.25); transition: background 0.4s ease; }
    .pw-rung-pip.done { background: linear-gradient(90deg,#67e8f9,#fcd34d); }
    .pw-rung-pip.active { background: rgba(252,211,77,0.55); }
    .pw-streak { display: flex; align-items: center; gap: 7px; margin-bottom: clamp(14px, 4vw, 26px); }
    .pw-dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,0.18); }
    .pw-dot.filled { background: #fcd34d; box-shadow: 0 0 10px rgba(246,183,30,0.6); }
    .pw-streak-label { font-size: 14px; font-weight: 700; color: rgba(214,232,246,0.9); margin-left: 4px; }
    .pw-note { width: 100%; max-width: 600px; margin: 0 0 12px; padding: 10px 14px; border-radius: 14px; background: rgba(103,232,249,0.10); border: 1.5px solid rgba(103,232,249,0.35); color: #e6f2fb; font-size: 15px; font-weight: 700; text-align: center; }
    .pw-card { background: #0c2440; border: 1.5px solid rgba(34,211,238,0.35); border-radius: 24px; padding: clamp(20px, 5.2vw, 36px) clamp(16px, 4.6vw, 30px); width: 100%; max-width: 600px; animation: pwFade 0.4s ease both; }
    @keyframes pwFade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    .pw-prompt { font-family: 'Fredoka One', cursive; font-size: clamp(19px, 5.2vw, 23px); line-height: 1.4; margin-bottom: clamp(16px, 4.5vw, 26px); text-align: center; color: #e6f2fb; }
    .pw-prompt p { margin: 0 0 10px; }
    /* Imported questions carry figures + worked-solution HTML. */
    .pw-prompt img, .pw-explanation img { max-width: 100%; height: auto; display: block; margin: 12px auto; border-radius: 12px; background: #fff; padding: 6px; }
    .pw-explanation ol, .pw-explanation ul { text-align: left; display: inline-block; margin: 8px auto; padding-left: 22px; }
    .pw-explanation p { margin: 0 0 8px; }
    .pw-options { display: flex; flex-direction: column; gap: clamp(10px, 2.8vw, 14px); }
    .pw-option { background: rgba(255,255,255,0.05); border: 2px solid rgba(34,211,238,0.3); border-radius: 16px; min-height: 54px; padding: clamp(13px, 3.6vw, 18px) clamp(16px, 4.6vw, 22px); font-size: 17px; font-weight: 600; color: #e6f2fb; cursor: pointer; text-align: left; width: 100%; font-family: 'Nunito', sans-serif; transition: border-color 0.15s, background 0.15s, transform 0.1s, box-shadow 0.15s; }
    @media (hover: hover) { .pw-option:hover:not(:disabled) { border-color: rgba(103,232,249,0.8); background: rgba(34,211,238,0.14); } }
    .pw-option:active { transform: scale(0.985); box-shadow: 0 0 20px rgba(246,183,30,0.4); border-color: #fcd34d; }
    .pw-option:focus-visible { outline: 3px solid #67e8f9; outline-offset: 2px; }
    .pw-option.is-tried { text-decoration: line-through; opacity: 0.5; cursor: default; }
    .pw-checking { text-align:center; font-size:14px; font-weight:800; color:#67e8f9; margin:16px 0 0; }
    .pw-feedback-head { font-family: 'Fredoka One', cursive; font-size: 22px; text-align: center; margin-bottom: 16px; }
    .pw-feedback-head.good { color: #67e8f9; }
    .pw-feedback-head.notyet { color: #fcd34d; }
    .pw-answer { text-align: center; font-size: 17px; color: #e6f2fb; margin: -6px 0 14px; }
    .pw-recap { font-size: 16px; opacity: 0.85; margin-bottom: 10px; }
    /* N19: on a phone Smooth's bubble sat on the end of "Let's try the next one →" — while she reads
       the answer card the bubble steps aside. */
    @media (max-width: 560px) { body:has(.pw-has-feedback) .sg-fab { display: none; } }
    .pw-explanation { font-size: 16px; line-height: 1.65; color: rgba(234,243,255,0.92); text-align: center; margin-bottom: 26px; }
    .pw-misconception { margin-bottom: 26px; }
    .pw-misconception-label { font-size: 16px; color: #fcd34d; text-align: center; margin: 0 0 10px; }
    .pw-misconception .pw-explanation { margin-bottom: 0; }
    .pw-how { margin: 0 auto 18px; text-align: center; }
    .pw-how summary { min-height: 44px; display: inline-flex; align-items: center; cursor: pointer; color: #67e8f9; font-weight: 800; font-size: 15px; }
    .pw-next { display: flex; align-items: center; justify-content: center; min-height: 50px; margin: 0 auto; background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; border-radius: 999px; padding: 14px 34px; color: #06182e; font-family: 'Fredoka One', cursive; font-size: 16px; cursor: pointer; text-decoration: none; text-align: center; max-width: 320px; }
    .pw-next:focus-visible { outline: 3px solid #67e8f9; outline-offset: 2px; }
    .pw-ghost { display: flex; align-items: center; justify-content: center; min-height: 48px; margin: 12px auto 0; max-width: 320px; border: 2px solid rgba(103,232,249,0.45); border-radius: 999px; padding: 12px 28px; color: #e6f2fb; font-family: 'Fredoka One', cursive; font-size: 15px; text-decoration: none; }
    .pw-empty { font-family: 'Fredoka One', cursive; font-size: 20px; color: #67e8f9; text-align: center; margin-bottom: 20px; }
    .pw-master-head { font-family: 'Fredoka One', cursive; font-size: 28px; color: #fcd34d; text-align: center; margin-bottom: 10px; }
    .pw-master-sub { font-size: 16px; line-height: 1.6; color: rgba(234,243,255,0.9); text-align: center; margin-bottom: 26px; }
    .pw-tries { font-size: 14px; font-weight: 700; color: rgba(186,214,235,0.85); text-align: center; margin: -12px 0 20px; }
    .pw-clue { font-size: 16px; line-height: 1.55; color: #e6f2fb; background: rgba(252,211,77,0.12); border: 1.5px solid rgba(252,211,77,0.45); border-radius: 14px; padding: 12px 14px; margin: 0 auto 18px; max-width: 46ch; }
    .pw-clue-btn { display: block; margin: 0 auto 18px; min-height: 44px; padding: 10px 20px; border-radius: 999px; border: 2px solid rgba(252,211,77,0.6); background: transparent; color: #fde68a; font-weight: 800; font-size: 15px; cursor: pointer; }
    .pw-clue-none { font-size: 14px; color: rgba(186,214,235,0.9); text-align: center; margin: 0 auto 18px; }
    .pw-retry-hint { font-size: 15px; line-height: 1.55; color: rgba(253,230,138,0.95); text-align: center; margin: 8px auto 20px; max-width: 40ch; }
    .pw-splash { text-align: center; }
    .pw-splash-img { width: 116px; height: 116px; object-fit: contain; margin: 0 auto 16px; display: block; animation: pwBob 2.2s ease-in-out infinite; }
    @keyframes pwBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
    .pw-splash-head { font-family: 'Fredoka One', cursive; font-size: 25px; color: #fcd34d; margin-bottom: 14px; line-height: 1.25; }
    .pw-splash-body { font-size: 16px; line-height: 1.7; color: rgba(234,243,255,0.92); margin: 0 auto 26px; max-width: 42ch; }
    @media (prefers-reduced-motion: reduce) { .pw-card { transition: none; animation: none; } .pw-splash-img { animation: none; } }
</style>

@php
    $rungNames = [1 => 'Easy', 2 => 'Medium', 3 => 'Tricky'];
    $rungName = $rungNames[$rungOrdinal] ?? 'Easy';
    $islandHref = $islandSlug ? route('student.voyage.island', $islandSlug) : route('student.voyage');
@endphp
<div class="pw-wrap">
    {{-- SH-08: the installed apps have no browser back button, so every screen needs its own way out. --}}
    @include('partials.voyage-crumb', ['islandSlug' => $islandSlug])
    <p class="pw-topic">{{ $topic }}</p>
    @if ($isMastered)
        <p class="pw-rungs"><span class="is-done">Mastered!</span></p>
    @else
        <p class="pw-rungs" data-testid="practice-rungs">
            @foreach ($rungNames as $ord => $name)
                <span class="{{ $ord < $rungOrdinal ? 'is-done' : ($ord === $rungOrdinal ? 'is-now' : '') }}" @if ($ord === $rungOrdinal) aria-current="step" @endif>{{ $name }}</span>@if ($ord < 3)<span aria-hidden="true">→</span>@endif
            @endforeach
        </p>
        <p class="pw-rules">Two tries per question · three <b>first-try</b> wins in a row on Tricky masters this · miss a few and Smooth helps you relearn it.</p>
    @endif

    <div class="pw-ladder" aria-hidden="true">
        @for ($r = 1; $r <= 3; $r++)
            <div class="pw-rung-pip {{ ($isMastered || $r < $rungOrdinal) ? 'done' : ($r === $rungOrdinal ? 'active' : '') }}"></div>
        @endfor
    </div>

    @if (! $isMastered)
        {{-- LL-37: the dots say what they count. --}}
        <div class="pw-streak" data-testid="streak-dots">
            @for ($d = 0; $d < 3; $d++)
                <div class="pw-dot {{ $d < $currentStreak ? 'filled' : '' }}" aria-hidden="true"></div>
            @endfor
            <span class="pw-streak-label">{{ $currentStreak }} of 3 in a row{{ $rungOrdinal === 3 ? ' on the first try' : '' }}</span>
        </div>
    @endif

    @if ($resumeNotice && ! $reteachSplash && ! $resting)
        <p class="pw-note" data-testid="reteach-resume-notice">{{ $resumeNotice }}</p>
    @endif
    @if ($streakNote)
        <p class="pw-note" data-testid="streak-note">{{ $streakNote }}</p>
    @endif
    @if (! $reteachSplash && ! $celebration && ! $resting)
        @include('partials.map-order-ticked'){{-- Orders re-audit 2: the map order just ticked --}}
    @endif

    @if ($resting)
        {{-- LL-55: stuck again — the level rests until tomorrow and reopens a different way (LL-56). --}}
        <div class="pw-card pw-splash" data-testid="level-resting">
            <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle" class="pw-splash-img">
            <p class="pw-splash-head">Let's give this one a rest until tomorrow 🌙</p>
            <p class="pw-splash-body">This one's being stubborn — that happens to every sailor. Your brain keeps working on it overnight. Tomorrow we'll come at it a different way: a quick warm-up first, then the examples, then you're back on {{ $rungName }}. Nothing is lost.</p>
            @if ($nextLevelId)
                <a href="{{ route('practice.enter', $nextLevelId) }}" class="pw-next">Try another level →</a>
            @endif
            <a href="{{ $islandHref }}" class="pw-next">Back to the island →</a>
        </div>

    @elseif ($reteachSplash)
        <div class="pw-card pw-splash">
            <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle" class="pw-splash-img">
            @if ($reteachResuming)
                <p class="pw-splash-head">Let's finish relearning this together!</p>
                <p class="pw-splash-body">You started going over this one with Smooth. Let's finish it — then you're straight back to practice. 🐢</p>
                <button type="button" class="pw-next" wire:click="enterReteach">Finish relearning with Smooth →</button>
            @else
                <p class="pw-splash-head">Let's take a little detour together!</p>
                @if ($stuckTrigger === 'wheelspin')
                    {{-- Audit v2 #14: the ten-answer cap can fire on a right answer — say what really happened. --}}
                    <p class="pw-splash-body" data-testid="wheelspin-splash">We've done ten of these — let me show you another way. Let's look at the key ideas again with Smooth, then get two quick ones right, and you're back where you were. This isn't a test. 🐢</p>
                @else
                <p class="pw-splash-body">A few of these were tricky — no worries at all. Let's look at the key ideas again with Smooth, then get two quick ones right, and you're back where you were. This isn't a test. 🐢</p>
                @endif
                <button type="button" class="pw-next" wire:click="enterReteach">Let's revisit it →</button>
            @endif
        </div>

    @elseif ($celebration)
        <x-celebration :title="$celebration['title']" :sub="$celebration['sub']">
            @if (in_array($celebration['type'], ['mastery', 'weekcomplete'], true))
                @if ($nextLevelId)
                    <a href="{{ route('practice.enter', $nextLevelId) }}">Next level →</a>
                @endif
                <a href="{{ $islandHref }}">Back to the island</a>
                @include('partials.next-order', ['justDone' => 'map', 'fallback' => false]){{-- Orders re-audit 2 --}}
            @else
                <button type="button" wire:click="continueAfterCelebration">Keep climbing! →</button>
            @endif
        </x-celebration>

    @elseif ($isMastered)
        <div class="pw-card">
            <p class="pw-master-head">{{ $isConfirmed ? 'You mastered this! 🏆' : 'You learned this! ⭐' }}</p>
            <p class="pw-master-sub">You climbed {{ $climbedText }} on {{ $topic }}. Brilliant work, explorer!</p>
            @if ($nextLevelId)
                <a href="{{ route('practice.enter', $nextLevelId) }}" class="pw-next" data-testid="next-level">Next level →</a>
                <a href="{{ $islandHref }}" class="pw-ghost">Back to the island</a>
            @else
                <a href="{{ $islandHref }}" class="pw-next">Back to the island →</a>
            @endif
            @include('partials.next-order', ['justDone' => 'map', 'class' => 'pw-ghost', 'fallback' => false]){{-- CO-29 --}}
        </div>

    @elseif ($question === null)
        {{-- LL-47: an empty state always has a way forward. --}}
        <div class="pw-card">
            <p class="pw-empty">More practice for this one is coming soon! 🌱</p>
            <a href="{{ $islandHref }}" class="pw-next">Back to the island →</a>
            <a href="{{ route('practice.lesson', $moduleId) }}" class="pw-ghost">Open the lesson</a>
        </div>

    @elseif ($feedback !== null)
        <div class="pw-card pw-has-feedback">
            @if ($feedback['quick'] ?? false)
                {{-- LL-40: a first-try right answer: a quick "Nice!", the working tucked behind "How?",
                     and on to the next one by itself unless she opens it. --}}
                <p class="pw-feedback-head good">Nice! ⭐</p>
                @if (trim(strip_tags((string) $feedback['explanation'])) !== '')
                    <details class="pw-how" data-testid="practice-how">
                        <summary>How?</summary>
                        <div class="pw-explanation">{!! $feedback['explanation'] !!}</div>
                    </details>
                @endif
                <button type="button" class="pw-next" wire:click="next">Next →</button>
                <div x-data x-init="setTimeout(() => { if (! document.querySelector('.pw-how[open]')) $wire.autoNext({{ (int) $question['id'] }}) }, 1600)" style="display:none"></div>
            @else
                @if ($feedback['correct'])
                    <p class="pw-feedback-head good">Got it! ⭐</p>
                @else
                    <p class="pw-feedback-head notyet">Not yet — here's how it works 🌱</p>
                    {{-- N6: keep the question and her pick on the card, so the answer has something to anchor to.
                         #16: numbers grouped the same way as the options ("30,000", never "30 000"). --}}
                    @if ($question !== null)
                        <div class="pw-prompt pw-recap" data-testid="practice-recap">{!! $question['prompt'] !!}</div>
                    @endif
                    <p class="pw-answer" data-testid="practice-answer">@if (($feedback['picked'] ?? '') !== '')You picked <b>{{ \App\Support\NumberFormat::groups((string) $feedback['picked']) }}</b> · the answer is @else The answer is @endif<b>{{ \App\Support\NumberFormat::groups((string) $feedback['answer']) }}</b>.</p>
                @endif
                @if (!empty($feedback['misconception']))
                    {{-- LL-09: a correction targeted to the mistake she actually made, framed as not-yet. --}}
                    <div class="pw-misconception">
                        <p class="pw-misconception-label">{{ $feedback['misconception'] }}</p>
                        <div class="pw-explanation">{!! $feedback['worked_example'] !!}</div>
                    </div>
                @else
                    <div class="pw-explanation">{!! $feedback['explanation'] !!}</div>
                @endif
                <button type="button" class="pw-next" wire:click="next">{{ $feedback['correct'] ? 'Next →' : "Let's try the next one →" }}</button>
            @endif
        </div>

    @else
        <div class="pw-card" wire:key="q-{{ $question['id'] }}">
            <div class="pw-prompt">{!! $question['prompt'] !!}</div>
            @if ($awaitingRetry)
                <p class="pw-feedback-head notyet">Not yet — one more go! 🌱</p>
                {{-- LL-36: an honest promise, and the option she tried is struck through. --}}
                <p class="pw-retry-hint">Try 2 of 2 — then I'll show you how it works.</p>
                {{-- LL-64..66: help fades as she climbs — a clue on Easy, one if she asks on Medium, none on Tricky. --}}
                @if ($clueShown)
                    <p class="pw-clue" data-testid="practice-clue" aria-live="polite">💡 {{ $clue }}<br><small data-testid="clue-free">Clues are free: a clued answer won't count towards 3 in a row, and won't break it.</small></p>
                @elseif ($clue)
                    <button type="button" class="pw-clue-btn" wire:click="showClue" data-testid="clue-button">Need a clue? 💡</button>
                @elseif ($rungOrdinal === 3)
                    <p class="pw-clue-none" data-testid="no-clue">No clues on Tricky — this is where you show it's yours. 💪</p>
                @endif
            @else
                <p class="pw-tries">Try 1 of 2</p>
                {{-- F9: after a rough lesson or set of examples, the clue is there from the first try. --}}
                @if ($clueShown && $clue)
                    <p class="pw-clue" data-testid="practice-clue" aria-live="polite">💡 {{ $clue }}<br><small data-testid="clue-free">Clues are free: a clued answer won't count towards 3 in a row, and won't break it.</small></p>
                @elseif ($clue)
                    <button type="button" class="pw-clue-btn" wire:click="showClue" data-testid="clue-button">Need a clue? 💡</button>
                @endif
            @endif
            <div class="pw-options">
                @foreach ($question['order'] ?? array_keys($question['options']) as $index)
                    @php $tried = $awaitingRetry && $firstPick === $index; @endphp
                    <button type="button" class="pw-option {{ $tried ? 'is-tried' : '' }}" wire:click="choose({{ $index }})" wire:key="pw-{{ $question['id'] }}-{{ $index }}" wire:loading.attr="disabled"
                        @disabled($tried) @if ($tried) aria-label="{{ $question['options'][$index] }} (already tried)" @endif
                       >{{ \App\Support\NumberFormat::groups((string) $question['options'][$index]) }}</button>
                @endforeach
            </div>
            <p class="pw-checking" wire:loading wire:target="choose">Checking your answer… 🐢</p>
        </div>
    @endif
</div>


</div>

<div>
<style>
    .me-wrap { min-height: 100vh; display: flex; flex-direction: column; align-items: center; padding: clamp(8px, 3vw, 32px) clamp(14px, 4vw, 20px) 48px; }
    .me-topic { font-family: 'Fredoka One', cursive; font-size: clamp(20px, 5.6vw, 26px); line-height: 1.25; color: #e6f2fb; text-align: center; margin-bottom: clamp(14px, 4vw, 26px); }
    .me-card { background: #0c2440; border: 1.5px solid rgba(34,211,238,0.35); border-radius: 24px; padding: clamp(20px, 5.2vw, 36px) clamp(16px, 4.6vw, 30px); width: 100%; max-width: 600px; animation: meFade 0.4s ease both; }
    @keyframes meFade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    .me-head { font-family: 'Fredoka One', cursive; font-size: 20px; color: #67e8f9; margin: 0 0 16px; }
    .me-lead { font-size: clamp(16px, 4.2vw, 17px); line-height: 1.6; color: rgba(234,243,255,0.92); margin-bottom: 20px; }
    .me-steps { list-style: none; padding: 0; margin: 0 0 30px; display: flex; flex-direction: column; gap: 12px; }
    .me-step { display: flex; gap: 12px; align-items: flex-start; font-size: 16px; line-height: 1.5; color: rgba(234,243,255,0.92); }
    .me-step b { color: #fcd34d; }
    .me-dot { flex: 0 0 auto; width: 26px; height: 26px; border-radius: 999px; background: rgba(34,211,238,0.18); border: 1.5px solid rgba(34,211,238,0.5); color: #67e8f9; font-weight: 700; font-size: 14px; display: flex; align-items: center; justify-content: center; }
    .me-start { display: block; margin: 0 auto; min-height: 50px; background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; border-radius: 999px; padding: 16px 38px; color: #06182e; font-family: 'Fredoka One', cursive; font-size: 17px; cursor: pointer; text-align: center; max-width: 300px; text-decoration: none; }
    .me-count { font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700; color: rgba(186,214,235,0.85); }
    .me-prompt { font-size: 18px; line-height: 1.55; color: rgba(234,243,255,0.95); margin-bottom: 20px; }
    .me-prompt p { margin: 0 0 10px; }
    .me-prompt img { max-width: 100%; height: auto; display: block; margin: 12px auto; border-radius: 12px; background: #fff; padding: 6px; }
    .me-options { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
    .me-option { min-height: 52px; text-align: left; background: rgba(255,255,255,0.05); border: 1.5px solid rgba(34,211,238,0.3); border-radius: 14px; padding: 14px 18px; color: #e6f2fb; font-size: 16px; font-weight: 600; cursor: pointer; transition: background 0.15s, border-color 0.15s; }
    @media (hover: hover) { .me-option:hover { background: rgba(34,211,238,0.12); border-color: rgba(34,211,238,0.6); } }
    .me-checking { text-align:center; font-size:14px; font-weight:800; color:#67e8f9; margin:14px 0 0; }
    .me-smooth { display: block; width: 96px; height: 96px; object-fit: contain; margin: 0 auto 10px; filter: drop-shadow(0 8px 18px rgba(0,0,0,0.4)); animation: meBob 2.4s ease-in-out infinite; }
    @keyframes meBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
    .me-choices { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
    .me-choice { display: flex; align-items: center; gap: 14px; background: rgba(255,255,255,0.05); border: 1.5px solid rgba(34,211,238,0.3); border-radius: 16px; padding: 16px 18px; text-decoration: none; transition: background 0.15s, border-color 0.15s, transform 0.1s; }
    @media (hover: hover) { .me-choice:hover { background: rgba(34,211,238,0.12); border-color: rgba(34,211,238,0.6); transform: translateY(-2px); } }
    .me-choice-emoji { font-size: 28px; flex: 0 0 auto; }
    .me-choice-text { display: flex; flex-direction: column; }
    .me-choice-text b { font-family: 'Fredoka One', cursive; font-size: 17px; color: #e6f2fb; }
    .me-choice-text small { font-size: 14px; color: rgba(186,214,235,0.85); margin-top: 2px; }
    .me-exam { background: #fbf7ec; color: #0f1e2c; border-radius: 18px; padding: 14px; margin: 14px 0; text-align: center; }
    .me-exam-head { font-weight: 900; font-size: 1.1rem; color: #0b5d7a; }
    .me-exam-lead { font-weight: 700; margin: 4px 0 12px; color: #3b4c5a; }
    .me-exam-ready { text-align: center; font-weight: 900; color: #fcd34d; margin: 10px 0 14px; }
    .me-ghost { display: block; margin: 12px auto 0; min-height: 48px; max-width: 300px; text-align: center; border: 2px solid rgba(103,232,249,0.45); border-radius: 999px; padding: 12px 26px; color: #e6f2fb; font-family: 'Fredoka One', cursive; font-size: 15px; text-decoration: none; }
    .me-calm { font-size: 15px; font-weight: 700; color: #86efac; text-align: center; margin: 0 0 14px; }
    button.me-choice { width: 100%; text-align: left; font: inherit; cursor: pointer; }
    .me-choice.is-locked { background: rgba(255,255,255,0.03); border-color: rgba(148,163,184,0.25); border-style: dashed; opacity: 0.8; }
    .me-dots { display: flex; justify-content: center; gap: 6px; margin: 0 0 6px; }
    .me-dots span { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-weight: 900;
        background: rgba(255,255,255,0.08); color: rgba(230,242,251,0.6); }
    .me-dots span.is-right { background: rgba(52,211,153,0.25); color: #6ee7b7; }
    @media (hover: hover) { .me-choice.is-locked:hover { background: rgba(255,255,255,0.05); border-color: rgba(148,163,184,0.4); transform: none; } }
    .me-lock-note { background: rgba(251,191,36,0.12); border: 1.5px solid rgba(251,191,36,0.45); color: #fde68a; border-radius: 14px; padding: 12px 16px; margin: 8px 0 4px; font-size: 15px; }
    .me-lock-popup { background: rgba(15,23,42,0.96); border: 1.5px solid rgba(34,211,238,0.5); border-radius: 16px; padding: 18px; margin-top: 6px; text-align: center; }
    .me-lock-popup p { color: #e6f2fb; font-size: 16px; margin: 0 0 12px; }
    .me-lock-ok { background: linear-gradient(135deg, #fcd34d, #f59e0b); color: #06182e; border: none; border-radius: 12px; min-height: 44px; padding: 10px 22px; font-family: 'Fredoka One', cursive; font-size: 15px; cursor: pointer; }
    [x-cloak] { display: none !important; }
    .me-stages { list-style: none; padding: 0; margin: 0 0 26px; display: flex; flex-direction: column; gap: 10px; }
    .me-stage { display: flex; align-items: center; gap: 12px; font-size: 16px; color: rgba(234,243,255,0.7); }
    .me-stage-mark { flex: 0 0 auto; width: 28px; height: 28px; border-radius: 999px; display: grid; place-items: center; font-weight: 900; background: rgba(255,255,255,0.08); }
    .me-stage.is-done { color: rgba(234,243,255,0.92); }
    .me-stage.is-done .me-stage-mark { background: rgba(52,211,153,0.25); color: #6ee7b7; }
    .me-stage.is-next { color: #fff; font-weight: 800; }
    .me-stage.is-next .me-stage-mark { background: #f6b71e; color: #0c2440; }
    .me-stage-tag { margin-left: 8px; font-size: 13px; font-weight: 800; color: #fde68a; }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    @media (max-width: 640px) {
        /* The button that moves her on is always under her thumb, however long the card. */
        .me-card > .me-start { position: sticky; bottom: calc(14px + env(safe-area-inset-bottom)); z-index: 5; width: 100%; max-width: none; min-height: 54px; display: flex; align-items: center; justify-content: center; box-shadow: 0 16px 0 10px #0c2440, 0 -10px 18px 6px #0c2440; }
    }
    @media (prefers-reduced-motion: reduce) { .me-smooth { animation: none; } }
    @media (prefers-reduced-motion: reduce) { .me-card { animation: none; } }
    /* Smallest phone (320×453): slimmer bars, headings and padding; reading text, 44px taps and map markers keep their size. */
    @media (max-width: 360px) {
        .me-topic { font-size: 18px; margin-bottom: 10px; }
        .me-card { padding: 16px 14px; border-radius: 18px; }
        .me-head { font-size: 17px; margin-bottom: 10px; }
        .me-steps { gap: 8px; margin-bottom: 18px; }
        .me-dot { width: 22px; height: 22px; font-size: 13px; }
        .me-start, .me-card > .me-start { font-size: 16px; padding: 13px 22px; }
        .me-smooth { width: 72px; height: 72px; }
    }
</style>

@php
    $backHref = $islandSlug ? route('student.voyage.island', $islandSlug) : route('student.voyage');
@endphp
@php
    $meMastered = $phase === 'maintained' || ($phase === 'outcome' && ($mastered ?? false));
@endphp
@php
    // Loop re-audit 2 (N5): the rail tells the same story as the list below it — it follows the
    // stage she is actually on next, not just the screen she is looking at.
    $railStage = match (true) {
        $meMastered => 'mastered',
        // Orders re-audit 2 (N3): a quick check left part-way is still the check, never a ticked one.
        $phase !== 'progress' => 'check',
        $nextStage === 'check' => 'check',
        in_array($nextStage, ['practice', 'reteach'], true) => 'practice',
        default => 'lesson',
    };
    $railReteach = $phase === 'progress' && $nextStage === 'reteach';
    $railLessonLabel = $phase === 'progress' && $nextStage === 'tutorial' ? 'Examples' : 'Lesson';
@endphp
<x-loop-rail :stage="$railStage" :via-check="$meMastered" :reteach="$railReteach" :lesson-label="$railLessonLabel" />

<div class="me-wrap">
    @include('partials.voyage-crumb')
    <p class="me-topic">{{ $topic }}</p>
    @include('partials.map-order-ticked'){{-- Orders re-audit 2: the map order just ticked --}}

    <div class="me-card">
        @if ($phase === 'maintained')
            <img class="me-smooth" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="Smooth the turtle">
            @if ($isLearned)
                {{-- LL-60/61: Learned — the no-help re-check in two days makes it Mastered. --}}
                <p class="me-head" data-testid="level-learned">You've learned this! ⭐</p>
                <p class="me-lead">You've got <b>{{ $topic }}</b>. In <b>{{ $daysToDue }}</b> {{ $daysToDue === 1 ? 'day' : 'days' }}, three tricky questions with no help will make it <b>Mastered</b> — sail on until then!</p>
            @elseif ($reviewedByObjectives)
                {{-- RQ-06: the objective schedule replaces the 14-day re-check. --}}
                <p class="me-head">You've mastered this! ⭐</p>
                <p class="me-lead" data-testid="reviewed-by-objectives">You've got <b>{{ $topic }}</b> locked in. Real SEA questions in your daily missions keep it fresh — no re-check to remember.</p>
            @elseif ($daysToDue === null)
                <p class="me-head">You've mastered this! ⭐</p>
                <p class="me-lead">You've conquered <b>{{ $topic }}</b>. There's nothing to do here — sail on to your next level!</p>
            @else
                <p class="me-head">You've mastered this! ⭐</p>
                <p class="me-lead">You've got <b>{{ $topic }}</b> locked in. Come back in <b>{{ $daysToDue }}</b> {{ $daysToDue === 1 ? 'day' : 'days' }} to keep it sharp — no need to do anything until then.</p>
            @endif
            {{-- PB-20..23: the exam-grade check — real SEA questions once the level is conquered. --}}
            @if ($examCheck['status'] === \App\Services\PastPapers\ExamReadiness::DUE)
                <div class="me-exam" data-testid="exam-check-due">
                    <p class="me-exam-head">📝 {{ $examCheck['missed'] ? 'Try the exam check again' : 'Exam check' }}</p>
                    <p class="me-exam-lead">{{ $examCheck['missed'] ? 'Fresh real SEA questions. Your star is safe.' : '3 real SEA questions. Get 2 to be exam-ready.' }}</p>
                    @if ($examCheck['open_attempt_id'])
                        <a class="me-start" href="{{ route('student.past-papers.attempt', $examCheck['open_attempt_id']) }}">Carry on →</a>
                    @else
                        <form method="POST" action="{{ route('practice.exam-check', $moduleId) }}">@csrf<button type="submit" class="me-start">Start the exam check →</button></form>
                    @endif
                </div>
                <a href="{{ $backHref }}" class="me-ghost">Back to the island</a>
            @else
                @if ($examCheck['status'] === \App\Services\PastPapers\ExamReadiness::READY)
                    <p class="me-exam-ready" data-testid="exam-ready">🏅 Exam-ready until {{ $examCheck['ready_until']->format('j M') }}</p>
                @endif
                <a href="{{ $backHref }}" class="me-start">Back to the island →</a>
            @endif

        @elseif ($phase === 'maintenance_due')
            <img class="me-smooth" src="{{ asset('images/voyage/companion/smooth-cheer.webp') }}" alt="Smooth the turtle">
            @if ($isReview)
                <p class="me-head">Time to polish this one ⭐</p>
                <p class="me-lead" data-testid="review-lead">You conquered <b>{{ $topic }}</b> — your star is still yours. It's been a while, so let's polish it: just <b>three tricky questions</b>, first try. No lesson, no starting over.</p>
                <button type="button" class="me-start" wire:click="beginCheck">Polish my star →</button>
            @elseif ($isLearned)
                <p class="me-head" data-testid="recheck-due">Make it Mastered! 🏆</p>
                <p class="me-lead">You learned <b>{{ $topic }}</b> a couple of days ago. Now show it's stuck: <b>three tricky questions</b>, one try each, no hints. Get all three and it's Mastered.</p>
                <button type="button" class="me-start" wire:click="beginCheck">Start the re-check →</button>
            @else
                <p class="me-head">Time to keep it sharp! ✨</p>
                <p class="me-lead">You mastered <b>{{ $topic }}</b> a while back. Answer three tricky ones first try to prove you've still got it — and keep your star.</p>
                <button type="button" class="me-start" wire:click="beginCheck">Start the re-check →</button>
            @endif

        @elseif ($phase === 'resting')
            {{-- LL-55: stuck again — the level rests until tomorrow. --}}
            <img class="me-smooth" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle">
            <p class="me-head" data-testid="level-resting">This one's resting until tomorrow 🌙</p>
            <p class="me-lead"><b>{{ $topic }}</b> was being stubborn today — that happens to every sailor. Tomorrow we'll come at it a different way. Your other levels are open now.</p>
            @if ($restingNextLevelId)
                <a href="{{ route('practice.enter', $restingNextLevelId) }}" class="me-start" data-testid="resting-try-another">Try another level →</a>
                <a href="{{ $islandSlug ? route('student.voyage.island', $islandSlug) : route('student.voyage') }}" class="me-ghost">Back to the island</a>
            @else
                <a href="{{ $islandSlug ? route('student.voyage.island', $islandSlug) : route('student.voyage') }}" class="me-start">Back to the island →</a>
            @endif

        @elseif ($phase === 'progress')
            @php
                $nextRoute = match ($nextStage) {
                    'tutorial' => route('practice.tutorial', $moduleId),
                    'warmup' => route('practice.warmup', $moduleId),
                    'practice' => route('practice.walk', $moduleId),
                    'reteach' => route($reteachResumeRoute ?? 'practice.lesson', $moduleId),
                    'check' => null,
                    default => route('practice.lesson', $moduleId),
                };
                $nextLabel = match ($nextStage) {
                    'tutorial' => 'Next: worked examples →',
                    'warmup' => 'Start with a quick warm-up →',
                    'practice' => 'Next: practice →',
                    'reteach' => 'Finish relearning with Smooth →',
                    'check' => $checkResumeAt > 0 ? 'Finish your quick check ('.$checkResumeAt.' of '.$checkResumeTotal.' done) →' : 'Start your quick check →',
                    default => $lessonResumeStep && $lessonSteps > 0
                        ? "Carry on with the lesson (step {$lessonResumeStep} of {$lessonSteps}) →"
                        : 'Next: the lesson →',
                };
                $rows = [
                    ['key' => 'check', 'label' => 'Quick check', 'done' => $stagesDone['check']],
                    ['key' => 'lesson', 'label' => 'Lesson', 'done' => $stagesDone['lesson']],
                    ['key' => 'tutorial', 'label' => 'Worked examples', 'done' => $stagesDone['tutorial']],
                    ['key' => 'practice', 'label' => 'Practice: easy → tricky', 'done' => false],
                ];
            @endphp
            <img class="me-smooth" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle">
            <p class="me-head">Welcome back to this level!</p>
            @if ($nextStage === 'warmup')
                {{-- LL-56: the rested level comes back a different way in. --}}
                <p class="me-lead" data-testid="reopen-warmup">Let's come at <b>{{ $topic }}</b> a new way: a quick warm-up on the skill underneath it, then the examples, then practice.</p>
            @elseif ($nextStage === 'reteach')
                {{-- LL-31: she left a re-teach part-way — say so, and where it picks up. --}}
                <p class="me-lead" data-testid="reteach-resume">You were relearning <b>{{ $topic }}</b> with Smooth. {{ $reteachResumeRoute === 'practice.reteach' ? 'You finished the lesson part — just '.match ($reteachProofsLeft) { 1 => 'one more quick answer', 2 => 'two quick answers', default => $reteachProofsLeft.' quick answers' }.' to go.' : 'Pick up the lesson where it felt tricky.' }}</p>
            @elseif ($nextStage === 'check')
                <p class="me-lead" data-testid="check-resume">You started the quick check on <b>{{ $topic }}</b> — {{ $checkResumeAt }} of {{ $checkResumeTotal }} done.</p>
            @else
                <p class="me-lead">Here's where you are on <b>{{ $topic }}</b>:</p>
            @endif
            @if ($lockMessage)
                <div class="me-lock-note">{{ $lockMessage }}</div>
            @endif
            <ul class="me-stages" data-testid="level-stages">
                @foreach ($rows as $row)
                    <li class="me-stage {{ $row['done'] ? 'is-done' : '' }} {{ $row['key'] === $nextStage ? 'is-next' : '' }}">
                        <span class="me-stage-mark" aria-hidden="true">{{ $row['done'] ? '✓' : ($row['key'] === $nextStage ? '▶' : '·') }}</span>
                        <span>{{ $row['label'] }}@if ($row['done'])<span class="sr-only"> — done</span>@elseif ($row['key'] === $nextStage)<span class="me-stage-tag">next</span>@endif</span>
                    </li>
                @endforeach
            </ul>
            @if ($nextStage === 'check')
                <button type="button" class="me-start" wire:click="resumeCheck" data-testid="level-next">{{ $nextLabel }}</button>
                <a href="{{ route('practice.lesson', $moduleId) }}" class="me-ghost">Skip to the lesson</a>
            @else
                <a href="{{ $nextRoute }}" class="me-start" data-testid="level-next">{{ $nextLabel }}</a>
            @endif

        @elseif ($phase === 'explainer')
            @if ($lockMessage)
                <div class="me-lock-note">{{ $lockMessage }}</div>
            @endif
            {{-- LL-46: three short lines instead of a wall of text; the calming line sits above the button. --}}
            <p class="me-head">How this level works</p>
            <ul class="me-steps">
                {{-- N11: numbered steps — a tick would say she had already done them. --}}
                <li class="me-step"><span class="me-dot" aria-hidden="true">1</span><span>A <b>quick check</b> — six questions.</span></li>
                <li class="me-step"><span class="me-dot" aria-hidden="true">2</span><span>Then the <b>lesson</b>, <b>examples</b> and <b>practice</b>.</span></li>
                <li class="me-step"><span class="me-dot" aria-hidden="true">3</span><span>Three <b>tricky</b> ones right in a row, first try — it's yours!</span></li>
            </ul>
            <details class="me-more">
                <summary style="min-height:44px;cursor:pointer;color:#67e8f9;font-weight:800;">How does this work?</summary>
                <p class="me-lead" style="margin-top:8px;">Ace the quick check and the level is already yours. If not, we learn it together. In practice you climb Easy, Medium, Tricky with two tries on every question — and if a few feel tricky, Smooth helps you relearn it.</p>
            </details>
            <p class="me-calm">Not a test — about 2 minutes.</p>
            <button type="button" class="me-start" wire:click="beginCheck">Start the quick check →</button>

        @elseif ($phase === 'check')
            @php $current = $checkQuestions[$checkIndex] ?? null; @endphp
            <p class="me-head">{{ $isMaintenance ? 'Re-check' : 'Quick check' }} <span class="me-count">{{ $checkIndex + 1 }} of {{ count($checkQuestions) }}</span></p>
            @if ($current)
                <div class="me-prompt">{!! $current['prompt'] !!}</div>
                <div class="me-options">
                    @foreach ($current['order'] ?? array_keys($current['options']) as $i)
                        <button type="button" class="me-option" wire:click="answerCheck({{ $i }})" wire:key="opt-{{ $checkIndex }}-{{ $i }}"
                           >{{ \App\Support\NumberFormat::groups((string) $current['options'][$i]) }}</button>
                    @endforeach
                </div>
                <p class="me-checking" wire:loading wire:target="answerCheck">Checking your answer… 🐢</p>
            @else
                <p class="me-lead">No questions are ready for this level yet — jump into the lesson to get started.</p>
                <a href="{{ route('practice.lesson', $moduleId) }}" class="me-start">Open the lesson →</a>
            @endif

        @else
            @if (! $mastered && $isMaintenance)
                {{-- LL-62: a missed re-check is a short top-up on Medium, never the lesson or the check again. --}}
                <img class="me-smooth" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle">
                <p class="me-head" data-testid="recheck-topup">Nearly! Let's top it up 🌊</p>
                <p class="me-dots" aria-hidden="true">@foreach ($checkResults as $right)<span class="{{ $right ? 'is-right' : '' }}">{{ $right ? '✓' : '·' }}</span>@endforeach</p>
                <p class="me-lead">You got <b>{{ $checkCorrect }} of {{ count($checkQuestions) }}</b>. A few Medium ones to warm it back up, then Tricky again — you've done it before, you'll do it again.</p>
                <a href="{{ route('practice.walk', $moduleId) }}" class="me-start">Top up on Medium →</a>
            @elseif (! $mastered)
                <img class="me-smooth" src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth the turtle">
                <p class="me-head">That's okay — let's learn it together!</p>
                @if (count($checkQuestions) > 0)
                    {{-- Journey audit: credit what she knew, show each answer gently, and say how long the road is. --}}
                    <p class="me-dots" aria-hidden="true">@foreach ($checkResults as $right)<span class="{{ $right ? 'is-right' : '' }}">{{ $right ? '✓' : '·' }}</span>@endforeach</p>
                    <p class="me-lead" data-testid="check-score">
                        @if ($checkCorrect > 0)
                            You knew <b>{{ $checkCorrect }} of {{ count($checkQuestions) }}</b> already — nice!
                        @else
                            This one's new to you — that's what lessons are for.
                        @endif
                        @if ($lessonSteps > 0) The lesson is {{ $lessonSteps }} short steps. @endif
                    </p>
                @endif
                @if ($workedExamplesLocked || $practiceLocked)
                    <p class="me-lead">Let's learn <b>{{ $topic }}</b> step by step: start with the <b>lesson</b>, then the <b>worked examples</b>, then <b>practice</b> — each one opens up the next!</p>
                @else
                    <p class="me-lead">Every explorer needs a map sometimes. Pick how you'd like to learn <b>{{ $topic }}</b> — there's no wrong way in:</p>
                @endif

                @if ($lockMessage)
                    <div class="me-lock-note">{{ $lockMessage }}</div>
                @endif

                <div class="me-choices" x-data="{ lockNote: null }">
                    <a href="{{ route('practice.lesson', $moduleId) }}" class="me-choice">
                        <span class="me-choice-text"><b>Lesson</b><small>Learn it step by step</small></span>
                    </a>

                    @if ($workedExamplesLocked)
                        <button type="button" class="me-choice is-locked" @click="lockNote = @js($workedExamplesLockMessage)">
                            <span class="me-choice-text"><b>Worked examples</b><small>Next, after the lesson</small></span>
                        </button>
                    @else
                        <a href="{{ route('practice.tutorial', $moduleId) }}" class="me-choice">
                            <span class="me-choice-text"><b>Worked examples</b><small>Watch it done, then try</small></span>
                        </a>
                    @endif

                    @if ($practiceLocked)
                        <button type="button" class="me-choice is-locked" @click="lockNote = @js($practiceLockMessage)">
                            <span class="me-choice-text"><b>Practice</b><small>Then practice — the fun part</small></span>
                        </button>
                    @else
                        <a href="{{ route('practice.walk', $moduleId) }}" class="me-choice">
                            <span class="me-choice-text"><b>Practice</b><small>Jump straight in</small></span>
                        </a>
                    @endif

                    <div class="me-lock-popup" x-show="lockNote" x-cloak @click.outside="lockNote = null" style="display:none;">
                        <p x-text="lockNote"></p>
                        <button type="button" class="me-lock-ok" @click="lockNote = null">Got it! 🐢</button>
                    </div>
                </div>
            @endif
        @endif
    </div>

    @if ($phase === 'outcome' && $mastered)
        <x-celebration
            :title="$isMaintenance ? ($isLearned ? 'Mastered! 🏆' : 'Still sharp! ⭐') : 'You tested out! 🎉'"
            :sub="$isMaintenance
                ? ($isLearned
                    ? 'Three tricky ones, no help — '.$topic.' is Mastered. Proven twice! It comes back for a quick review in two weeks.'
                    : 'Three tricky ones, first try — you\'ve still got '.$topic.'. Your star is safe for another two weeks!')
                : 'You got all six right first try, easy to tricky — '.$topic.' is learned. In two days, three tricky ones with no help make it Mastered!'">
            <a href="{{ $backHref }}">Back to the island →</a>
        </x-celebration>
    @endif
</div>


</div>

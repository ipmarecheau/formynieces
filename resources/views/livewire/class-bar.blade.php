{{-- CL-02/06/07/08/09 — the live class in the child's app. Polls only while class is open. --}}
{{-- CO-13: placements — "orders" = the full card inside Captain's Orders (no polling, no live
     moments, so nothing doubles up); "live" = the Voyage map, live moments only, plus a Join bar
     once class is open; "inline" = live moments above practice. --}}
<div class="cb" @if ($joinable && $placement !== 'orders') wire:poll.4s="listen" @endif>
    <style>
        .cb { font-family: 'Nunito', system-ui, sans-serif; }
        .cb-card { background: #fff; border-radius: 18px; padding: 14px 16px; margin: 0 0 14px; box-shadow: 0 8px 24px -14px rgba(7,29,39,.4); color: #0b1b24; }
        .cb-card.is-live { background: linear-gradient(155deg, #0d8796, #086773); color: #fff; }
        .cb-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        /* Orders re-audit 2: sentence case at 14px, like the orders sheet. */
        .cb-label { font-size: 14px; font-weight: 800; opacity: .9; }
        /* While the orders sheet is open, its class row is the one Join button. */
        body:has(.co-panel) [data-live-class].is-not-joined { display: none; }
        .cb-title { font-size: 17px; font-weight: 800; margin-top: 2px; }
        .cb-join.is-locked { background: #d9d4c7; color: #6f6a5e; cursor: not-allowed; }
        .cb-join { display: flex; align-items: center; justify-content: center; min-height: 54px; padding: 0 22px; border-radius: 16px; background: #f5b301; color: #2d2100; font-weight: 900; font-size: 18px; text-decoration: none; flex: 1 1 200px; }
        .cb-q { font-size: 18px; font-weight: 800; margin: 6px 0 10px; }
        .cb-opts { display: grid; gap: 8px; }
        .cb-opt { min-height: 52px; border-radius: 14px; border: 2px solid rgba(255,255,255,.35); background: rgba(255,255,255,.12); color: #fff; font-size: 16px; font-weight: 800; text-align: left; padding: 10px 14px; cursor: pointer; }
        .cb-opt.is-mine { background: #fff; color: #086773; }
        .cb-note { background: #fff7df; color: #2d2100; }
        .cb-embed { padding: 10px; }
        .cb-frame { display: block; width: 100%; height: min(70vh, 640px); margin-top: 8px; border: 0; border-radius: 12px; background: #06182e; }
        .cb-empty { color: #3d5361; }
        .cb-btn { min-height: 44px; padding: 0 16px; border-radius: 12px; border: 0; background: #0b1b24; color: #fff; font-weight: 800; cursor: pointer; }
    </style>

    @if ($group)
        @if ($placement !== 'orders')
        @if ($nudge)
            <div class="cb-card cb-note" role="status" data-activity="n-{{ $nudge->id }}">
                <div class="cb-label">From your teacher</div>
                <p class="cb-title">{{ $nudge->body }}</p>
                <button type="button" class="cb-btn" wire:click="dismiss({{ $nudge->id }})">Got it</button>
            </div>
        @endif

        @if ($practice)
            <div class="cb-card is-live" data-activity="p-{{ $practice->id }}">
                <div class="cb-label">Your teacher sent you practice</div>
                <p class="cb-title">{{ $practice->body }}</p>
                <button type="button" class="cb-join" style="border:0;cursor:pointer;" wire:click="openPractice({{ $practice->id }})">Start ✏️</button>
            </div>
        @endif

        @if ($question)
            <div class="cb-card is-live" wire:key="q-{{ $question->id }}" data-activity="q-{{ $question->id }}">
                <div class="cb-label">Question from your teacher</div>
                <p class="cb-q">{{ $question->prompt }}</p>
                @if ($result)
                    @if (! $result['answered'])
                        <p class="cb-title">The answer was: {{ $result['correct_option'] }}</p>
                    @elseif ($result['correct'])
                        <p class="cb-title">✅ You got it right!</p>
                    @else
                        <p class="cb-title">Not this time — the answer was: {{ $result['correct_option'] }}</p>
                    @endif
                    @if ($result['class_percent'] !== null)
                        <p>{{ $result['class_percent'] }}% of the class got it right.</p>
                    @endif
                @elseif ($answered)
                    <p class="cb-title">Answer in! Waiting for your teacher to reveal it…</p>
                @elseif ($question->acceptsAnswers())
                    <div class="cb-opts">
                        @foreach ($question->options as $i => $option)
                            <button type="button" class="cb-opt" wire:click="answer({{ $question->id }}, {{ $i }})">{{ $option }}</button>
                        @endforeach
                    </div>
                @else
                    <p class="cb-title">Time's up — your teacher will reveal the answer.</p>
                @endif
            </div>
        @endif

        @endif

        {{-- ZM-08/11: the activity panel beside the in-app class — sent practice runs here, in a
             frame, so she never leaves the meeting. --}}
        @if ($placement === 'room')
            @if ($embeddedModuleId)
                <div class="cb-card cb-embed" data-activity="m-{{ $embeddedModuleId }}" wire:key="embed-{{ $embeddedModuleId }}">
                    <div class="cb-row" style="justify-content:space-between;">
                        <div class="cb-label">Practice from your teacher</div>
                        <button type="button" class="cb-btn" wire:click="closePractice">Close</button>
                    </div>
                    <iframe class="cb-frame" title="Practice from your teacher" src="{{ route('practice.enter', ['module' => $embeddedModuleId]) }}"></iframe>
                </div>
            @elseif (! $nudge && ! $practice && ! $question)
                <div class="cb-card cb-empty">
                    <div class="cb-label">Activities</div>
                    <p class="cb-title">Questions and practice from your teacher appear here.</p>
                </div>
            @endif
        @endif

        @php
            $classTitle = match (true) {
                $joined => 'You are in class',
                ! $canJoin => 'Class starts soon — waiting for your teacher',
                $started => 'Class is on — join now',
                default => 'Class starts at '.$startsAt,
            };
        @endphp
        @if ($placement === 'live' && $joinable)
            <div @class(['cb-card', 'is-live', 'is-not-joined' => ! $joined]) data-live-class>
                <div class="cb-row">
                    <div style="flex:1 1 160px;">
                        <div class="cb-label">Live class with {{ $name }}</div>
                        <div class="cb-title">{{ $classTitle }}</div>
                    </div>
                    @if ($canJoin)
                        <a class="cb-join" href="{{ route('class.join') }}">{{ $joined ? 'Back to class' : 'Join class' }}</a>
                    @else
                        <span class="cb-join is-locked" aria-disabled="true" data-testid="join-locked">Join class</span>
                    @endif
                </div>
            </div>
        @endif

        @if (in_array($placement, ['home', 'orders'], true))
            <div @class(['cb-card', 'is-live' => $joinable])>
                <div class="cb-row">
                    <div style="flex:1 1 160px;">
                        <div class="cb-label">Live class with {{ $name }}</div>
                        @if ($joinable)
                            <div class="cb-title">{{ $classTitle }}</div>
                        @elseif ($classToday)
                            <div class="cb-title">Next class: {{ $next }} · Join opens at {{ $joinOpensAt }}</div>
                        @else
                            <div class="cb-title">Next class: {{ $next }}</div>
                        @endif
                    </div>
                    @if ($joinable && $canJoin)
                        <a class="cb-join" href="{{ route('class.join') }}">{{ $joined ? 'Back to class' : 'Join class' }}</a>
                    @elseif ($classToday)
                        <span class="cb-join is-locked" aria-disabled="true" data-testid="join-locked" title="Join opens at {{ $joinOpensAt }}">Join class</span>
                    @endif
                </div>
                <a href="{{ route('student.homework') }}" style="display:inline-flex;align-items:center;min-height:44px;margin-top:6px;font-weight:800;color:inherit;">📚 Homework{{ $homeworkToDo ? ' · '.$homeworkToDo.' to hand in' : '' }} →</a>
            </div>
        @endif
    @endif
</div>

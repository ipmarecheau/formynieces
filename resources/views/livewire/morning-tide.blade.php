<div class="mt-root">
    <style>
        .mt-root { font-family: 'Nunito', sans-serif; max-width: 640px; margin: 0 auto; padding: 14px clamp(12px, 3.8vw, 16px) 60px; color: #e6f2fb; }
        .mt-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
        .mt-crest { width: 42px; height: 42px; display: grid; place-items: center; font-size: 1.5rem; background: radial-gradient(circle at 35% 30%, #fbe9c0, #c9791f); border-radius: 50%; border: 2px solid #7a4a1a; }
        .mt-kicker { font-family: 'Fredoka One', cursive; font-size: 1.35rem; color: #fde68a; line-height: 1; }
        .mt-sub { font-size: 0.8rem; font-weight: 800; color: #bfe6ff; text-transform: uppercase; letter-spacing: 1px; }
        .mt-card { background: rgba(12, 20, 50, 0.55); border: 1px solid rgba(255,255,255,0.14); border-radius: 16px; padding: clamp(14px, 4.4vw, 18px); }
        .mt-passage-title { font-family: 'Fredoka One', cursive; font-size: 1.3rem; color: #f8fafc; margin-bottom: 10px; }
        .mt-subject { display: inline-block; font-size: .85rem; font-weight: 800; color: #0c2440; background: #fde68a; border-radius: 999px; padding: 3px 12px; margin-bottom: 8px; }
        .mt-source { margin-top: 12px; font-size: .85rem; color: #bcd3e6; font-style: italic; }
        .mt-passage-body { font-size: 1.08rem; line-height: 1.7; color: #eaf4ff; white-space: pre-line; }
        .mt-peek { font-size: 0.98rem; line-height: 1.6; color: #dbe9f7; white-space: pre-line; background: rgba(255,255,255,0.06); border: 1px dashed rgba(255,255,255,0.25); border-radius: 12px; padding: 12px; margin-bottom: 14px; }
        .mt-q { font-family: 'Fredoka One', cursive; font-size: 1.1rem; color: #f8fafc; margin-bottom: 14px; }
        .mt-opt { display: flex; align-items: center; gap: 10px; min-height: 52px; padding: 12px 14px; margin-bottom: 8px; border-radius: 12px; background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.18); cursor: pointer; font-weight: 700; }
        @media (hover: hover) { .mt-opt:hover { background: rgba(255,255,255,0.12); } }
        .mt-write { width: 100%; min-height: 96px; border-radius: 12px; border: 1.5px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; padding: 12px; font-family: inherit; font-size: 1rem; }
        .mt-reread { min-height: 44px; margin-top: 6px; background: none; border: none; color: #bfe6ff; font-weight: 800; cursor: pointer; text-decoration: underline; font-size: 0.95rem; }
        .mt-reread[disabled] { color: rgba(191,230,255,0.4); cursor: default; text-decoration: none; }
        .mt-chip { display: block; width: 100%; text-align: left; padding: 12px 14px; margin-bottom: 8px; border-radius: 12px; cursor: pointer; background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.18); color: #eaf4ff; }
        .mt-chip.is-on { background: rgba(249,115,22,0.22); border-color: #f6b71e; }
        .mt-chip-word { font-family: 'Fredoka One', cursive; font-size: 1.05rem; color: #fde68a; }
        .mt-chip-def { font-size: 0.85rem; color: #bfe6ff; }
        .mt-word { font-family: 'Fredoka One', cursive; font-size: 1.8rem; color: #fde68a; }
        .mt-def { font-size: 1rem; color: #eaf4ff; margin: 6px 0 10px; }
        .mt-ctx { font-style: italic; color: #bfe6ff; background: rgba(255,255,255,0.06); border-left: 3px solid #fde68a; padding: 8px 12px; border-radius: 8px; }
        .mt-btn { display: inline-block; min-height: 50px; margin-top: 16px; cursor: pointer; border: none; border-radius: 999px; padding: 12px 26px; font-family: 'Fredoka One', cursive; font-size: 1rem; color: #fff7ed; background: linear-gradient(135deg, #f97316, #f6b71e); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
        .mt-btn[disabled] { opacity: 0.45; cursor: default; }
        .mt-progress { font-size: 0.8rem; font-weight: 800; color: #bfe6ff; margin-bottom: 12px; }
        .mt-steps { display: flex; align-items: center; gap: clamp(4px, 1.6vw, 8px); margin-bottom: 18px; }
        .mt-step { display: flex; align-items: center; gap: 6px; }
        .mt-step-dot { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font-size: 0.8rem; font-weight: 800; background: rgba(255,255,255,0.08); border: 1.5px solid rgba(255,255,255,0.25); color: #bfe6ff; }
        .mt-step-label { font-size: 0.82rem; font-weight: 800; color: #bfe6ff; }
        .mt-step.is-current .mt-step-dot { background: linear-gradient(135deg, #f97316, #f6b71e); border-color: transparent; color: #fff7ed; }
        .mt-step.is-current .mt-step-label { color: #fde68a; }
        .mt-step.is-done .mt-step-dot { border-color: rgba(134,239,172,0.6); color: #86efac; }
        .mt-step-bar { flex: 1; height: 2px; background: rgba(255,255,255,0.18); border-radius: 2px; min-width: 12px; }
        .mt-compass { font-family: 'Fredoka One', cursive; font-size: 3rem; color: #34d399; text-align: center; }
        .mt-done-txt { text-align: center; font-size: 1.05rem; color: #eaf4ff; margin: 8px 0 4px; }
        .mt-link { display: inline-flex; align-items: center; min-height: 44px; margin-top: 12px; color: #fde68a; font-weight: 800; text-decoration: none; }
        .mt-bd-title { font-family: 'Fredoka One', cursive; font-size: 1rem; color: #fde68a; margin: 18px 0 8px; }
        .mt-bd-row { padding: 10px 12px; border-radius: 10px; margin-bottom: 8px; background: rgba(255,255,255,0.05); border-left: 4px solid #64748b; text-align: left; }
        .mt-bd-row.is-ok { border-left-color: #34d399; }
        .mt-bd-row.is-no { border-left-color: #f6b71e; }
        .mt-bd-row.is-note { border-left-color: #60a5fa; }
        .mt-bd-q { font-weight: 800; color: #eaf4ff; margin-bottom: 4px; }
        .mt-bd-line { font-size: 0.88rem; color: #cbd9e8; }
        @media (max-width: 640px) { .mt-btn { width: 100%; } }
    </style>

    <div class="mt-head">
        <div class="mt-crest">🐢</div>
        <div>
            <div class="mt-kicker">The Morning Tide</div>
            <div class="mt-sub">Reading &amp; words</div>
        </div>
    </div>

    @include('partials.voyage-crumb')

    {{-- DR-11 — where she is in the read → questions → words ritual --}}
    @unless ($noPassage)
        @php($mtActive = ['read' => 1, 'check' => 2, 'pick' => 3, 'vocab' => 3, 'done' => 4][$phase] ?? 1)
        <div class="mt-steps" aria-label="Morning Tide progress">
            @foreach (['Reading', 'Questions', 'Words'] as $mtI => $mtLabel)
                @php($mtN = $mtI + 1)
                <div class="mt-step {{ $mtN < $mtActive ? 'is-done' : ($mtN === $mtActive ? 'is-current' : '') }}">
                    <span class="mt-step-dot">{{ $mtN < $mtActive ? '✓' : $mtN }}</span>
                    <span class="mt-step-label">{{ $mtLabel }}</span>
                </div>
                @unless ($loop->last)<span class="mt-step-bar"></span>@endunless
            @endforeach
        </div>
    @endunless

    @if ($noPassage)
        <div class="mt-card" style="text-align:center;">
            <p style="font-size:1.05rem;">Calm seas today, Captain — no new reading has washed in. Sail on! ⛵</p>
            <a href="{{ route('student.voyage') }}" class="mt-link">← Back to my Voyage</a>
        </div>

    @elseif ($phase === 'read')
        <div class="mt-card">
            @if ($passage->subject)
                <div class="mt-subject" data-testid="passage-subject">{{ \App\Models\ReadingPassage::SUBJECT_LABELS[$passage->subject] ?? ucfirst($passage->subject) }}</div>
            @endif
            <div class="mt-passage-title">{{ $passage->title }}</div>
            <div class="mt-passage-body">{{ $passage->body }}</div>
            @if ($passage->source)
                {{-- Cited, so children learn where knowledge comes from. Plain text: no link out of the app. --}}
                <p class="mt-source" data-testid="passage-source">Adapted from: {{ $passage->source }}</p>
            @endif
            <button class="mt-btn" wire:click="startCheck">I've read it →</button>
        </div>

    @elseif ($phase === 'check')
        @php($q = $questions[$qIndex] ?? null)
        <div class="mt-card">
            <div class="mt-progress">Question {{ $qIndex + 1 }} of {{ count($questions) }}</div>

            @if ($showPassage)
                <div class="mt-peek">{{ $passage->body }}</div>
            @endif

            <div class="mt-q">{{ $q['prompt'] ?? '' }}</div>

            @if (($q['type'] ?? 'mc') === 'mc')
                @foreach ($optionOrder as $i)
                    <label class="mt-opt" wire:key="q{{ $qIndex }}-o{{ $i }}">
                        <input type="radio" wire:model="currentAnswer" value="{{ $i }}" wire:key="r{{ $qIndex }}-{{ $i }}">
                        <span>{{ $q['options'][$i] }}</span>
                    </label>
                @endforeach
            @else
                <textarea class="mt-write" wire:model="currentAnswer" wire:key="written-{{ $qIndex }}" placeholder="Write your answer in your own words…"></textarea>
                <p style="font-size:0.82rem;color:#bfe6ff;margin-top:6px;">This one's writing practice — there's no wrong answer.</p>
            @endif

            <div>
                <button class="mt-reread" wire:click="reread" @disabled($rereadUsed)>
                    {{ $rereadUsed ? '✓ passage shown' : '👀 Read the passage again (once)' }}
                </button>
            </div>

            @error('currentAnswer')
                <p class="mt-need" role="alert" data-testid="tide-need-answer" style="color:#fde68a;font-weight:700;margin:10px 0 0;">{{ $message }}</p>
            @enderror

            <button class="mt-btn" wire:click="nextQuestion">
                {{ $qIndex < count($questions) - 1 ? 'Next →' : 'Save my answers →' }}
            </button>
        </div>

    @elseif ($phase === 'pick')
        @if ($message)
            <div class="mt-card mt-reply" data-testid="tide-reply">
                <div class="mt-progress">🐢 Smooth read your answers</div>
                <p>{{ $message }}</p>
            </div>
        @endif
        <div class="mt-card">
            <div class="mt-progress">Choose 2 words to master today</div>
            @foreach ($candidates as $word)
                <button class="mt-chip {{ in_array($word->id, $chosenIds, true) ? 'is-on' : '' }}"
                        wire:key="cand-{{ $word->id }}" wire:click="toggleChoose({{ $word->id }})">
                    <span class="mt-chip-word">{{ $word->word }}</span>
                    <span class="mt-chip-def"> — {{ $word->definition }}</span>
                </button>
            @endforeach
            <button class="mt-btn" wire:click="startWriting" @disabled($chosenTotal < 2)>
                Build sentences ({{ $chosenTotal }}/2) →
            </button>
        </div>

    @elseif ($phase === 'vocab')
        <div class="mt-card">
            <div class="mt-progress">Word {{ $vocabIndex + 1 }} of {{ $chosenTotal }}</div>
            <div class="mt-word">{{ $currentWord?->word }}</div>
            <div class="mt-def">{{ $currentWord?->definition }}</div>
            <div class="mt-ctx">“{{ $currentWord?->context_sentence }}”</div>

            @if ($wordStage === 'write')
                <textarea class="mt-write" style="margin-top:12px;" wire:model="currentSentence" wire:key="word-{{ $vocabIndex }}" placeholder="Now use it in a sentence of your own…"></textarea>
                <button class="mt-btn" wire:click="submitSentence">Show me examples →</button>
            @else
                <div class="mt-bd-title" style="margin-top:14px;">Ways to use “{{ $currentWord?->word }}”</div>
                @foreach ($currentExamples as $ex)
                    <div class="mt-ctx" style="margin-bottom:8px;">“{{ $ex }}”</div>
                @endforeach
                <button class="mt-btn" wire:click="continueWord">
                    {{ $vocabIndex < $chosenTotal - 1 ? 'Next word →' : 'Finish the tide →' }}
                </button>
            @endif
        </div>

    @else
        <div class="mt-card">
            @if ($score !== null)
                <div class="mt-compass" style="text-align:center;">{{ $score }}%</div>
                <p style="text-align:center;font-size:0.85rem;color:#bfe6ff;">reading comprehension</p>
            @endif
            <p class="mt-done-txt">{{ $message }}</p>

            @if ($breakdown)
                <div class="mt-bd-title">📖 Comprehension</div>
                @foreach ($breakdown['comprehension'] as $item)
                    <div class="mt-bd-row {{ $item['correct'] === true ? 'is-ok' : ($item['correct'] === false ? 'is-no' : 'is-note') }}">
                        <div class="mt-bd-q">
                            {{ $item['correct'] === true ? '✓' : ($item['correct'] === false ? '✗' : '✎') }}
                            {{ $item['prompt'] }}
                        </div>
                        @if ($item['type'] === 'mc')
                            <div class="mt-bd-line">Your answer: <b>{{ $item['yourAnswer'] }}</b></div>
                            @unless ($item['correct'])
                                <div class="mt-bd-line">Best answer: <b>{{ $item['correctAnswer'] }}</b></div>
                            @endunless
                        @else
                            <div class="mt-bd-line">You wrote: <i>“{{ $item['yourAnswer'] }}”</i></div>
                            <div class="mt-bd-line" style="color:#8fd0a8;">Kept in your diary — writing practice, not graded.</div>
                        @endif
                    </div>
                @endforeach

                @if (count($breakdown['wordUsage']))
                    <div class="mt-bd-title">🔤 Your words</div>
                    @foreach ($breakdown['wordUsage'] as $w)
                        <div class="mt-bd-row {{ $w['used'] ? 'is-ok' : 'is-note' }}">
                            <div class="mt-bd-q">{{ $w['used'] ? '✓' : '✎' }} {{ $w['word'] }}</div>
                            <div class="mt-bd-line">You wrote: <i>“{{ $w['sentence'] }}”</i></div>
                            <div class="mt-bd-line">Example: <i>“{{ $w['example'] }}”</i></div>
                        </div>
                    @endforeach
                @endif
            @endif

            <div style="text-align:center;">
                @if ($nextOrder)
                    <a href="{{ $nextOrder['url'] }}" class="mt-btn" data-testid="next-order" style="display:inline-flex;text-decoration:none;">Next: {{ $nextOrder['label'] }} →</a>
                @endif
                {{-- Journey audit: one way back (the crumb at the top), not two. --}}
            </div>
        </div>
    @endif
</div>

{{-- CL-05..09 — the teacher's live class view. Refreshes every 5 seconds. --}}
<x-filament-panels::page>
    <style>
        .lc { display: grid; gap: 18px; font-size: 14px; }
        .lc-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 14px 16px; }
        .dark .lc-card { background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.1); }
        .lc-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .lc-h { font-weight: 700; font-size: 15px; margin-bottom: 8px; }
        .lc-muted { color: #6b7280; }
        .lc-in { border: 1px solid #d1d5db; border-radius: 8px; padding: 7px 10px; min-width: 0; background: transparent; }
        .lc-btn { border-radius: 8px; padding: 7px 12px; font-weight: 600; border: 1px solid #d1d5db; background: #fff; cursor: pointer; }
        .lc-btn--go { background: #0d8796; border-color: #0d8796; color: #fff; }
        .lc-btn--warn { background: #f5b301; border-color: #f5b301; color: #2d2100; }
        .lc-tiles { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); }
        .lc-tile { border: 1px solid #e5e7eb; border-radius: 10px; padding: 10px; background: #fff; }
        .lc-tile.is-away { opacity: .55; }
        .lc-tile.is-stuck { border-color: #dc2626; background: #fef2f2; }
        .lc-tile b { display: block; }
        .lc-badge { display: inline-block; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 99px; background: #e3f3f5; color: #086773; }
        .lc-badge.red { background: #fee2e2; color: #b91c1c; }
        .lc-badge.grey { background: #f3f4f6; color: #6b7280; }
        .lc-bar { height: 8px; border-radius: 99px; background: #f3f4f6; overflow: hidden; }
        .lc-bar span { display: block; height: 100%; background: #0d8796; }
        .lc-grid2 { display: grid; gap: 18px; }
        @media (min-width: 1100px) { .lc-grid2 { grid-template-columns: 1fr 1fr; } }
    </style>

    @php
        $session = $this->classSession();
        $tiles = $this->tiles();
        $question = $this->currentQuestion();
        $tally = $this->tally();
        $names = $this->studentNames();
    @endphp

    <div class="lc" wire:poll.5s>
        <div class="lc-card lc-row">
            <select class="lc-in" wire:model.live="group" aria-label="Class">
                @foreach ($this->classOptions() as $key => $label)
                    <option value="{{ $key }}">{{ $label }}</option>
                @endforeach
            </select>
            @if ($session)
                <span class="lc-badge">{{ $session->isRunning() ? 'Running now' : 'Today' }} · {{ app(\App\Services\Classes\ClassTimetable::class)->localTime($session->starts_at) }}–{{ app(\App\Services\Classes\ClassTimetable::class)->localTime($session->ends_at) }}</span>
                <span class="lc-muted">{{ $tiles->where('joined', true)->count() }} of {{ $tiles->count() }} joined · {{ $tiles->where('stuck', true)->count() }} stuck</span>
            @else
                <span class="lc-badge grey">No class today — next class {{ $this->nextClassLabel() }}</span>
            @endif
            <span style="flex:1"></span>
            <input class="lc-in" style="width:min(320px,100%)" type="url" wire:model="meetingUrl" placeholder="Zoom meeting link" aria-label="Meeting link">
            <input class="lc-in" style="width:min(140px,100%)" type="text" wire:model="meetingPasscode" placeholder="Passcode" aria-label="Meeting passcode" autocomplete="off">
            <button type="button" class="lc-btn" wire:click="saveMeetingUrl">Save link</button>
            @error('meetingUrl') <span class="lc-muted" style="flex-basis:100%;color:#b42318;">{{ $message }}</span> @enderror
        </div>

        {{-- CL-13: cancel one class; families are told and no class pushes go out for it --}}
        <div class="lc-row" style="margin:-4px 0 14px;">
            <span class="lc-muted">Cancel a class:</span>
            <input class="lc-in" type="date" wire:model="cancelDate" aria-label="Date to cancel">
            <input class="lc-in" style="width:min(240px,100%)" type="text" wire:model="cancelReason" placeholder="Reason (optional)" aria-label="Reason">
            <button type="button" class="lc-btn" wire:click="cancelClass" wire:confirm="Cancel this class and tell every family?">Cancel class</button>
        </div>

        {{-- CL-18: the teacher's brief; CL-19: present each topic's app lesson in class --}}
        @php
            $brief = $this->brief();
        @endphp
        <details class="lc-card" @if (! $session?->isRunning()) open @endif>
            <summary class="lc-h" style="cursor:pointer;">Brief for {{ $brief['date']->setTimezone(app(\App\Services\Classes\ClassTimetable::class)->timezone())->format('l j M') }}</summary>
            @forelse ($brief['topics'] as $row)
                <div style="border-top:1px solid #e5e7eb;padding-top:10px;margin-top:10px;">
                    <div class="lc-row">
                        <b>{{ $row['topic']->module->topic }}</b>
                        <span style="flex:1"></span>
                        <a class="lc-btn lc-btn--go" href="{{ route('admin.lessons.preview', $row['topic']->syllabus_module_id) }}?present=1" target="_blank" rel="noopener">Present lesson</a>
                    </div>
                    <p><span class="lc-muted">Did the introduce step:</span> {{ $row['introduced'] ? implode(', ', $row['introduced']) : 'nobody yet' }}</p>
                    <p><span class="lc-muted">Not yet:</span> {{ $row['not_introduced'] ? implode(', ', $row['not_introduced']) : 'everyone has' }}</p>
                    <p><span class="lc-muted">Already mastered:</span> {{ $row['mastered'] ? implode(', ', $row['mastered']) : 'nobody yet' }}</p>
                    @if ($row['stuck'])
                        <p><span class="lc-badge red">Still stuck after re-teach</span> {{ implode(', ', $row['stuck']) }}</p>
                    @endif
                    @if ($row['wrong_answers'])
                        <p class="lc-muted" style="margin-top:6px;">Commonest wrong answers in the app</p>
                        <ul style="margin:2px 0 0 18px;list-style:disc;">
                            @foreach ($row['wrong_answers'] as $wrong)
                                <li>{{ \Illuminate\Support\Str::limit($wrong['prompt'], 90) }} — chose “{{ $wrong['answer'] }}” ({{ $wrong['count'] }}×){{ $wrong['misconception'] ? ' · '.$wrong['misconception'] : '' }}</li>
                            @endforeach
                        </ul>
                    @endif
                </div>
            @empty
                <p class="lc-muted">No plan topics for this class yet — build the plan in Class plans.</p>
            @endforelse
            <div style="border-top:1px solid #e5e7eb;padding-top:10px;margin-top:10px;">
                <p><span class="lc-muted">Homework not handed in:</span>
                    {{ $brief['homework_missing'] ? collect($brief['homework_missing'])->map(fn ($h) => $h['name'].' ('.$h['title'].')')->implode(', ') : 'none' }}</p>
                @if ($brief['drill_missed']->isNotEmpty())
                    <p class="lc-muted" style="margin-top:6px;">Last exam drill — weakest questions</p>
                    <ul style="margin:2px 0 0 18px;list-style:disc;">
                        @foreach ($brief['drill_missed'] as $missed)
                            <li>{{ $missed['wrong'] }} of {{ $missed['sat'] }} missed: {{ \Illuminate\Support\Str::limit($missed['question']->prompt, 90) }}</li>
                        @endforeach
                    </ul>
                @endif
            </div>
        </details>

        @if ($session)
            {{-- CL-05: the whole class on one screen --}}
            <div class="lc-card">
                <div class="lc-row" style="justify-content:space-between;margin-bottom:10px;">
                    <span class="lc-h" style="margin:0">The class</span>
                    <label class="lc-row lc-muted"><input type="checkbox" wire:model.live="stuckFirst"> Stuck children first</label>
                </div>
                <div class="lc-tiles">
                    @forelse ($tiles as $tile)
                        <div wire:key="tile-{{ $tile['id'] }}" @class(['lc-tile', 'is-away' => ! $tile['joined'], 'is-stuck' => $tile['stuck']])>
                            <b>{{ $tile['name'] }}</b>
                            @if (! $tile['joined'])
                                <span class="lc-badge grey">Not yet arrived</span>
                            @elseif ($tile['stuck'])
                                <span class="lc-badge red">Stuck · {{ $tile['stuck_reason'] }}</span>
                            @else
                                <span class="lc-badge">In class</span>
                            @endif
                            <div class="lc-muted" style="margin-top:6px;">{{ $tile['activity'] ?? 'No practice yet' }}</div>
                            @if ($tile['attempts'] > 0)
                                <div class="lc-muted">{{ $tile['correct'] }}/{{ $tile['attempts'] }} right ({{ $tile['accuracy'] }}%)</div>
                            @endif
                            @if ($tile['joined'])
                                <button type="button" class="lc-btn" style="margin-top:6px;padding:3px 8px;font-size:12px;" wire:click="nudgeStudent({{ $tile['id'] }})">Nudge</button>
                            @endif
                        </div>
                    @empty
                        <p class="lc-muted">No children are in this class yet.</p>
                    @endforelse
                </div>
            </div>

            <div class="lc-grid2">
                {{-- CL-08/09: live quiz --}}
                <div class="lc-card">
                    <p class="lc-h">Live quiz</p>
                    @if ($question)
                        <p><strong>{{ $question->prompt }}</strong></p>
                        <p class="lc-muted">{{ ucfirst($question->status) }} · {{ $tally['answered'] }} of {{ $tally['class_size'] }} answered @if ($tally['percent_correct'] !== null) · {{ $tally['percent_correct'] }}% correct @endif</p>
                        @foreach ($question->options as $i => $option)
                            @php $count = $tally['split'][$i] ?? 0; $pct = $tally['answered'] ? round($count / $tally['answered'] * 100) : 0; @endphp
                            <div style="margin:6px 0;">
                                <div class="lc-row" style="justify-content:space-between"><span>{{ $i === $question->correct_index ? '✓ ' : '' }}{{ $option }}</span><span class="lc-muted">{{ $count }}</span></div>
                                <div class="lc-bar"><span style="width: {{ $pct }}%"></span></div>
                            </div>
                        @endforeach
                        @if ($tally['not_answered'] !== [] && $question->status === 'open')
                            <p class="lc-muted" style="margin-top:8px;">Not answered yet: {{ implode(', ', $tally['not_answered']) }}</p>
                        @endif
                        <div class="lc-row" style="margin-top:10px;">
                            @if ($question->status === 'open')
                                <button type="button" class="lc-btn" wire:click="closeQuestion">Close answers</button>
                            @endif
                            @if ($question->status !== 'revealed')
                                <button type="button" class="lc-btn lc-btn--warn" wire:click="revealAnswer">Reveal answer</button>
                            @endif
                        </div>
                        <hr style="margin:14px 0;border:0;border-top:1px solid #e5e7eb;">
                    @endif

                    <div class="lc-row">
                        <input class="lc-in" type="number" wire:model="bankQuestionId" placeholder="Bank question ID" style="width:150px">
                        <input class="lc-in" type="number" wire:model="seconds" placeholder="Seconds" style="width:100px" aria-label="Time limit in seconds">
                        <button type="button" class="lc-btn lc-btn--go" wire:click="launchBankQuestion">Launch from bank</button>
                    </div>
                    <p class="lc-muted" style="margin:10px 0 4px;">…or type a quick one (tick the right answer):</p>
                    <input class="lc-in" style="width:100%" wire:model="quickPrompt" placeholder="Question">
                    {{-- CL-15: tag the topic it checks, so the answers are evidence on that topic --}}
                    <select class="lc-in" style="width:100%;margin-top:6px;" wire:model="quickModuleId" aria-label="Topic this question checks">
                        <option value="">Topic it checks (optional)</option>
                        @foreach ($this->topicOptions() as $id => $label)
                            <option value="{{ $id }}">{{ $label }}</option>
                        @endforeach
                    </select>
                    @foreach ($quickOptions as $i => $option)
                        <label class="lc-row" style="margin-top:6px;">
                            <input type="radio" wire:model="quickCorrect" value="{{ $i }}">
                            <input class="lc-in" style="flex:1" wire:model="quickOptions.{{ $i }}" placeholder="Option {{ $i + 1 }}">
                        </label>
                    @endforeach
                    <button type="button" class="lc-btn lc-btn--go" style="margin-top:8px;" wire:click="launchQuickQuestion">Launch quick question</button>
                </div>

                <div style="display:grid;gap:18px;align-content:start;">
                    {{-- CL-06: groups --}}
                    <div class="lc-card">
                        <div class="lc-row" style="justify-content:space-between;">
                            <span class="lc-h" style="margin:0">Groups</span>
                            <button type="button" class="lc-btn" wire:click="groupsFromCrews">Start from crews</button>
                            <button type="button" class="lc-btn" wire:click="suggestGroups">Split by topic</button>
                        </div>
                        @foreach ($groups as $index => $grp)
                            <div style="border-top:1px solid #e5e7eb;margin-top:10px;padding-top:10px;" wire:key="grp-{{ $index }}">
                                <div class="lc-row" style="justify-content:space-between;">
                                    <strong>{{ $grp['label'] }}</strong>
                                    @if ($groupsConfirmed)
                                        <button type="button" class="lc-btn lc-btn--go" wire:click="sendGroup({{ $index }})">Send practice</button>
                                    @endif
                                </div>
                                <div class="lc-row" style="margin-top:6px;">
                                    @foreach ($grp['student_ids'] as $sid)
                                        <span class="lc-row" style="gap:4px;">
                                            <span class="lc-badge grey">{{ $names[$sid] ?? '#'.$sid }}</span>
                                            <select class="lc-in" style="padding:2px 4px;font-size:12px;" aria-label="Move {{ $names[$sid] ?? '' }}" wire:change="moveStudent({{ $sid }}, $event.target.value)">
                                                @foreach ($groups as $to => $target)
                                                    <option value="{{ $to }}" @selected($to === $index)>{{ \Illuminate\Support\Str::limit($target['label'], 18) }}</option>
                                                @endforeach
                                            </select>
                                        </span>
                                    @endforeach
                                </div>
                            </div>
                        @endforeach
                        @if ($groups !== [] && ! $groupsConfirmed)
                            <button type="button" class="lc-btn lc-btn--warn" style="margin-top:10px;" wire:click="confirmGroups">Confirm groups</button>
                        @endif
                    </div>

                    {{-- CL-07: private nudge --}}
                    <div class="lc-card">
                        <p class="lc-h">Nudge one child</p>
                        <div class="lc-row">
                            <select class="lc-in" wire:model="nudgeStudentId" aria-label="Child">
                                <option value="">Choose a child…</option>
                                @foreach ($names as $id => $name)
                                    <option value="{{ $id }}">{{ $name }}</option>
                                @endforeach
                            </select>
                            <input class="lc-in" style="flex:1" wire:model="nudgeBody" placeholder="Try drawing it as a bar model first">
                            <button type="button" class="lc-btn lc-btn--go" wire:click="sendNudge">Send privately</button>
                        </div>
                    </div>

                    {{-- CL-11: what families who missed class are told --}}
                    <div class="lc-card">
                        <p class="lc-h">Covered tonight</p>
                        <textarea class="lc-in" style="width:100%" rows="2" wire:model="covered" placeholder="Equivalent fractions and comparing fractions"></textarea>
                        <button type="button" class="lc-btn" style="margin-top:6px;" wire:click="saveCovered">Save</button>
                    </div>
                </div>
            </div>
        @endif
    </div>
</x-filament-panels::page>

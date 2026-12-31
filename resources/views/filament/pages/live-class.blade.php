{{-- CL-05..09 — the teacher's live class view. Refreshes every 5 seconds.
     TD-10 — phone-first: a Now card with one big Start button, the class as avatar chips, a nudge
     composer that rises as a sheet on a phone, and the rare settings (Zoom link, cancel) last. --}}
<x-filament-panels::page>
    @php
        $timetable = app(\App\Services\Classes\ClassTimetable::class);
        $session = $this->classSession();
        $tiles = $this->tiles();
        $question = $this->currentQuestion();
        $tally = $this->tally();
        $names = $this->studentNames();
        $brief = $this->brief();
        $joinedCount = $tiles->where('joined', true)->count();
        $stuckCount = $tiles->where('stuck', true)->count();
    @endphp

    <div class="ss-stack lc" wire:poll.5s>
        {{-- Now / next class --}}
        <section @class(['ss-now', 'is-live' => $session?->isRunning()]) data-testid="lc-now">
            <div class="ss-now-top">
                <label class="ss-field">
                    <span class="ss-field-label">Class</span>
                    <select class="ss-input ss-input--on-sea" wire:model.live="group" aria-label="Class">
                        @foreach ($this->classOptions() as $key => $label)
                            <option value="{{ $key }}">{{ $label }}</option>
                        @endforeach
                    </select>
                </label>
                @if ($session)
                    <span class="ss-next-eyebrow">
                        @if ($session->isRunning())<span class="ss-dot"></span> Running now @else Today @endif
                        · {{ $timetable->localTime($session->starts_at) }}–{{ $timetable->localTime($session->ends_at) }}
                    </span>
                @else
                    <span class="ss-next-eyebrow">No class today — next class {{ $this->nextClassLabel() }}</span>
                @endif
            </div>

            @if ($session)
                <div class="ss-now-stats">
                    <span class="ss-now-stat"><strong>{{ $joinedCount }} of {{ $tiles->count() }} joined</strong></span>
                    <span @class(['ss-now-stat', 'is-alert' => $stuckCount > 0])><strong>{{ $stuckCount }}</strong> stuck</span>
                </div>
            @endif

            <div class="ss-now-acts">
                @if (filled($meetingUrl))
                    <a href="{{ $meetingUrl }}" target="_blank" rel="noopener" class="ss-btn ss-btn--amber ss-btn--big">Start in Zoom</a>
                @else
                    <a href="#lc-zoom" class="ss-btn ss-btn--ghost">Add the Zoom link</a>
                @endif
            </div>
        </section>

        @if ($session)
            {{-- CL-05: the whole class, as avatar chips --}}
            <section class="ss-card">
                <div class="ss-card-head">
                    <h3 class="ss-card-title">The class</h3>
                    <label class="ss-toggle"><input type="checkbox" wire:model.live="stuckFirst"> Stuck first</label>
                </div>
                <div class="lc-roster">
                    @forelse ($tiles as $tile)
                        <div wire:key="tile-{{ $tile['id'] }}" @class(['lc-kid', 'is-away' => ! $tile['joined'], 'is-stuck' => $tile['stuck']])>
                            <span class="ss-avatar" aria-hidden="true">{{ mb_strtoupper(mb_substr($tile['name'], 0, 1)) }}</span>
                            <span class="lc-kid-body">
                                <b>{{ $tile['name'] }}</b>
                                @if (! $tile['joined'])
                                    <span class="ss-badge">Not yet arrived</span>
                                @elseif ($tile['stuck'])
                                    <span class="ss-badge ss-badge--danger">Stuck · {{ $tile['stuck_reason'] }}</span>
                                @else
                                    <span class="ss-badge ss-badge--good">In class</span>
                                @endif
                                <span class="ss-muted lc-kid-doing">{{ $tile['activity'] ?? 'No practice yet' }}@if ($tile['attempts'] > 0) · {{ $tile['correct'] }}/{{ $tile['attempts'] }} right @endif</span>
                            </span>
                            @if ($tile['joined'])
                                <button type="button" class="ss-btn ss-btn--line lc-kid-nudge" wire:click="nudgeStudent({{ $tile['id'] }})" aria-label="Nudge {{ $tile['name'] }}">Nudge</button>
                            @endif
                        </div>
                    @empty
                        <p class="ss-muted">No children are in this class yet.</p>
                    @endforelse
                </div>
            </section>
        @endif

        {{-- CL-18/19: the teacher's brief; open before class, folded during it --}}
        <section class="ss-card" x-data="{ open: @js(! $session?->isRunning()) }">
            <button type="button" class="ss-fold" x-on:click="open = ! open" x-bind:aria-expanded="open">
                <span class="ss-card-title">Brief for {{ $brief['date']->setTimezone($timetable->timezone())->format('l j M') }}</span>
                <span class="ss-fold-icon" x-bind:class="open && 'is-open'" aria-hidden="true"></span>
            </button>
            <div x-show="open" x-cloak>
                @forelse ($brief['topics'] as $row)
                    <div class="lc-topic">
                        <div class="ss-card-head">
                            <b>{{ $row['topic']->module->topic }}</b>
                            <a class="ss-btn ss-btn--sea" href="{{ route('admin.lessons.preview', $row['topic']->syllabus_module_id) }}?present=1" target="_blank" rel="noopener">Present lesson</a>
                        </div>
                        <p><span class="ss-muted">Did the introduce step:</span> {{ $row['introduced'] ? implode(', ', $row['introduced']) : 'nobody yet' }}</p>
                        <p><span class="ss-muted">Not yet:</span> {{ $row['not_introduced'] ? implode(', ', $row['not_introduced']) : 'everyone has' }}</p>
                        <p><span class="ss-muted">Already mastered:</span> {{ $row['mastered'] ? implode(', ', $row['mastered']) : 'nobody yet' }}</p>
                        @if ($row['stuck'])
                            <p><span class="ss-badge ss-badge--danger">Still stuck after re-teach</span> {{ implode(', ', $row['stuck']) }}</p>
                        @endif
                        @if ($row['wrong_answers'])
                            <p class="ss-muted">Commonest wrong answers in the app</p>
                            <ul class="lc-list">
                                @foreach ($row['wrong_answers'] as $wrong)
                                    <li>{{ \Illuminate\Support\Str::limit($wrong['prompt'], 90) }} — chose “{{ $wrong['answer'] }}” ({{ $wrong['count'] }}×){{ $wrong['misconception'] ? ' · '.$wrong['misconception'] : '' }}</li>
                                @endforeach
                            </ul>
                        @endif
                    </div>
                @empty
                    <p class="ss-muted">No plan topics yet — build the plan in Class plans.</p>
                @endforelse
                <div class="lc-topic">
                    <p><span class="ss-muted">Homework not handed in:</span>
                        {{ $brief['homework_missing'] ? collect($brief['homework_missing'])->map(fn ($h) => $h['name'].' ('.$h['title'].')')->implode(', ') : 'none' }}</p>
                    @if ($brief['drill_missed']->isNotEmpty())
                        <p class="ss-muted">Last exam drill — weakest questions</p>
                        <ul class="lc-list">
                            @foreach ($brief['drill_missed'] as $missed)
                                <li>{{ $missed['wrong'] }} of {{ $missed['sat'] }} missed: {{ \Illuminate\Support\Str::limit($missed['question']->prompt, 90) }}</li>
                            @endforeach
                        </ul>
                    @endif
                </div>
            </div>
        </section>

        @if ($session)
            <div class="lc-grid2">
                {{-- CL-08/09: live quiz --}}
                <section class="ss-card">
                    <h3 class="ss-card-title">Live quiz</h3>
                    @if ($question)
                        <p><strong>{{ $question->prompt }}</strong></p>
                        <p class="ss-muted">{{ ucfirst($question->status) }} · {{ $tally['answered'] }} of {{ $tally['class_size'] }} answered @if ($tally['percent_correct'] !== null) · {{ $tally['percent_correct'] }}% correct @endif</p>
                        @foreach ($question->options as $i => $option)
                            @php $count = $tally['split'][$i] ?? 0; $pct = $tally['answered'] ? round($count / $tally['answered'] * 100) : 0; @endphp
                            <div class="lc-option">
                                <div class="ss-card-head"><span>{{ $i === $question->correct_index ? '✓ ' : '' }}{{ $option }}</span><span class="ss-muted">{{ $count }}</span></div>
                                <div class="lc-bar"><span style="width: {{ $pct }}%"></span></div>
                            </div>
                        @endforeach
                        @if ($tally['not_answered'] !== [] && $question->status === 'open')
                            <p class="ss-muted">Not answered yet: {{ implode(', ', $tally['not_answered']) }}</p>
                        @endif
                        <div class="ss-btn-row">
                            @if ($question->status === 'open')
                                <button type="button" class="ss-btn ss-btn--line" wire:click="closeQuestion">Close answers</button>
                            @endif
                            @if ($question->status !== 'revealed')
                                <button type="button" class="ss-btn ss-btn--amber" wire:click="revealAnswer">Reveal answer</button>
                            @endif
                        </div>
                        <hr class="lc-rule">
                    @endif

                    <div class="ss-btn-row">
                        <input class="ss-input lc-narrow" type="number" wire:model="bankQuestionId" placeholder="Bank question ID" aria-label="Bank question ID">
                        <input class="ss-input lc-narrow" type="number" wire:model="seconds" placeholder="Seconds" aria-label="Time limit in seconds">
                        <button type="button" class="ss-btn ss-btn--sea" wire:click="launchBankQuestion">Launch from bank</button>
                    </div>
                    <p class="ss-muted lc-gap">…or type a quick one (tick the right answer):</p>
                    <input class="ss-input lc-full" wire:model="quickPrompt" placeholder="Question" aria-label="Question">
                    {{-- CL-15: tag the topic it checks, so the answers are evidence on that topic --}}
                    <select class="ss-input lc-full" wire:model="quickModuleId" aria-label="Topic this question checks">
                        <option value="">Topic it checks (optional)</option>
                        @foreach ($this->topicOptions() as $id => $label)
                            <option value="{{ $id }}">{{ $label }}</option>
                        @endforeach
                    </select>
                    @foreach ($quickOptions as $i => $option)
                        <label class="lc-choice">
                            <input type="radio" wire:model="quickCorrect" value="{{ $i }}" aria-label="Option {{ $i + 1 }} is right">
                            <input class="ss-input" wire:model="quickOptions.{{ $i }}" placeholder="Option {{ $i + 1 }}" aria-label="Option {{ $i + 1 }}">
                        </label>
                    @endforeach
                    <button type="button" class="ss-btn ss-btn--sea lc-full" wire:click="launchQuickQuestion">Launch quick question</button>
                </section>

                <div class="ss-stack">
                    {{-- CL-06: groups --}}
                    <section class="ss-card">
                        <div class="ss-card-head">
                            <h3 class="ss-card-title">Groups</h3>
                            <span class="ss-btn-row">
                                <button type="button" class="ss-btn ss-btn--line" wire:click="groupsFromCrews">From crews</button>
                                <button type="button" class="ss-btn ss-btn--line" wire:click="suggestGroups">Split by topic</button>
                            </span>
                        </div>
                        @foreach ($groups as $index => $grp)
                            <div class="lc-topic" wire:key="grp-{{ $index }}">
                                <div class="ss-card-head">
                                    <strong>{{ $grp['label'] }}</strong>
                                    @if ($groupsConfirmed)
                                        <button type="button" class="ss-btn ss-btn--sea" wire:click="sendGroup({{ $index }})">Send practice</button>
                                    @endif
                                </div>
                                <div class="ss-chips">
                                    @foreach ($grp['student_ids'] as $sid)
                                        <span class="lc-member">
                                            <span class="ss-badge">{{ $names[$sid] ?? '#'.$sid }}</span>
                                            <select class="ss-input lc-move" aria-label="Move {{ $names[$sid] ?? '' }}" wire:change="moveStudent({{ $sid }}, $event.target.value)">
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
                            <button type="button" class="ss-btn ss-btn--amber lc-full" wire:click="confirmGroups">Confirm groups</button>
                        @endif
                    </section>

                    {{-- CL-07: private nudge — a composer that rises as a sheet on a phone --}}
                    <section @class(['ss-card', 'lc-sheet', 'is-open' => $nudgeStudentId]) data-testid="lc-nudge">
                        <div class="ss-card-head">
                            <h3 class="ss-card-title">Nudge one child</h3>
                            @if ($nudgeStudentId)
                                <button type="button" class="ss-btn ss-btn--line" wire:click="$set('nudgeStudentId', null)">Close</button>
                            @endif
                        </div>
                        <select class="ss-input lc-full" wire:model.live="nudgeStudentId" aria-label="Child">
                            <option value="">Choose a child…</option>
                            @foreach ($names as $id => $name)
                                <option value="{{ $id }}">{{ $name }}</option>
                            @endforeach
                        </select>
                        <textarea class="ss-input lc-full" rows="2" wire:model="nudgeBody" placeholder="A private hint, just for them" aria-label="Your nudge"></textarea>
                        <button type="button" class="ss-btn ss-btn--sea lc-full" wire:click="sendNudge">Send privately</button>
                    </section>

                    {{-- CL-11: what families who missed class are told --}}
                    <section class="ss-card">
                        <h3 class="ss-card-title">Covered tonight</h3>
                        <textarea class="ss-input lc-full" rows="2" wire:model="covered" placeholder="Topics you taught" aria-label="Covered tonight"></textarea>
                        <button type="button" class="ss-btn ss-btn--line" wire:click="saveCovered">Save</button>
                    </section>
                </div>
            </div>
        @endif

        {{-- ZM-07: the class's Zoom link --}}
        <section class="ss-card" id="lc-zoom">
            <h3 class="ss-card-title">Zoom link</h3>
            <div class="ss-btn-row">
                <input class="ss-input lc-grow" type="url" wire:model="meetingUrl" placeholder="Zoom meeting link" aria-label="Meeting link">
                <input class="ss-input lc-narrow" type="text" wire:model="meetingPasscode" placeholder="Passcode" aria-label="Meeting passcode" autocomplete="off">
                <button type="button" class="ss-btn ss-btn--sea" wire:click="saveMeetingUrl">Save link</button>
            </div>
            @error('meetingUrl') <p class="ss-error">{{ $message }}</p> @enderror
        </section>

        {{-- CL-13: cancel one class; families are told and no class pushes go out for it --}}
        <section class="ss-card ss-card--danger">
            <h3 class="ss-card-title">Cancel a class</h3>
            <p class="ss-muted">Every family in the class is told.</p>
            <div class="ss-btn-row">
                <input class="ss-input" type="date" wire:model="cancelDate" aria-label="Date to cancel">
                <input class="ss-input lc-grow" type="text" wire:model="cancelReason" placeholder="Reason (optional)" aria-label="Reason">
                <button type="button" class="ss-btn ss-btn--danger" wire:click="cancelClass" wire:confirm="Cancel this class and tell every family?">Cancel class</button>
            </div>
        </section>
    </div>
</x-filament-panels::page>

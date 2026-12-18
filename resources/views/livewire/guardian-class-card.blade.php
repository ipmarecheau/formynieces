{{-- CL-01/03/04/10/11 + HW-03/06/08 — the live class and homework, in the parent app (PH-01 Class tab). --}}
<div id="class">
    <style>
        .gcc-sec { border-top:1px solid var(--line,#e7ddcd); margin-top:14px; padding-top:14px; }
        .gcc-days { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
        .gcc-days span { font-size:14px; font-weight:800; padding:5px 11px; border-radius:99px; background:var(--teal-tint,#e6f3f4); color:var(--teal-deep,#0a5c68); }
        .gcc-line { display:flex; justify-content:space-between; align-items:baseline; gap:12px; padding:9px 0; font-size:16px; }
        .gcc-line + .gcc-line { border-top:1px dashed var(--line,#e7ddcd); }
        .gcc-pill { flex:none; font-size:13px; font-weight:800; padding:4px 10px; border-radius:99px; background:#eef2f5; color:#33475a; }
        .gcc-pill.missing { background:#fdecea; color:#a3190f; }
        .gcc-pill.marked { background:var(--good-tint,#e4f4ec); color:var(--good,#17784f); }
        .gcc-steps { font-size:14px; color:var(--ink-faint,#566b80); text-align:right; }
    </style>

    <section class="g-card" aria-labelledby="gcc-h">
        @if (! $group)
            <h2 id="gcc-h">Not in a live class yet</h2>
            <p class="g-muted">Set {{ $first }}'s SEA year in Settings → Children's details and we'll place them in the right class.</p>
            <a href="{{ route('guardian.family') }}#child-{{ $student->id }}-target_sea_year" class="g-btn g-btn-out" style="margin-top:12px;">Set the SEA year</a>
        @else
            <p class="g-label">Live class</p>
            <h2 id="gcc-h">{{ $name }}</h2>
            <p class="g-p">{{ $times }} · Trinidad &amp; Tobago time · next class {{ $next }}</p>
            <div class="gcc-days">@foreach ($days as $day)<span>{{ $day }}</span>@endforeach</div>

            @if ($teacherNote)
                {{-- CP-08: the teacher's weekly note sits on top --}}
                <div class="gcc-sec">
                    <p class="g-label">Teacher's note · week of {{ $teacherNote->week_start->format('j M') }}</p>
                    <p class="g-p">{{ $teacherNote->body }}</p>
                </div>
            @endif

            @if ($tonight !== false)
                <div class="gcc-sec">
                    <p class="g-label">Tonight</p>
                    <p class="g-p">{{ $tonight ? $first.' joined at '.$tonight->joined_at->setTimezone($tz)->format('g:i a').'.' : $first.' hasn\'t joined tonight\'s class yet.' }}</p>
                </div>
            @endif

            @if ($last)
                <div class="gcc-sec">
                    <p class="g-label">Last class · {{ $last->starts_at->setTimezone($tz)->format('l j M') }}</p>
                    <p class="g-p">{{ $lastAttended ? 'Joined.' : 'Didn\'t join this class.' }} @if ($last->covered) Covered: {{ $last->covered }}. @endif</p>
                    @if (! $lastAttended && $lastTopics)
                        <p class="g-muted">To catch up: {{ implode(', ', $lastTopics) }} — it's waiting in {{ $first }}'s app.</p>
                    @endif
                </div>
            @endif

            @if ($topicLines->isNotEmpty())
                {{-- CP-07: one line per plan topic --}}
                <div class="gcc-sec">
                    <p class="g-label">Class topics</p>
                    @foreach ($topicLines as $line)
                        <div class="gcc-line">
                            <span>{{ $line['topic'] }} <span class="g-muted">· {{ $line['class_date']->format('D j M') }}</span></span>
                            <span class="gcc-steps">
                                {{ $line['introduced'] ? '✓ introduced' : '○ introduced' }} ·
                                {{ $line['clarified'] ? '✓ in class' : '○ in class' }} ·
                                {{ $line['tested'] ? '✓ tested' : '○ tested' }} ·
                                {{ $line['mastered'] ? '✓ mastered' : '○ mastered' }}{{ $line['homework'] ? ' · homework '.$line['homework'] : '' }}
                            </span>
                        </div>
                    @endforeach
                </div>
            @endif

            @if ($grades->isNotEmpty())
                <div class="gcc-sec">
                    <p class="g-label">Grades</p>
                    @foreach ($grades as $grade)
                        <div class="gcc-line"><span>{{ $grade['title'] }} · {{ \Carbon\Carbon::parse($grade['date'])->format('j M') }}</span><span class="gcc-pill marked">{{ $grade['grade'] }}</span></div>
                    @endforeach
                </div>
            @endif

            @if ($weekQuiz['total'] > 0)
                <div class="gcc-sec">
                    <p class="g-label">Class quizzes this week</p>
                    <p class="g-p">{{ $weekQuiz['right'] }} of {{ $weekQuiz['total'] }} right</p>
                </div>
            @endif

            <div class="gcc-sec">
                <p class="g-label">Homework</p>
                @forelse ($homework as $submission)
                    @php $status = $submission->status(); @endphp
                    <div class="gcc-line">
                        <span>{{ $submission->assignment->title }} <span class="g-muted">· due {{ $submission->assignment->due_on->format('D j M') }}{{ $submission->marked_at ? ' · mark '.$submission->mark : '' }}</span></span>
                        <span @class(['gcc-pill', 'missing' => $status === 'missing', 'marked' => $status === 'marked'])>{{ \App\Models\HomeworkSubmission::statusLabel($status) }}</span>
                    </div>
                @empty
                    <p class="g-muted">No homework set yet.</p>
                @endforelse
            </div>
        @endif
    </section>

    {{-- Audit r2 N12: one Homework block, then papers — everyday things above the set-once switches. --}}
    <section class="g-card" aria-label="Practice at home" style="padding-top:6px; padding-bottom:6px;">
        <a href="{{ route('guardian.homework', $student) }}" class="g-row">
            <x-guardian.icon name="pen" />
            <span class="g-row-t">Homework<span class="g-row-s">Hand in pages for {{ $first }}, see marks</span></span>
            <x-guardian.icon name="chevron" :size="18" />
        </a>
        <a href="{{ route('guardian.past-papers', $student) }}" class="g-row">
            <x-guardian.icon name="paper" />
            <span class="g-row-t">Practice papers<span class="g-row-s">Print a paper for the table, then review it together</span></span>
            <x-guardian.icon name="chevron" :size="18" />
        </a>
    </section>

    @if ($group)
        {{-- XP-13 / CW-04 / CL-11: the family's class switches, each a real switch with its state. --}}
        <section class="g-card" aria-labelledby="gcc-sw">
            <h2 id="gcc-sw">Class settings</h2>
            <div class="g-switch">
                <span class="g-switch-t" id="sw-boards">Weekly XP boards<small>{{ $first }} appears by nickname only</small></span>
                <button type="button" class="g-toggle" role="switch" aria-labelledby="sw-boards" aria-checked="{{ $student->leaderboard_opt_out ? 'false' : 'true' }}" wire:click="toggleLeaderboard"></button>
            </div>
            <div class="g-switch">
                <span class="g-switch-t" id="sw-chat">Crew chat<small>3–8 pm, screened; the teacher sees every message</small></span>
                <button type="button" class="g-toggle" role="switch" aria-labelledby="sw-chat" aria-checked="{{ $student->crew_chat_opt_out ? 'false' : 'true' }}" wire:click="toggleCrewChat"></button>
            </div>
            <div class="g-switch">
                <span class="g-switch-t" id="sw-remind">Class reminders<small>On this phone and {{ $first }}'s device</small></span>
                <button type="button" class="g-toggle" role="switch" aria-labelledby="sw-remind" aria-checked="{{ $remindersOn ? 'true' : 'false' }}" wire:click="toggleReminders"></button>
            </div>
        </section>
    @endif
</div>

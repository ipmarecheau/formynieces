{{-- CL-01/03/04/10/11 + HW-03/06/08 — the live class and homework, in the parent app. --}}
<div id="class" class="gcc">
    <style>
        .gcc { background: #fff; border: 1px solid #e6e1d7; border-radius: 16px; padding: 16px 18px; margin-bottom: 16px; }
        .gcc h2 { font-size: 1.05rem; font-weight: 800; margin: 0 0 2px; }
        .gcc-muted { color: #56697a; font-size: .92rem; }
        .gcc-sec { border-top: 1px solid #efeae0; margin-top: 12px; padding-top: 12px; }
        .gcc-label { font-size: .72rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #0d8796; }
        .gcc-days { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
        .gcc-days span { font-size: .8rem; font-weight: 800; padding: 4px 10px; border-radius: 99px; background: #e3f3f5; color: #086773; }
        .gcc-hw { display: flex; justify-content: space-between; gap: 10px; padding: 8px 0; }
        .gcc-hw + .gcc-hw { border-top: 1px dashed #efeae0; }
        .gcc-pill { flex: none; font-size: .75rem; font-weight: 800; padding: 4px 9px; border-radius: 99px; background: #eef2f5; color: #3a4c5a; }
        .gcc-pill.missing { background: #fdecea; color: #b42318; }
        .gcc-pill.marked { background: #e6f6ee; color: #067647; }
        .gcc-link { display: inline-flex; align-items: center; min-height: 44px; color: #086773; font-weight: 800; text-decoration: none; }
        .gcc-toggle { min-height: 44px; border-radius: 12px; border: 1px solid #e6e1d7; background: #fff; padding: 0 14px; font-weight: 700; cursor: pointer; }
    </style>

    <p class="gcc-label">Live class</p>
    @if (! $group)
        <h2>Not in a live class yet</h2>
        <p class="gcc-muted">Set {{ $student->name }}'s SEA year in Family and we'll place them in the right class.</p>
    @else
        <h2>{{ $name }}</h2>
        <p class="gcc-muted">{{ $times }} · Trinidad &amp; Tobago time · next class {{ $next }}</p>
        <div class="gcc-days">@foreach ($days as $day)<span>{{ $day }}</span>@endforeach</div>

        @if ($teacherNote)
            {{-- CP-08: the teacher's weekly note sits on top --}}
            <div class="gcc-sec">
                <p class="gcc-label">Teacher's note · week of {{ $teacherNote->week_start->format('j M') }}</p>
                <p>{{ $teacherNote->body }}</p>
            </div>
        @endif

        @if ($topicLines->isNotEmpty())
            {{-- CP-07: one line per plan topic --}}
            <div class="gcc-sec">
                <p class="gcc-label">Topics</p>
                @foreach ($topicLines as $line)
                    <div class="gcc-hw">
                        <span>{{ $line['topic'] }} <span class="gcc-muted">· class {{ $line['class_date']->format('D j M') }}</span></span>
                        <span class="gcc-muted" style="text-align:right;">
                            {{ $line['introduced'] ? '✓ introduced' : '○ introduced' }} ·
                            {{ $line['clarified'] ? '✓ in class' : '○ in class' }} ·
                            {{ $line['tested'] ? '✓ tested' : '○ tested' }} ·
                            {{ $line['mastered'] ? '✓ mastered' : '○ mastered' }}{{ $line['homework'] ? ' · homework '.$line['homework'] : '' }}
                        </span>
                    </div>
                @endforeach
            </div>
        @endif

        @if ($tonight !== false)
            <div class="gcc-sec">
                <p class="gcc-label">Tonight</p>
                <p>{{ $tonight ? $student->name.' joined at '.$tonight->joined_at->setTimezone($tz)->format('g:i a').'.' : $student->name.' hasn\'t joined tonight\'s class yet.' }}</p>
            </div>
        @endif

        @if ($last)
            <div class="gcc-sec">
                <p class="gcc-label">Last class · {{ $last->starts_at->setTimezone($tz)->format('l j M') }}</p>
                <p>{{ $lastAttended ? 'Attended.' : 'Missed.' }} @if ($last->covered) Covered: {{ $last->covered }}. @endif</p>
                @if (! $lastAttended && $lastTopics)
                    <p class="gcc-muted">To catch up: {{ implode(', ', $lastTopics) }} — it's waiting in {{ explode(' ', trim($student->name))[0] }}'s app.</p>
                @endif
            </div>
        @endif

        @if ($grades->isNotEmpty())
            <div class="gcc-sec">
                <p class="gcc-label">Grades</p>
                @foreach ($grades as $grade)
                    <div class="gcc-hw"><span>{{ $grade['title'] }} · {{ \Carbon\Carbon::parse($grade['date'])->format('j M') }}</span><span class="gcc-pill marked">{{ $grade['grade'] }}</span></div>
                @endforeach
            </div>
        @endif

        @if ($weekQuiz['total'] > 0)
            <div class="gcc-sec">
                <p class="gcc-label">Class quizzes this week</p>
                <p>{{ $weekQuiz['right'] }} of {{ $weekQuiz['total'] }} right</p>
            </div>
        @endif

        <div class="gcc-sec">
            <p class="gcc-label">Homework</p>
            @forelse ($homework as $submission)
                @php $status = $submission->status(); @endphp
                <div class="gcc-hw">
                    <span>{{ $submission->assignment->title }} <span class="gcc-muted">· due {{ $submission->assignment->due_on->format('D j M') }}{{ $submission->marked_at ? ' · mark '.$submission->mark : '' }}</span></span>
                    <span @class(['gcc-pill', 'missing' => $status === 'missing', 'marked' => $status === 'marked'])>{{ \App\Models\HomeworkSubmission::statusLabel($status) }}</span>
                </div>
            @empty
                <p class="gcc-muted">No homework set yet.</p>
            @endforelse
            <a class="gcc-link" href="{{ route('guardian.homework', $student) }}">Open homework — upload or see marks →</a>
        </div>

        {{-- XP-13 / CR-04: the family's switches for the weekly boards and crew chat --}}
        <div class="gcc-sec" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="gcc-muted">{{ $student->name }} on the class's weekly XP boards (nickname only)</span>
            <button type="button" class="gcc-toggle" wire:click="toggleLeaderboard">{{ $student->leaderboard_opt_out ? 'Off — turn on' : 'On — turn off' }}</button>
        </div>
        <div class="gcc-sec" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="gcc-muted">Crew chat (3–8 pm, screened, the teacher sees every message)</span>
            <button type="button" class="gcc-toggle" wire:click="toggleCrewChat">{{ $student->crew_chat_opt_out ? 'Off — turn on' : 'On — turn off' }}</button>
        </div>
        <div class="gcc-sec" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="gcc-muted">Class reminders on this phone and {{ $student->name }}'s device</span>
            <button type="button" class="gcc-toggle" wire:click="toggleReminders">{{ $remindersOn ? 'On — turn off' : 'Off — turn on' }}</button>
        </div>
    @endif
</div>

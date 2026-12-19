<div @if ($report && $report['has_evidence']) wire:init="loadAiSummary" @endif>
    <style>
        /* Audit r2 redesign — Home is the 10-second daily check-in: a Today card (status, the week strip,
           one action), then a short list of single-line rows. A new child gets the next step, not zeros. */
        .t-hero { position:relative; overflow:hidden; border-radius:22px; padding:20px 20px 22px; margin-bottom:14px; background:var(--sea-deep); color:#fff; }
        .t-hero.tone-good { background:#0f5f40; }
        .t-hero.tone-warn { background:#7a3d0a; }
        .t-hero.tone-rest { background:#33475a; }
        .t-kicker { display:flex; align-items:center; justify-content:space-between; gap:10px; font-size:15px; font-weight:800; color:rgba(255,255,255,.88); margin:0 0 10px; }
        .t-title { font-size:clamp(26px,7vw,36px); line-height:1.1; color:#fff; margin:0 0 8px; max-width:22ch; }
        .t-detail { font-size:16px; line-height:1.5; color:rgba(255,255,255,.94); margin:0 0 16px; max-width:60ch; }
        .t-week { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:4px; margin:0 0 18px; max-width:360px; list-style:none; }
        .t-week li { display:flex; flex-direction:column; align-items:center; gap:4px; font-size:13px; font-weight:800; color:rgba(255,255,255,.8); }
        .t-day { width:34px; height:34px; border-radius:50%; border:2px solid rgba(255,255,255,.35); display:flex; align-items:center; justify-content:center; color:var(--amber-ink); }
        .t-day.on { background:var(--amber); border-color:var(--amber); }
        .t-day.today { border-color:#fff; border-width:3px; }
        .t-day.future { border-style:dashed; border-color:rgba(255,255,255,.25); }
        .t-meta { font-size:14px; color:rgba(255,255,255,.82); margin:14px 0 0; }

        .t-steps { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin:0 0 14px; list-style:none; }
        .t-steps li { display:flex; align-items:center; gap:10px; min-height:56px; padding:10px 12px; border-radius:14px; background:var(--paper-2); border:1px solid var(--line); font-size:15px; font-weight:800; color:var(--ink-faint); }
        .t-steps li.now { border:2px solid var(--sea); color:var(--ink); }
        .t-steps .n { width:28px; height:28px; border-radius:50%; flex:none; display:flex; align-items:center; justify-content:center; background:var(--paper); color:var(--ink-soft); font-size:14px; }
        .t-steps li.now .n { background:var(--sea); color:#fff; }
        .t-steps small { display:block; font-size:13px; font-weight:700; color:var(--ink-faint); }

        .t-list { padding:4px 18px; }
        .t-list .g-row { min-height:60px; }
        .t-list .g-row .g-ic:last-child { color:var(--ink-faint); }
        .t-live { display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:800; color:#fff; background:var(--danger); border-radius:999px; padding:2px 9px; margin-left:6px; vertical-align:2px; }

        .t-grid { display:grid; grid-template-columns:minmax(0,1.2fr) minmax(0,1fr); gap:14px; align-items:start; }
        @media (max-width:900px) { .t-grid { grid-template-columns:minmax(0,1fr); } }
        .t-topic { display:flex; align-items:center; gap:10px; padding:10px 0; border-top:1px solid var(--line); font-size:16px; color:var(--ink); }
        .t-tick { width:24px; height:24px; border-radius:50%; flex:none; border:2px solid #93a3b3; display:flex; align-items:center; justify-content:center; color:#fff; }
        .t-tick.done { background:var(--good); border-color:var(--good); }
        .t-topic .s { margin-left:auto; font-size:14px; font-weight:700; color:var(--ink-faint); flex:none; }
        .t-topic.done .t { color:var(--ink-faint); }
        .t-bar { display:block; height:10px; border-radius:999px; background:var(--paper); overflow:hidden; margin:10px 0 6px; }
        .t-bar i { display:block; height:100%; background:var(--sea); border-radius:999px; }
        .t-big { font-family:'Fredoka','Nunito',sans-serif; font-weight:600; font-size:30px; color:var(--ink); line-height:1.1; }
        .t-quote { border-left:3px solid var(--line); padding-left:12px; margin-top:8px; font-size:15px; color:var(--ink-soft); line-height:1.5; }
        .t-recon { border:2px solid var(--amber); background:var(--amber-tint); border-radius:18px; padding:18px 20px; margin-bottom:14px; }
        .t-recon h2 { font-size:20px; margin:0 0 6px; }
        .t-recon p { font-size:16px; color:var(--ink-soft); margin:0 0 14px; line-height:1.5; }
        .t-empty { text-align:center; padding:40px 22px; }
    </style>

    @if ($students->isEmpty())
        {{-- GO-18: a verified guardian with no child adds the first one from Home. --}}
        <h1 class="g-page-h">Welcome aboard</h1>
        <p class="g-page-sub">Add your child to start their SEA preparation.</p>
        <div class="g-card t-empty">
            <h2>Add your first child</h2>
            <p class="g-p" style="max-width:440px; margin:6px auto 18px;">It takes a minute. You'll get their login straight away.</p>
            <a href="{{ route('child.setup') }}" class="g-btn"><x-guardian.icon name="plus" /> Add child</a>
        </div>
    @else
        @php
            $name = $report['first_name'];
            $tone = match ($report['stage']) {
                'on_track' => 'good',
                'slightly_behind', 'behind' => 'warn',
                'paused', 'exam_passed' => 'rest',
                default => 'calm',
            };
            $action = $report['action'];
            $week = $report['week'];
            $mastery = $report['mastery'];
            $isNew = in_array($report['stage'], ['not_signed_in', 'getting_started'], true);
        @endphp

        @if ($flash)
            <div class="g-flash" role="status">{{ $flash }}</div>
        @endif

        {{-- GD-10: a pending reconciliation is surfaced for decision — for the child on screen. --}}
        @if ($reconciliationPending)
            <section class="t-recon" aria-labelledby="recon-h">
                <h2 id="recon-h">A quick decision for {{ $name }}'s plan</h2>
                <p>
                    You told us {{ $name }} finds <strong>{{ implode(', ', $clearedStrands) }}</strong> hard, but the placement check
                    found {{ $name }} already handles {{ count($clearedStrands) === 1 ? 'it' : 'them' }} well.
                    {{ $name }}'s map waits until you choose. You can't change this later.
                </p>
                <div class="g-btns">
                    <button type="button" class="g-btn" wire:click="proceedWithDiagnostic"
                            wire:confirm="Follow the placement check for {{ $name }}? Those areas will be treated as already known. This can't be undone.">Follow the placement check</button>
                    <button type="button" class="g-btn g-btn-out" wire:click="keepWeakAreas"
                            wire:confirm="Keep the areas you named for {{ $name }}? They stay in the plan. This can't be undone.">Keep the areas I named</button>
                </div>
            </section>
        @endif

        {{-- The Today card: who, how they're doing, the week at a glance, one action. --}}
        <section class="t-hero tone-{{ $tone }}" aria-labelledby="hero-h">
            <p class="t-kicker"><span>{{ $name }} · {{ now()->format('l j M') }}</span></p>
            <h1 class="t-title" id="hero-h">{{ $report['headline'] }}</h1>
            <p class="t-detail">{{ $report['detail'] }}</p>
            @unless ($isNew)
                <ul class="t-week" aria-label="{{ $week['days_active'] }} of 7 days active this week">
                    @foreach ($week['strip'] as $day)
                        <li>
                            <span @class(['t-day', 'on' => $day['active'], 'today' => $day['today'], 'future' => $day['future']])
                                  title="{{ $day['label'] }}{{ $day['active'] ? ' · practised' : '' }}">@if ($day['active'])<x-guardian.icon name="check" :size="16" />@endif</span>
                            <span aria-hidden="true">{{ $day['letter'] }}</span>
                        </li>
                    @endforeach
                </ul>
            @endunless
            @if ($action)
                @switch($action['kind'])
                    @case('resume')
                        <button type="button" class="g-btn g-btn-light" wire:click="resumeJourney">{{ $action['label'] }}</button>
                        @break
                    @case('login')
                        <a href="#login" class="g-btn g-btn-light">{{ $action['label'] }}</a>
                        @break
                    @case('family')
                        {{-- Audit r2 N9: straight to the SEA year field, focused. --}}
                        <a href="{{ route('guardian.family') }}#child-{{ $child->id }}-target_sea_year" class="g-btn g-btn-light">{{ $action['label'] }}</a>
                        @break
                    @default
                        <a href="{{ route('guardian.progress') }}" class="g-btn g-btn-light">{{ $action['label'] }} <x-guardian.icon name="arrow" :size="18" /></a>
                @endswitch
            @endif
            @if ($report['updated_at'] && ! $isNew)
                <p class="t-meta">Plan checked {{ $report['updated_at']->format('j M') }} · rechecked every week</p>
            @endif
        </section>

        @if ($isNew)
            {{-- Audit r2 N5: a new child's Home is the next step — two steps, then the login — never a block of zeros. --}}
            <ol class="t-steps" aria-label="Getting started">
                <li @class(['now' => $report['stage'] === 'not_signed_in'])><span class="n">1</span><span>Sign in<small>{{ $report['stage'] === 'not_signed_in' ? 'Next' : 'Done' }}</small></span></li>
                <li @class(['now' => $report['stage'] === 'getting_started'])><span class="n">2</span><span>Placement check<small>20 minutes</small></span></li>
            </ol>

            <div id="login" style="scroll-margin-top:80px; margin-bottom:14px;">
                <livewire:child-login-card :child-id="$child->id" :key="'clc-'.$child->id" />
            </div>

            @if ($classLine || ($report['exam']['label'] && ! $report['exam']['passed']))
                <section class="g-card t-list" aria-label="Coming up">
                    @if ($classLine)
                        <a href="{{ route('guardian.class') }}" class="g-row">
                            <x-guardian.icon name="class" />
                            <span class="g-row-t">Live class<span class="g-row-s">{{ $classLine['line'] }}</span></span>
                            <x-guardian.icon name="chevron" :size="18" />
                        </a>
                    @endif
                    @if ($report['exam']['label'] && ! $report['exam']['passed'])
                        <div class="g-row">
                            <x-guardian.icon name="calendar" />
                            <span class="g-row-t">SEA exam<span class="g-row-s">{{ $report['exam']['label'] }} · in {{ $report['exam']['days'] }} days</span></span>
                        </div>
                    @endif
                </section>
            @endif
        @else
            {{-- Today: one line each, every one tappable to where it lives. --}}
            <section class="g-card t-list" aria-label="Today">
                @if ($classLine)
                    <a href="{{ route('guardian.class') }}" class="g-row">
                        <x-guardian.icon name="class" />
                        <span class="g-row-t">Live class @if ($classLine['live'])<span class="t-live">On now</span>@endif<span class="g-row-s">{{ $classLine['line'] }}</span></span>
                        <x-guardian.icon name="chevron" :size="18" />
                    </a>
                @endif
                @if ($report['next_topic'])
                    <a href="{{ route('guardian.progress') }}" class="g-row">
                        <x-guardian.icon name="target" />
                        <span class="g-row-t">Next topic<span class="g-row-s">{{ $report['next_topic'] }}</span></span>
                        <x-guardian.icon name="chevron" :size="18" />
                    </a>
                @endif
                @if ($report['writing'])
                    <a href="#writing-h" class="g-row">
                        <x-guardian.icon name="pen" />
                        <span class="g-row-t">Writing<span class="g-row-s">Averaging {{ $report['writing']['average'] }} out of 10 · latest {{ $report['writing']['latest_at']->format('j M') }}</span></span>
                        <x-guardian.icon name="chevron" :size="18" />
                    </a>
                @endif
                @if ($report['exam']['label'] && ! $report['exam']['passed'])
                    <div class="g-row">
                        <x-guardian.icon name="calendar" />
                        <span class="g-row-t">SEA exam<span class="g-row-s">{{ $report['exam']['label'] }} · in {{ $report['exam']['days'] }} days</span></span>
                    </div>
                @endif
            </section>

            <div class="t-grid">
                <div>
                    <section class="g-card" aria-labelledby="week-h">
                        <h2 id="week-h">This week</h2>
                        <p class="g-muted" style="margin-bottom:8px;">
                            @if ($week['questions'] > 0)
                                {{ $week['days_active'] }} of 7 days active · {{ $week['questions'] }} {{ $week['questions'] === 1 ? 'question' : 'questions' }} · {{ $week['correct_pct'] }}% right
                            @else
                                0 of 7 days active · no practice yet this week.
                            @endif
                        </p>
                        @if ($week['topics_total'] === 0)
                            <p class="g-muted">No topics set for this week yet. New topics arrive each Sunday once the plan is running.</p>
                        @else
                            <p class="g-label">Topics · {{ $week['topics_done'] === $week['topics_total'] ? 'all done' : $week['topics_done'].' of '.$week['topics_total'].' done' }}</p>
                            @foreach ($week['topics'] as $topic)
                                <div class="t-topic {{ $topic['done'] ? 'done' : '' }}">
                                    <span class="t-tick {{ $topic['done'] ? 'done' : '' }}">@if ($topic['done'])<x-guardian.icon name="check" :size="14" />@endif</span>
                                    <span class="t">{{ $topic['topic'] }}</span>
                                    <span class="s">{{ $topic['done'] ? 'Done' : $topic['subject'] }}</span>
                                </div>
                            @endforeach
                        @endif
                    </section>

                    @if ($report['has_evidence'])
                        <section class="g-card" aria-labelledby="brief-h">
                            <h2 id="brief-h">This week in brief</h2>
                            <p class="g-muted" style="margin-bottom:8px;">A short note written from {{ $name }}'s activity.</p>
                            <div class="g-p" style="color:var(--ink);" wire:loading.remove wire:target="loadAiSummary">
                                @if ($aiSummaryLoaded){{ $aiSummary ?: 'No note this week.' }}@endif
                            </div>
                            <p class="g-muted" wire:loading wire:target="loadAiSummary">Reading {{ $name }}'s week…</p>
                        </section>
                    @endif
                </div>

                <div>
                    <section class="g-card" aria-label="Topics mastered">
                        <a href="{{ route('guardian.progress') }}" style="display:block; text-decoration:none; color:inherit;">
                            <span class="g-label" style="display:block;">Topics mastered</span>
                            <span class="t-big">{{ $mastery['mastered'] }} <span style="font-size:18px; color:var(--ink-faint);">of {{ $mastery['total'] }}</span></span>
                            <span class="t-bar"><i style="width:{{ $mastery['total'] > 0 ? round($mastery['mastered'] / $mastery['total'] * 100) : 0 }}%"></i></span>
                            <span class="g-row-s">{{ $mastery['working'] }} working on · {{ $mastery['checking'] }} being checked · <span style="color:var(--sea-deep); font-weight:800;">see all</span></span>
                        </a>
                    </section>

                    @if ($examTrend)
                        {{-- HM-01/02: exam-style questions, measured against her own start — never a predicted SEA score. --}}
                        <section class="g-card" aria-labelledby="exam-h" data-testid="exam-trend">
                            <h2 id="exam-h">Exam-style practice questions</h2>
                            @if ($examTrend['trend'] === 'not_enough')
                                <p class="g-muted">{{ $examTrend['answers'] }} of {{ \App\Services\Practice\HonestProgress::WINDOW * 2 }} answers so far. Each daily mission mixes in two exam-style practice questions from topics {{ $name }} has learned, with no help. After about a month of missions we can show a fair comparison with where {{ $name }} started — fewer answers than that would mostly show chance.</p>
                            @else
                                {{-- Audit v2 #8: a range, not a single number, and Medium/Tricky weighted alike. --}}
                                <p class="g-p" style="color:var(--ink);">First {{ \App\Services\Practice\HonestProgress::WINDOW }}: <b>{{ $examTrend['baseline'] }}%</b> right · Latest {{ \App\Services\Practice\HonestProgress::WINDOW }}: <b>about {{ $examTrend['recent_low'] }}–{{ $examTrend['recent_high'] }}%</b> right</p>
                                <p class="g-muted">
                                    @if ($examTrend['trend'] === 'up')
                                        Up on where {{ $name }} started.
                                    @elseif ($examTrend['trend'] === 'down')
                                        Down on where {{ $name }} started. This happens, and it is worth knowing: the daily re-checks will bring weak topics back, and a word of encouragement helps.
                                    @else
                                        About level with where {{ $name }} started — no clear change yet on exam-style questions. Practice alone isn't moving this, so it is worth a look at which topics are being missed.
                                    @endif
                                    Compared with {{ $name }}'s own start, on practice questions written in an exam style — not real SEA papers, and not a predicted SEA score.
                                </p>
                            @endif
                        </section>
                    @endif

                    @if ($report['writing'])
                        @php $writing = $report['writing']; @endphp
                        <section class="g-card" aria-labelledby="writing-h" style="scroll-margin-top:80px;">
                            <h2 id="writing-h">Writing</h2>
                            <p class="g-p">Latest essay {{ $writing['latest_at']->format('j M') }} · averaging {{ $writing['average'] }} out of 10</p>
                            @if ($writing['did_well'] || $writing['try_next'])
                                <p class="g-label" style="margin:12px 0 0;">What the marker told {{ $name }}</p>
                                @if ($writing['did_well'])<p class="t-quote">“{{ implode(' ', $writing['did_well']) }}”</p>@endif
                                @if ($writing['try_next'])<p class="t-quote"><strong>Next time:</strong> “{{ $writing['try_next'] }}”</p>@endif
                            @endif
                        </section>
                    @endif
                </div>
            </div>
        @endif

        {{-- Phase 2: the skippable "finish your profile" prompt — about the child on screen (audit r2 N3). --}}
        <livewire:family-profile-wizard :child-id="$child->id" :key="'fpw-'.$child->id" />
    @endif
</div>

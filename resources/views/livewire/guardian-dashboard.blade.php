<div @if ($report && $report['has_evidence']) wire:init="loadAiSummary" @endif>
    <style>
        /* PH-01 Home — one hero, then single lines. */
        .h-hero { position:relative; overflow:hidden; border-radius:22px; padding:24px 22px 22px; margin-bottom:14px; background:var(--teal-deep); color:#fff; }
        .h-hero.tone-good { background:#145f43; }
        .h-hero.tone-warn { background:#7a3d0a; }
        .h-hero.tone-calm { background:var(--teal-deep); }
        .h-hero.tone-rest { background:#33475a; }
        .h-hero::after { content:''; position:absolute; right:-60px; bottom:-90px; width:260px; height:260px; border-radius:50%; background:rgba(255,255,255,.07); pointer-events:none; }
        .h-kicker { display:flex; align-items:center; gap:8px; font-size:15px; font-weight:800; color:rgba(255,255,255,.86); margin:0 0 10px; }
        .h-dot { width:10px; height:10px; border-radius:50%; background:#fff; flex:none; }
        .h-title { font-size:clamp(28px,7vw,40px); line-height:1.08; color:#fff; margin:0 0 10px; max-width:20ch; }
        .h-detail { font-size:17px; line-height:1.5; color:rgba(255,255,255,.94); margin:0 0 18px; max-width:60ch; position:relative; z-index:1; }
        .h-hero .g-btn { position:relative; z-index:1; }
        .h-meta { font-size:14px; color:rgba(255,255,255,.8); margin:14px 0 0; position:relative; z-index:1; }

        .h-grid { display:grid; grid-template-columns:minmax(0,1.25fr) minmax(0,1fr); gap:14px; align-items:start; }
        @media (max-width:900px) { .h-grid { grid-template-columns:minmax(0,1fr); } }

        .h-stats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin:4px 0 16px; }
        .h-stat { background:var(--paper); border-radius:14px; padding:12px; }
        .h-stat b { display:block; font-family:'Fredoka',sans-serif; font-weight:600; font-size:26px; line-height:1.1; color:var(--ink); }
        .h-stat span { font-size:14px; font-weight:700; color:var(--ink-faint); }
        .h-topic { display:flex; align-items:center; gap:10px; padding:9px 0; border-top:1px solid var(--line); font-size:16px; color:var(--ink); }
        .h-tick { width:24px; height:24px; border-radius:50%; flex:none; border:2px solid #b9ad9a; display:flex; align-items:center; justify-content:center; color:#fff; }
        .h-tick.done { background:var(--good); border-color:var(--good); }
        .h-topic .s { margin-left:auto; font-size:14px; font-weight:700; color:var(--ink-faint); flex:none; }
        .h-topic.done .t { color:var(--ink-faint); }
        .h-bar { height:10px; border-radius:999px; background:var(--paper); overflow:hidden; margin:10px 0 6px; }
        .h-bar i { display:block; height:100%; background:var(--teal); border-radius:999px; }
        .h-big { font-family:'Fredoka',sans-serif; font-weight:600; font-size:30px; color:var(--ink); line-height:1.1; }
        .h-quote { border-left:3px solid var(--line); padding-left:12px; margin-top:8px; font-size:15px; color:var(--ink-soft); line-height:1.5; }
        .h-ai { font-size:16px; line-height:1.6; color:var(--ink); }
        .h-recon { border:2px solid var(--amber); background:var(--amber-tint); border-radius:18px; padding:18px 20px; margin-bottom:14px; }
        .h-recon h2 { font-size:20px; margin:0 0 6px; }
        .h-recon p { font-size:16px; color:var(--ink-soft); margin:0 0 14px; line-height:1.5; }
        .h-empty { text-align:center; padding:40px 22px; }
    </style>

    @if ($students->isEmpty())
        {{-- GO-18: a verified guardian with no child adds the first one from Home. --}}
        <h1 class="g-page-h">Welcome aboard</h1>
        <p class="g-page-sub">Add your child to start their SEA preparation.</p>
        <div class="g-card h-empty">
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
        @endphp

        @if ($flash)
            <div class="g-flash" role="status">{{ $flash }}</div>
        @endif

        {{-- GD-10: a pending reconciliation is surfaced for decision — for the child on screen. --}}
        @if ($reconciliationPending)
            <section class="h-recon" aria-labelledby="recon-h">
                <h2 id="recon-h">A quick decision for {{ $child->name }}'s plan</h2>
                <p>
                    You told us {{ $name }} finds <strong>{{ implode(', ', $clearedStrands) }}</strong> hard, but the placement check
                    found {{ $name }} already handles {{ count($clearedStrands) === 1 ? 'it' : 'them' }} well.
                    {{ $name }}'s map waits until you choose. You can't change this later.
                </p>
                <div class="g-btns">
                    <button type="button" class="g-btn" wire:click="proceedWithDiagnostic"
                            wire:confirm="Follow the placement check for {{ $child->name }}? Those areas will be treated as already known. This can't be undone.">Follow the placement check</button>
                    <button type="button" class="g-btn g-btn-out" wire:click="keepWeakAreas"
                            wire:confirm="Keep the areas you named for {{ $child->name }}? They stay in the plan. This can't be undone.">Keep the areas I named</button>
                </div>
            </section>
        @endif

        {{-- The five-second answer: one sentence, one supporting line, one action. --}}
        <section class="h-hero tone-{{ $tone }}" aria-labelledby="hero-h">
            <p class="h-kicker"><span class="h-dot" aria-hidden="true"></span>{{ $child->name }} · week of {{ now()->startOfWeek()->format('j M') }}</p>
            <h1 class="h-title" id="hero-h">{{ $report['headline'] }}</h1>
            <p class="h-detail">{{ $report['detail'] }}</p>
            @if ($action)
                @switch($action['kind'])
                    @case('resume')
                        <button type="button" class="g-btn" wire:click="resumeJourney">{{ $action['label'] }}</button>
                        @break
                    @case('login')
                        <a href="#login" class="g-btn">{{ $action['label'] }}</a>
                        @break
                    @case('family')
                        <a href="{{ route('guardian.family') }}" class="g-btn">{{ $action['label'] }}</a>
                        @break
                    @default
                        <a href="{{ route('guardian.progress') }}" class="g-btn">{{ $action['label'] }} <x-guardian.icon name="arrow" :size="18" /></a>
                @endswitch
            @endif
            @if ($report['updated_at'])
                <p class="h-meta">Plan checked {{ $report['updated_at']->format('j M') }} · rechecked every week</p>
            @endif
        </section>

        <div class="h-grid">
            <div>
                {{-- This week: proof of effort, then the week's topics with an honest state. --}}
                <section class="g-card" aria-labelledby="week-h">
                    <h2 id="week-h">This week</h2>
                    <div class="h-stats">
                        <div class="h-stat"><b>{{ $week['days_active'] }}<span style="font-size:16px;">/7</span></b><span>days active</span></div>
                        <div class="h-stat"><b>{{ $week['questions'] }}</b><span>questions</span></div>
                        <div class="h-stat"><b>{{ $week['correct_pct'] !== null ? $week['correct_pct'].'%' : '—' }}</b><span>right</span></div>
                    </div>
                    @if ($week['topics_total'] === 0)
                        <p class="g-muted">No topics set for this week yet. New topics arrive each Sunday once the plan is running.</p>
                    @else
                        <p class="g-label">
                            Topics · {{ $week['topics_done'] === $week['topics_total'] ? 'all done' : $week['topics_done'].' of '.$week['topics_total'].' done' }}
                        </p>
                        @foreach ($week['topics'] as $topic)
                            <div class="h-topic {{ $topic['done'] ? 'done' : '' }}">
                                <span class="h-tick {{ $topic['done'] ? 'done' : '' }}">@if ($topic['done'])<x-guardian.icon name="check" :size="14" />@endif</span>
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
                        <div class="h-ai" wire:loading.remove wire:target="loadAiSummary">
                            @if ($aiSummaryLoaded){{ $aiSummary ?: 'No note this week.' }}@endif
                        </div>
                        <p class="g-muted" wire:loading wire:target="loadAiSummary">Reading {{ $name }}'s week…</p>
                    </section>
                @endif
            </div>

            <div>
                <section class="g-card" aria-label="At a glance">
                    <a href="{{ route('guardian.progress') }}" class="g-row" style="display:block;">
                        <span class="g-label" style="display:block;">Topics mastered</span>
                        <span class="h-big">{{ $mastery['mastered'] }} <span style="font-size:18px; color:var(--ink-faint);">of {{ $mastery['total'] }}</span></span>
                        <span class="h-bar" style="display:block;"><i style="width:{{ $mastery['total'] > 0 ? round($mastery['mastered'] / $mastery['total'] * 100) : 0 }}%"></i></span>
                        <span class="g-row-s">{{ $mastery['working'] }} working on · {{ $mastery['checking'] }} being checked · see all</span>
                    </a>
                    @if ($report['next_topic'] && ! in_array($report['stage'], ['not_signed_in', 'getting_started'], true))
                        <div class="g-row">
                            <x-guardian.icon name="target" />
                            <span class="g-row-t">Next topic<span class="g-row-s">{{ $report['next_topic'] }}</span></span>
                        </div>
                    @endif
                    @if ($classLine)
                        <a href="{{ route('guardian.class') }}" class="g-row">
                            <x-guardian.icon name="class" />
                            <span class="g-row-t">Live class<span class="g-row-s">{{ $classLine }}</span></span>
                            <x-guardian.icon name="arrow" :size="18" />
                        </a>
                    @endif
                    @if ($report['exam']['label'] && ! $report['exam']['passed'])
                        <div class="g-row">
                            <x-guardian.icon name="paper" />
                            <span class="g-row-t">SEA exam<span class="g-row-s">{{ $report['exam']['label'] }} · in {{ $report['exam']['days'] }} days</span></span>
                        </div>
                    @endif
                </section>

                @if ($report['writing'])
                    @php $writing = $report['writing']; @endphp
                    <section class="g-card" aria-labelledby="writing-h">
                        <h2 id="writing-h">Writing</h2>
                        <p class="g-p">Latest essay {{ $writing['latest_at']->format('j M') }} · averaging {{ $writing['average'] }} out of 10</p>
                        @if ($writing['did_well'] || $writing['try_next'])
                            <p class="g-label" style="margin:12px 0 0;">What the marker told {{ $name }}</p>
                            @if ($writing['did_well'])<p class="h-quote">“{{ implode(' ', $writing['did_well']) }}”</p>@endif
                            @if ($writing['try_next'])<p class="h-quote"><strong>Next time:</strong> “{{ $writing['try_next'] }}”</p>@endif
                        @endif
                    </section>
                @endif
            </div>
        </div>

        {{-- The login card leads while signing in is the next step; otherwise it lives in Settings → logins. --}}
        @if (in_array($report['stage'], ['not_signed_in', 'getting_started'], true))
            <div id="login" style="scroll-margin-top:80px;">
                <livewire:child-login-card :child-id="$child->id" :key="'clc-'.$child->id" />
            </div>
        @endif

        {{-- Phase 2: the skippable "finish your profile" prompt — shown once, dismissible. --}}
        <livewire:family-profile-wizard :key="'fpw-'.$child->id" />
    @endif
</div>

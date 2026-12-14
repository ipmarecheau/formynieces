<div class="co-root" wire:key="captains-orders">
    {{-- Rustic voyage sidebar. Emoji stand in for art Isaac will supply:
         🐢 Smooth · 📜 scroll · ⚓/🌬️/🛟/🏝️ reward tokens. Swap for real assets later. --}}
    <style>
        .co-root { font-family: 'Nunito', sans-serif; }

        @keyframes co-unroll { from { transform: scaleY(.22); opacity: 0; } to { transform: scaleY(1); opacity: 1; } }
        @keyframes co-rail-in { from { opacity: 0; transform: translateX(-14px); } to { opacity: 1; transform: none; } }

        /* Collapsed rail — a rolled scroll pinned to the mast */
        .co-rail {
            position: fixed; left: 0; top: 84px; z-index: 40;
            display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
            width: 72px; min-height: 240px; padding: 18px 8px; cursor: pointer;
            background: linear-gradient(180deg, #6b4a2b, #4a3119);
            border: 2px solid #3a2712; border-left: none;
            border-radius: 0 16px 16px 0;
            box-shadow: 3px 4px 12px rgba(0,0,0,0.45);
            color: #f0e0bd;
            animation: co-rail-in .26s ease-out;
        }
        @media (hover: hover) { .co-rail:hover { background: linear-gradient(180deg, #7a5730, #533722); } }
        .co-rail-ico { font-size: 1.7rem; }
        .co-rail-label {
            font-family: 'Fredoka One', cursive; font-size: 0.82rem; line-height: 1.05;
            text-align: center;
        }
        .co-rail-arrow { font-size: 1.15rem; color: #f6b71e; line-height: 1; }

        /* Expanded parchment panel in a wood frame */
        .co-panel {
            position: fixed; left: 0; top: 88px; z-index: 40;
            width: min(320px, 86vw);
        }
        /* Arrow marker on the side of the scroll — collapse toward the edge */
        .co-edge-toggle {
            position: absolute; top: 60px; right: -18px; z-index: 41;
            width: 22px; height: 60px; cursor: pointer;
            display: grid; place-items: center;
            background: linear-gradient(180deg, #6b4a2b, #4a3119);
            color: #f6b71e; border: 2px solid #3a2712; border-left: none;
            border-radius: 0 10px 10px 0; font-size: 1rem; font-weight: 900;
            box-shadow: 2px 2px 6px rgba(0,0,0,0.35);
        }
        @media (hover: hover) { .co-edge-toggle:hover { background: linear-gradient(180deg, #7a5730, #533722); } }
        .co-frame {
            max-height: calc(100vh - 120px); overflow-y: auto;
            transform-origin: top center;
            animation: co-unroll .34s cubic-bezier(.2,.85,.25,1);
            background:
                repeating-linear-gradient(90deg, transparent 0 6px, rgba(90,61,33,0.06) 6px 7px),
                linear-gradient(160deg, #f4e8c8 0%, #ecdcb0 55%, #e3cf9c 100%);
            border: 6px solid #5a3d21;
            border-radius: 4px 14px 14px 4px;
            box-shadow: 4px 6px 18px rgba(0,0,0,0.45), inset 0 0 34px rgba(120,84,40,0.28);
            color: #3d2b16;
            padding: 0 0 14px;
        }
        .co-frame::before {
            content: ""; display: block; height: 5px;
            background: repeating-linear-gradient(45deg, #b98a4b 0 6px, #8a6531 6px 12px);
        }

        @media (prefers-reduced-motion: reduce) {
            .co-frame, .co-rail { animation: none; }
        }

        /* CO-15: every 30 minutes (and right after Smooth's briefing) the orders glow and wiggle. */
        .co-attn { animation: coAttn 1.2s ease-in-out 4 !important; position: relative; z-index: 5; }
        @keyframes coAttn {
            0%, 100% { box-shadow: 0 0 0 0 rgba(253,230,138,0); transform: none; }
            25% { box-shadow: 0 0 0 6px rgba(253,230,138,0.9), 0 0 28px 8px rgba(246,183,30,0.7); transform: rotate(-2deg) scale(1.04); }
            50% { box-shadow: 0 0 0 3px rgba(253,230,138,0.6), 0 0 18px 4px rgba(246,183,30,0.5); transform: rotate(2deg) scale(1.04); }
            75% { box-shadow: 0 0 0 6px rgba(253,230,138,0.9), 0 0 28px 8px rgba(246,183,30,0.7); transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
            .co-attn { animation: none !important; box-shadow: 0 0 0 4px #fde68a !important; }
        }

        .co-head { display: flex; align-items: center; gap: 10px; padding: 12px 12px 8px; }
        .co-crest {
            width: 40px; height: 40px; flex: none;
            display: grid; place-items: center; font-size: 1.4rem;
            background: radial-gradient(circle at 35% 30%, #fbe9c0, #c9791f);
            border: 2px solid #7a4a1a; border-radius: 50%;
            box-shadow: inset 0 -2px 6px rgba(0,0,0,0.25);
        }
        .co-title-main { font-family: 'Fredoka One', cursive; font-size: 1.15rem; color: #4a3119; line-height: 1; }
        .co-title-sub { font-size: 0.72rem; font-weight: 800; color: #8a6531; text-transform: uppercase; letter-spacing: 1px; }

        .co-tabs { display: flex; gap: 3px; padding: 4px 10px 10px; }
        .co-tab {
            flex: 1; cursor: pointer; padding: 6px 3px;
            font-family: 'Fredoka One', cursive; font-size: 0.72rem;
            color: #7a5a2e; background: rgba(90,61,33,0.08);
            border: 1.5px solid #b98a4b; border-radius: 7px;
        }
        .co-tab.is-on { color: #f4e8c8; background: linear-gradient(135deg, #6b4a2b, #8a6531); }

        .co-body { padding: 0 14px 64px; } /* journey audit: room under the last order for the Help button */
        .co-lead { font-size: 0.86rem; font-weight: 700; margin: 2px 0 10px; }

        /* Weekly mission block */
        .co-week { margin: 2px 0 12px; padding: 10px 11px; border-radius: 9px; background: rgba(201,121,31,0.12); border: 1.5px solid #c9a35a; }
        .co-week-title { font-family: 'Fredoka One', cursive; font-size: 0.9rem; color: #7a4a1a; }
        .co-week-prog { font-size: 0.8rem; font-weight: 800; color: #6b4a2b; margin-top: 2px; }
        .co-week-bar { margin-top: 7px; height: 9px; border-radius: 999px; background: rgba(90,61,33,0.18); overflow: hidden; border: 1px solid #b98a4b; }
        .co-week-bar span { display: block; height: 100%; background: linear-gradient(90deg, #2f7d5b, #57b98a); }

        /* Checklist */
        .co-checklist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; }
        .co-duty { display: flex; align-items: center; gap: 9px; padding: 8px 10px; border-radius: 9px; background: rgba(255,255,255,0.4); border: 1.5px dashed #b98a4b; font-size: 0.86rem; font-weight: 700; }
        .co-duty.is-done { background: rgba(52,125,91,0.16); border-style: solid; border-color: #2f7d5b; color: #245c43; }
        .co-check { width: 20px; height: 20px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: 0.8rem; font-weight: 900; border: 2px solid #b98a4b; color: #2f7d5b; }
        .co-duty.is-done .co-check { background: #2f7d5b; color: #fff; border-color: #2f7d5b; }
        .co-duty-label { flex: 1; }
        .co-tasks-head { font-family: 'Fredoka One', cursive; font-size: 0.82rem; color: #7a4a1a; margin: 14px 0 7px; }
        .co-duty-note { font-size: 0.68rem; font-weight: 800; color: #8a6531; text-transform: uppercase; }
        .co-duty-do { cursor: pointer; border: none; border-radius: 6px; padding: 3px 8px; font-size: 0.68rem; font-weight: 800; color: #f4e8c8; background: #6b4a2b; }

        .co-gate { margin: 12px 0 0; padding: 9px 10px; font-size: 0.8rem; font-weight: 700; background: rgba(201,121,31,0.16); border-left: 4px solid #c9791f; border-radius: 6px; color: #7a4a1a; }
        .co-ring { margin-left: auto; flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center;
            background: conic-gradient(#2f7d5b calc(var(--p) * 1%), rgba(107,74,43,0.18) 0); }
        .co-ring span { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: #f4e8c8;
            font-family: 'Fredoka One', cursive; font-size: 0.85rem; color: #6b4a2b; }
        .co-ring.is-full span { color: #2f7d5b; }
        .co-duty-hint { display: block; font-size: 0.72rem; font-weight: 700; color: #8a6531; }
        .co-alldone { margin: 12px 0 0; font-family: 'Fredoka One', cursive; color: #2f7d5b; text-align: center; }
        .co-review { margin: 12px 0 0; width: 100%; cursor: pointer; background: none; border: 1.5px solid #b98a4b; border-radius: 8px; padding: 7px; font-weight: 800; color: #7a5a2e; }

        /* Rest day */
        .co-rest { text-align: center; padding: 14px 6px; }
        .co-rest-ico { font-size: 2.2rem; }
        .co-rest-txt { font-size: 0.9rem; font-weight: 700; margin: 8px 0 0; }

        /* Journal */
        .co-streak-hero { text-align: center; padding: 8px 0 12px; }
        .co-streak-num { font-family: 'Fredoka One', cursive; font-size: 2.6rem; color: #c9791f; line-height: 1; }
        .co-streak-cap { font-size: 0.78rem; font-weight: 800; color: #7a5a2e; text-transform: uppercase; letter-spacing: 1px; }
        .co-substreaks { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        .co-substreaks li { display: flex; justify-content: space-between; align-items: center; padding: 6px 9px; border-radius: 7px; background: rgba(255,255,255,0.4); border: 1px solid #d9c396; font-size: 0.8rem; font-weight: 700; }
        .co-sub-num { font-family: 'Fredoka One', cursive; color: #8a6531; }
        .co-miles { display: flex; gap: 6px; margin-top: 14px; }
        .co-mile { flex: 1; text-align: center; padding: 7px 4px; border-radius: 8px; border: 1.5px dashed #b98a4b; font-weight: 800; color: #8a6531; font-size: 0.66rem; }
        .co-mile.is-hit { border-style: solid; background: rgba(201,121,31,0.16); color: #7a4a1a; }
        .co-mile-n { font-family: 'Fredoka One', cursive; font-size: 1.05rem; display: block; }

        /* Logs */
        .co-logs { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .co-logs li { display: flex; align-items: center; justify-content: space-between; padding: 7px 10px; border-radius: 7px; background: rgba(255,255,255,0.4); border: 1px solid #d9c396; font-size: 0.8rem; font-weight: 700; }
        .co-log-date { color: #4a3119; }
        .co-log-badge { font-size: 0.66rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; }
        .co-log-done { background: rgba(52,125,91,0.2); color: #245c43; }
        .co-log-rest { background: rgba(90,61,33,0.14); color: #7a5a2e; }
        .co-log-open { background: rgba(158,59,35,0.14); color: #9e3b23; }
        .co-log-some { background: rgba(246,183,30,0.2); color: #7a5200; }
        .co-empty { font-size: 0.82rem; color: #7a5a2e; text-align: center; padding: 14px 4px; }

        @media (max-width: 640px) {
            /* CO-12: a bottom sheet so the sea stays in view above the brief, never a full-screen cover. */
            .co-panel { top: auto; bottom: 0; left: 0; right: 0; width: auto; }
            .co-frame {
                max-height: 56vh; max-height: 56dvh; overscroll-behavior: contain;
                border-radius: 16px 16px 0 0; border-left: none; border-right: none; border-bottom: none;
                padding-bottom: calc(20px + env(safe-area-inset-bottom));
            }
            /* The heading and tabs stay put while the orders scroll under them. */
            .co-head { padding-right: 68px; }
            .co-tabs { position: sticky; top: 0; z-index: 2; background: #efdfb6; padding: 6px 12px 8px; }
            .co-edge-toggle {
                top: 12px; right: 10px; width: 44px; height: 44px; font-size: 1.1rem;
                border-radius: 12px; border-left: 2px solid #3a2712; transform: rotate(-90deg);
            }
            .co-rail {
                top: auto; bottom: 0; left: 12px; min-height: 52px; width: auto; flex-direction: row; gap: 8px;
                padding: 8px 16px calc(8px + env(safe-area-inset-bottom)); border-left: 2px solid #3a2712; border-bottom: none;
                border-radius: 16px 16px 0 0; animation: none;
            }
            .co-rail-label br { display: none; }
            .co-rail-label { font-size: 0.95rem; }
            .co-rail-arrow { transform: rotate(-90deg); }

            /* CO-12: with the orders open, Smooth's bubble would sit on their start buttons. */
            body:has(.co-panel) .sg-fab { display: none; }
        }
        @media (max-width: 640px), (pointer: coarse) {
            /* Finger-sized rows and buttons, readable type — tablets included. */
            .co-tab { min-height: 44px; font-size: 0.85rem; }
            .co-title-sub, .co-duty-note { font-size: 0.75rem; }
            .co-lead, .co-duty, .co-substreaks li, .co-logs li { font-size: 0.95rem; }
            .co-duty { min-height: 52px; padding: 4px 6px 4px 12px; }
            .co-check { width: 24px; height: 24px; }
            .co-duty-do { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 68px; font-size: 0.88rem; border-radius: 10px; }
            .co-tasks-head { font-size: 0.95rem; }
            .co-week-prog, .co-gate { font-size: 0.88rem; }
            .co-mile, .co-log-badge, .co-streak-cap { font-size: 0.78rem; }
            .co-review { min-height: 44px; }
        }
        .co-daylog { background: rgba(246,183,30,0.16); border: 1px solid rgba(180,120,20,0.45); border-radius: 14px; padding: 10px 14px; margin: 0 0 12px; color: #3b2a12; }
    .co-daylog-head { font-weight: 800; color: #7a4a0e; margin: 0 0 4px; }
    /* Room under the last line so the floating Help button never sits on it (child-day audit). */
    @media (max-width: 760px) { .co-body { padding-bottom: 64px; } }
    .co-daylog ul { margin: 0; padding-left: 18px; }
    .co-daylog-next { margin: 6px 0 0; font-weight: 700; }
</style>

    @if ($collapsed)
        <button class="co-rail" data-orders-attention wire:click="toggle" title="Open Captain's Orders" aria-label="Open Captain's Orders">
            <span class="co-rail-ico">📜</span>
            <span class="co-rail-label">Captain's <br>Orders</span>
            <span class="co-rail-arrow">▸</span>
        </button>
    @else
        <aside class="co-panel" data-co12="sheet">
            {{-- TP-01: the first time the child opens the orders, Smooth offers a tip — once the map's
                 own tip is out of the way, so two offers never stack. --}}
            @if (auth()->user()?->hasSeenGuide('voyage'))
                <livewire:smooth-guide guide="orders" :fab="false" :chat="false" wire:key="guide-orders" />
            @endif
            <div class="co-frame">
                <header class="co-head" data-orders-attention>
                    <div class="co-crest"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="Smooth" style="width:34px;height:34px;object-fit:contain;"></div>
                    <div>
                        <div class="co-title-main">Captain's Orders</div>
                        <div class="co-title-sub">{{ $isEvening ? 'Evening' : 'Today' }}</div>
                    </div>
                    {{-- Journey audit: a finish line — how many of today's orders are done. --}}
                    @if ($ordersTotal > 0)
                        <div class="co-ring {{ $ordersDone === $ordersTotal ? 'is-full' : '' }}" data-testid="orders-ring"
                             style="--p: {{ (int) round($ordersDone / $ordersTotal * 100) }}"
                             aria-label="{{ $ordersDone }} of {{ $ordersTotal }} orders done">
                            <span>{{ $ordersDone }}/{{ $ordersTotal }}</span>
                        </div>
                    @endif
                </header>

                <nav class="co-tabs">
                    <button class="co-tab {{ $tab === 'orders' ? 'is-on' : '' }}" wire:click="showTab('orders')">Orders</button>
                    <button class="co-tab {{ $tab === 'journal' ? 'is-on' : '' }}" wire:click="showTab('journal')">Ship's Log</button>
                </nav>

                @if ($tab === 'orders')
                    <div class="co-body">
                        {{-- CO-13: the live class — next class, joining, homework — sits at the top of the orders. --}}
                        <livewire:class-bar placement="orders" wire:key="class-bar-orders" />
                        @if ($weeklyGoal > 0)
                            <div class="co-week">
                                <div class="co-week-title">⚓ This week's mission</div>
                                <div class="co-week-prog">{{ $weeklyDone }} of {{ $weeklyGoal }} {{ $weeklyGoal === 1 ? 'level' : 'levels' }} done</div>
                                <div class="co-week-bar"><span style="width: {{ $weeklyPct }}%"></span></div>
                            </div>
                        @endif

                        @if ($todayLog && ($isEvening || $isRestDay || $allDone))
                            {{-- Child-day audit: the day is acknowledged — what she did, the XP, the next class. --}}
                            <div class="co-daylog" data-testid="today-log">
                                <p class="co-daylog-head">📖 Today's log</p>
                                <ul>
                                    @if ($todayLog['read'])<li>You read <b>{{ $todayLog['read'] }}</b></li>@endif
                                    @if ($todayLog['wrote'])<li>You wrote <b>{{ $todayLog['wrote'] }}</b></li>@endif
                                    @if ($todayLog['xp'] > 0)<li>You earned <b>+{{ $todayLog['xp'] }} XP</b></li>@endif
                                </ul>
                                @if ($todayLog['nextClass'])<p class="co-daylog-next">See you in class on {{ $todayLog['nextClass'] }} ⛵</p>@endif
                            </div>
                        @endif

                        @if ($isRestDay)
                            <div class="co-rest">
                                <div class="co-rest-ico">⚓</div>
                                <p class="co-rest-txt">Calm seas, first mate! It's the weekend — rest and enjoy it. Your streak sails on.</p>
                            </div>
                            {{-- Child-day audit: a keen child can still reach reading and writing at the weekend. --}}
                            <p class="co-tasks-head">🌊 Bonus tides — only if you feel like it</p>
                            <ul class="co-checklist" data-testid="bonus-tides">
                                <li class="co-duty"><span class="co-check">★</span><span class="co-duty-label">Bonus Morning Tide: read a story</span><a class="co-duty-do" style="text-decoration:none;" href="{{ route('student.morning-tide') }}">read</a></li>
                                <li class="co-duty"><span class="co-check">★</span><span class="co-duty-label">Bonus Writer's Log</span><a class="co-duty-do" style="text-decoration:none;" href="{{ route('student.writing') }}">write</a></li>
                            </ul>
                        @else
                            <p class="co-lead">
                                {{ $isEvening ? "This evening — here's what's still on your orders." : "Today's orders, Captain. Clear them to keep the Voyage sailing." }}
                            </p>
                            <ul class="co-checklist">
                                @foreach ($duties as $duty)
                                    <li class="co-duty {{ $duty['done'] ? 'is-done' : '' }}">
                                        <span class="co-check">{{ $duty['done'] ? '✓' : '' }}</span>
                                        <span class="co-duty-label">{{ $duty['label'] }}
                                            @if ($duty['hint'])<small class="co-duty-hint">{{ $duty['hint'] }}</small>@endif
                                        </span>
                                        {{-- SH-05: the writing order opens the prompt; only sending a piece ticks it off.
                                             Journey audit: every order, "Sail the map" included, has its own button. --}}
                                        @if (! $duty['done'] && $duty['url'])
                                            <a class="co-duty-do" style="text-decoration:none;" href="{{ $duty['url'] }}">{{ $duty['key'] === 'map' ? 'sail' : 'start' }}</a>
                                        @endif
                                    </li>
                                @endforeach
                            </ul>

                            {{-- CP-03..06: class, introduce, drill and homework — one to-do list --}}
                            @if (count($classTasks) > 0)
                                <p class="co-tasks-head">⛵ Class and homework</p>
                                <ul class="co-checklist">
                                    @foreach ($classTasks as $task)
                                        <li class="co-duty {{ $task['done'] ? 'is-done' : '' }}">
                                            <span class="co-check">{{ $task['done'] ? '✓' : '' }}</span>
                                            <span class="co-duty-label">{{ $task['label'] }}</span>
                                            @if (! $task['done'] && $task['url'])
                                                <a class="co-duty-do" style="text-decoration:none;" href="{{ $task['url'] }}">{{ $task['note'] }}</a>
                                            @endif
                                        </li>
                                    @endforeach
                                </ul>
                                {{-- CW-02 / XP-11: the child's crew, crew chat and this week's board --}}
                                <a class="co-duty-do" style="display:inline-flex;margin:4px 0 10px;text-decoration:none;" href="{{ route('student.crew') }}">🐬 My crew &amp; this week's board</a>
                            @endif

                            {{-- CO-02: today's paced lessons — a task list toward the exam that
                                 checks off as each topic is mastered. --}}
                            @if (count($lessonTasks) > 0)
                                <p class="co-tasks-head">🧭 Today's lessons — finish these to stay on course</p>
                                <ul class="co-checklist">
                                    @foreach ($lessonTasks as $task)
                                        <li class="co-duty {{ $task['done'] ? 'is-done' : '' }}">
                                            <span class="co-check">{{ $task['done'] ? '✓' : '' }}</span>
                                            <span class="co-duty-label">{{ $task['subject'] }}: {{ $task['topic'] }}</span>
                                            @if (! $task['done'])
                                                <a class="co-duty-do" style="text-decoration:none;" href="{{ $task['url'] }}">start</a>
                                            @endif
                                        </li>
                                    @endforeach
                                </ul>
                            @endif



                            @if ($allDone)
                                <p class="co-alldone">All orders cleared — a fine day's sailing! 🌊</p>
                                @if ($celebrate)
                                    <x-celebration title="Orders cleared! ⚓" sub="Every one of today's orders is done, Captain. A fine day's sailing!">
                                        <button type="button" onclick="this.closest('.ce-overlay').remove()">Aye aye!</button>
                                    </x-celebration>
                                @endif
                            @elseif ($isEvening)
                                <button class="co-review" wire:click="showTab('journal')">Look back on today ›</button>
                            @endif
                        @endif
                    </div>
                @else
                    {{-- SL-01..03: the Ship's Log — streaks, milestones, grades and her recent days, one tab. --}}
                    <div class="co-body">
                        <div class="co-streak-hero">
                            <div class="co-streak-num">{{ $voyageStreak }}</div>
                            <div class="co-streak-cap">day Voyage streak</div>
                        </div>
                        <ul class="co-substreaks">
                            @foreach ($subStreaks as $s)
                                <li><span class="co-sub-label">{{ $s['label'] }}</span><span class="co-sub-num">{{ $s['count'] }}</span></li>
                            @endforeach
                        </ul>
                        <div class="co-miles">
                            @foreach ($milestones as $m)
                                <div class="co-mile {{ $m['reached'] ? 'is-hit' : '' }}">
                                    <span class="co-mile-n">{{ $m['days'] }}</span>days
                                </div>
                            @endforeach
                        </div>

                        {{-- ED-04: your own grades, kindly — never anyone else's --}}
                        @if ($grades->isNotEmpty())
                            <p class="co-tasks-head">📜 Your grades</p>
                            <ul class="co-checklist">
                                @foreach ($grades as $grade)
                                    <li class="co-duty"><span class="co-duty-label">{{ $grade['title'] }}: <strong>{{ $grade['grade'] }}</strong> — {{ $grade['kind_word'] }}</span></li>
                                @endforeach
                            </ul>
                        @endif

                        <p class="co-tasks-head">🧭 Recent days</p>
                        @if ($logs->isEmpty())
                            <p class="co-empty">Your voyage log begins today. Sail on! ⛵</p>
                        @else
                            <ul class="co-logs">
                                @foreach ($logs as $log)
                                    <li>
                                        <span class="co-log-date">{{ $log['date'] }}</span>
                                        @if ($log['rest'])
                                            <span class="co-log-badge co-log-rest">rest day</span>
                                        @elseif ($log['done'])
                                            <span class="co-log-badge co-log-done">✓ cleared</span>
                                        @elseif ($log['some'] ?? false)
                                            <span class="co-log-badge co-log-some">a bit done</span>
                                        @else
                                            <span class="co-log-badge co-log-open">not cleared</span>
                                        @endif
                                    </li>
                                @endforeach
                            </ul>
                        @endif
                    </div>
                @endif
            </div>
            <button class="co-edge-toggle" wire:click="toggle" title="Roll up the orders" aria-label="Collapse Captain's Orders">◀</button>
        </aside>
    @endif
</div>

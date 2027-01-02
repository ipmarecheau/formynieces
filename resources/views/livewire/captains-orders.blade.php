<div class="co-root" wire:key="captains-orders">
    {{-- Rustic voyage sidebar: Smooth, the first mate, writes up the Captain's (the child's) orders.
         CO-32: drawn icons (x-orders-icon), not emoji. --}}
    <style>
        .co-root { font-family: 'Nunito', sans-serif; }
        .co-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        .co-ico { flex: none; vertical-align: -3px; }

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
        .co-rail-label { font-family: 'Fredoka One', cursive; font-size: 0.9rem; line-height: 1.05; text-align: center; }
        .co-rail-count { font-weight: 900; font-size: 0.85rem; color: #fde68a; }

        /* Expanded parchment panel in a wood frame */
        .co-panel { position: fixed; left: 0; top: 88px; z-index: 40; width: min(320px, 86vw); }
        /* Arrow marker on the side of the scroll — collapse toward the edge */
        .co-edge-toggle {
            position: absolute; top: 60px; right: -18px; z-index: 41;
            width: 22px; height: 60px; cursor: pointer;
            display: grid; place-items: center;
            background: linear-gradient(180deg, #6b4a2b, #4a3119);
            color: #f6b71e; border: 2px solid #3a2712; border-left: none;
            border-radius: 0 10px 10px 0; font-weight: 900;
            box-shadow: 2px 2px 6px rgba(0,0,0,0.35);
        }
        .co-edge-text { display: none; }
        @media (hover: hover) { .co-edge-toggle:hover { background: linear-gradient(180deg, #7a5730, #533722); } }
        .co-frame {
            max-height: calc(100vh - 120px); max-height: calc(100dvh - 120px); overflow-y: auto;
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

        /* CO-15 / CO-21: every 30 minutes the orders glow and wiggle. Only a glow and a transform —
           never a position change, so a fixed tab stays exactly where it is. */
        .co-attn { animation: coAttn 1.2s ease-in-out 4 !important; }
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
            display: grid; place-items: center;
            background: radial-gradient(circle at 35% 30%, #fbe9c0, #c9791f);
            border: 2px solid #7a4a1a; border-radius: 50%;
            box-shadow: inset 0 -2px 6px rgba(0,0,0,0.25);
        }
        .co-title-main { font-family: 'Fredoka One', cursive; font-weight: 400; font-size: 1.15rem; color: #4a3119; line-height: 1; margin: 0; }
        /* CO-30: readable sub-label — sentence case, 14px, dark enough. */
        .co-title-sub { font-size: 0.875rem; font-weight: 800; color: #5a3d21; }

        .co-tabs { display: flex; gap: 3px; padding: 4px 10px 10px; }
        .co-tab {
            flex: 1; cursor: pointer; padding: 6px 3px;
            font-family: 'Fredoka One', cursive; font-size: 0.85rem;
            color: #4a3119; background: rgba(90,61,33,0.1);
            border: 1.5px solid #b98a4b; border-radius: 7px;
        }
        .co-tab:active { transform: translateY(1px); }
        .co-tab.is-on { color: #f4e8c8; background: linear-gradient(135deg, #6b4a2b, #8a6531); }
        .co-tabs.is-busy .co-tab { opacity: .7; }

        .co-body { padding: 0 14px 64px; } /* journey audit: room under the last order for the Help button */
        .co-lead { font-size: 0.9rem; font-weight: 700; margin: 2px 0 10px; }

        /* Weekly mission block */
        .co-week { margin: 14px 0 12px; padding: 10px 11px; border-radius: 9px; background: rgba(201,121,31,0.12); border: 1.5px solid #c9a35a; }
        .co-week-title { font-family: 'Fredoka One', cursive; font-size: 0.95rem; color: #6b3f12; display: flex; align-items: center; gap: 6px; }
        .co-week-prog { font-size: 0.875rem; font-weight: 800; color: #5a3d21; margin-top: 2px; }
        .co-week-toggle { margin-top: 8px; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 4px; cursor: pointer;
            background: none; border: none; font: inherit; font-weight: 800; color: #5a3d21; text-decoration: underline; }
        .co-week-list { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }

        /* Checklist */
        .co-ask { background: #fff8e6; border: 2px solid #c9a15a; border-radius: 12px; padding: 12px; margin-bottom: 12px; }
        .co-ask-q { margin: 0 0 8px; font-family: 'Fredoka One', cursive; font-size: 1.05rem; color: #3a2712; }
        .co-ask-opts { display: flex; flex-wrap: wrap; gap: 6px; }
        .co-ask-opt { min-height: 44px; padding: 8px 12px; border-radius: 10px; border: 2px solid #3a2712; background: #fff; font-weight: 800; color: #3a2712; cursor: pointer; }
        .co-ask-skip { margin-top: 6px; min-height: 44px; background: none; border: none; color: #6b4a2b; font-weight: 700; text-decoration: underline; cursor: pointer; }
        .co-checklist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; }
        .co-duty { position: relative; display: flex; align-items: center; gap: 9px; padding: 8px 10px; border-radius: 9px;
            background: rgba(255,255,255,0.4); border: 1.5px dashed #b98a4b; font-size: 0.9rem; font-weight: 700; }
        .co-duty.is-done { background: rgba(52,125,91,0.16); border-style: solid; border-color: #2f7d5b; color: #1f513a; }
        .co-duty.is-info { border-style: solid; border-color: #d9c396; }
        .co-check { width: 22px; height: 22px; flex: none; border-radius: 50%; display: grid; place-items: center;
            border: 2px solid #8a6531; color: #fff; background: transparent; }
        .co-duty.is-started .co-check { background: linear-gradient(90deg, #c9791f 50%, transparent 50%); border-color: #c9791f; }
        .co-duty.is-done .co-check { background: #2f7d5b; border-color: #2f7d5b; }
        /* A line to know, not a job to do: no tick circle. */
        .co-duty.is-info .co-check { border-color: transparent; }
        .co-duty-label { flex: 1; min-width: 0; }
        .co-duty-detail { display: block; font-weight: 800; color: #3d2b16; }
        .co-subject { display: inline-block; margin-right: 4px; padding: 0 6px; border-radius: 999px; font-size: 0.875rem; font-weight: 800;
            background: #e6f2ef; color: #1f5a4c; vertical-align: 1px; }
        .co-subject.is-english { background: #fbe4ea; color: #8a1f43; }
        /* CO-30: hints at 14px in a dark wood brown (AA on parchment). */
        .co-duty-hint { display: block; font-size: 0.875rem; font-weight: 700; color: #6b4a2b; }
        .co-tasks-head { font-family: 'Fredoka One', cursive; font-size: 0.9rem; color: #6b3f12; margin: 14px 0 7px; display: flex; align-items: center; gap: 6px; }
        /* CO-28: the whole row is the button — its ::after stretches over the row. */
        .co-duty-do { cursor: pointer; border: none; border-radius: 6px; padding: 3px 8px; font-size: 0.875rem; font-weight: 800; color: #f4e8c8; background: #6b4a2b; text-decoration: none; white-space: nowrap; }
        .co-duty-do::after { content: ""; position: absolute; inset: 0; border-radius: 9px; }
        .co-duty-do:focus-visible { outline: 3px solid #1f6feb; outline-offset: 2px; }
        .co-duty:has(.co-duty-do):active { background: rgba(255,255,255,0.65); }
        .co-time { flex: none; padding: 3px 9px; border-radius: 999px; font-size: 0.875rem; font-weight: 800; background: rgba(90,61,33,0.12); color: #4a3119; }
        .co-duty-do.is-gold { background: #f5b301; color: #2d2100; }
        .co-duty-do.is-locked { background: #d9d4c7; color: #6f6a5e; cursor: not-allowed; }
        .co-duty-do.is-locked::after { content: none; }
        .co-duty-do.is-quiet { background: transparent; color: #4a3119; text-decoration: underline; text-underline-offset: 3px; }

        .co-ring { margin-left: auto; flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center;
            background: conic-gradient(#2f7d5b calc(var(--p) * 1%), rgba(107,74,43,0.18) 0); }
        .co-ring span { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: #f4e8c8;
            font-family: 'Fredoka One', cursive; font-size: 0.85rem; color: #4a3119; }
        .co-ring.is-full span { color: #1f513a; }
        .co-alldone { margin: 12px 0 0; font-family: 'Fredoka One', cursive; color: #1f513a; text-align: center; }
        .co-review { margin: 12px 0 0; width: 100%; cursor: pointer; background: none; border: 1.5px solid #b98a4b; border-radius: 8px; padding: 7px; font-weight: 800; color: #4a3119; }
        .co-link { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin-top: 8px; font-weight: 800; color: #4a3119; }

        /* Rest day */
        .co-rest { text-align: center; padding: 14px 6px; color: #6b3f12; }
        .co-rest-txt { font-size: 0.95rem; font-weight: 700; margin: 8px 0 0; color: #3d2b16; }

        /* Ship's Log */
        .co-streak-hero { text-align: center; padding: 8px 0 12px; }
        .co-streak-num { font-family: 'Fredoka One', cursive; font-size: 2.6rem; color: #a85f12; line-height: 1; }
        .co-streak-cap { font-size: 0.875rem; font-weight: 800; color: #5a3d21; }
        .co-streak-start { font-family: 'Fredoka One', cursive; font-size: 1.2rem; color: #6b3f12; }
        .co-substreaks { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 6px; }
        .co-substreaks li { display: flex; justify-content: space-between; align-items: center; padding: 6px 9px; border-radius: 7px; background: rgba(255,255,255,0.4); border: 1px solid #d9c396; font-size: 0.875rem; font-weight: 700; }
        .co-sub-num { font-family: 'Fredoka One', cursive; color: #6b4a2b; }
        .co-miles { display: flex; gap: 6px; margin-top: 14px; }
        .co-mile { flex: 1; text-align: center; padding: 7px 4px; border-radius: 8px; border: 1.5px dashed #b98a4b; font-weight: 800; color: #5a3d21; font-size: 0.875rem; }
        .co-mile.is-hit { border-style: solid; background: rgba(201,121,31,0.16); color: #6b3f12; }
        .co-mile-n { font-family: 'Fredoka One', cursive; font-size: 1.05rem; display: block; }

        .co-logs { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .co-logs li { display: flex; align-items: center; justify-content: space-between; padding: 7px 10px; border-radius: 7px; background: rgba(255,255,255,0.4); border: 1px solid #d9c396; font-size: 0.875rem; font-weight: 700; }
        .co-log-date { color: #3d2b16; }
        .co-log-badge { font-size: 0.875rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; }
        .co-log-done { background: rgba(52,125,91,0.2); color: #1f513a; }
        .co-log-rest { background: rgba(90,61,33,0.14); color: #4a3119; }
        .co-log-open { background: rgba(90,61,33,0.14); color: #4a3119; }
        .co-log-today { background: rgba(31,111,235,0.14); color: #173f87; }
        .co-log-some { background: rgba(246,183,30,0.22); color: #6b4300; }
        .co-empty { font-size: 0.9rem; color: #4a3119; text-align: center; padding: 14px 4px; }

        .co-daylog { background: rgba(246,183,30,0.16); border: 1px solid rgba(180,120,20,0.45); border-radius: 14px; padding: 10px 14px; margin: 0 0 12px; color: #3b2a12; }
        .co-daylog-head { font-weight: 800; color: #6b3f12; margin: 0 0 4px; display: flex; align-items: center; gap: 6px; }
        .co-daylog ul { margin: 0; padding-left: 18px; }
        .co-daylog-next { margin: 6px 0 0; font-weight: 700; }

        @media (max-width: 640px) {
            /* CO-12: a bottom sheet so the sea stays in view above the brief, never a full-screen cover. */
            .co-panel { top: auto; bottom: 0; left: 0; right: 0; width: auto; }
            .co-frame {
                max-height: 56vh; max-height: 56dvh; overscroll-behavior: contain;
                border-radius: 16px 16px 0 0; border-left: none; border-right: none; border-bottom: none;
                padding-bottom: calc(20px + env(safe-area-inset-bottom));
            }
            /* The heading and tabs stay put while the orders scroll under them. */
            .co-head { padding-right: 92px; }
            /* The Hide button sits over the right of this row once the heading scrolls away. */
            .co-tabs { position: sticky; top: 0; z-index: 2; background: #efdfb6; padding: 6px 104px 8px 12px; min-height: 62px; }
            /* CO-32: a labelled "Hide" button, not a rotated glyph. */
            .co-edge-toggle {
                top: 12px; right: 10px; width: auto; height: 44px; padding: 0 12px; gap: 4px;
                display: inline-flex; align-items: center; font-size: 0.95rem; color: #fde68a;
                border-radius: 12px; border-left: 2px solid #3a2712;
            }
            .co-edge-text { display: inline; font-family: 'Fredoka One', cursive; }
            .co-edge-toggle .co-ico { transform: rotate(-90deg); }
            .co-rail {
                top: auto; bottom: 0; left: 12px; min-height: 52px; width: auto; flex-direction: row; gap: 8px;
                padding: 8px 16px calc(8px + env(safe-area-inset-bottom)); border-left: 2px solid #3a2712; border-bottom: none;
                border-radius: 16px 16px 0 0; animation: none;
            }
            .co-rail-label br { display: none; }
            .co-rail-label { font-size: 0.95rem; }

            /* CO-12: with the orders open, Smooth's bubble would sit on their start buttons. */
            body:has(.co-panel) .sg-fab { display: none; }
        }
        @media (max-width: 640px), (pointer: coarse) {
            /* Finger-sized rows and buttons, readable type — tablets included. */
            .co-tab { min-height: 44px; font-size: 0.9rem; }
            .co-lead, .co-duty, .co-substreaks li, .co-logs li { font-size: 0.95rem; }
            .co-duty { min-height: 52px; padding: 4px 6px 4px 12px; }
            .co-check { width: 24px; height: 24px; }
            .co-duty-do { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 76px; font-size: 0.95rem; border-radius: 10px; }
            .co-tasks-head { font-size: 0.95rem; }
            .co-review { min-height: 44px; }
        }
        /* Room under the last line so the floating Help button never sits on it (child-day audit). */
        @media (max-width: 760px) { .co-body { padding-bottom: 64px; } }
        /* Smallest phone (320×453): slimmer bars, headings and padding; reading text, 44px taps and map markers keep their size. */
        @media (max-width: 360px) {
            .co-head { padding-top: 6px; padding-bottom: 4px; gap: 8px; }
            .co-title-main { font-size: 1rem; }
            .co-title-sub { font-size: 0.78rem; }
            .co-ring { width: 38px; height: 38px; }
            .co-tabs { min-height: 50px; padding-top: 4px; padding-bottom: 6px; }
            .co-tab { font-size: 0.85rem; }
            .co-lead { font-size: 0.85rem; margin-bottom: 6px; }
            .co-duty { padding: 6px 8px; }
            .co-rail-label { font-size: 0.82rem; }
        }
    </style>

    @if ($collapsed)
        <button type="button" class="co-rail" data-orders-attention wire:click="toggle" aria-label="Open Captain's Orders, {{ $ordersDone }} of {{ $ordersTotal }} done">
            <x-orders-icon name="scroll" :size="24" />
            <span class="co-rail-label">Captain's <br>Orders</span>
            @if ($ordersTotal > 0)<span class="co-rail-count" aria-hidden="true">{{ $ordersDone }}/{{ $ordersTotal }}</span>@endif
        </button>
    @else
        <aside class="co-panel" data-co12="sheet" aria-labelledby="co-title">
            {{-- TP-01: the first time the child opens the orders, Smooth offers a tip — once the map's
                 own tip is out of the way, so two offers never stack. --}}
            @if (auth()->user()?->hasSeenGuide('voyage'))
                <livewire:smooth-guide guide="orders" :fab="false" :chat="false" wire:key="guide-orders" />
            @endif
            <div class="co-frame">
                <header class="co-head" data-orders-attention>
                    <div class="co-crest"><img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" style="width:34px;height:34px;object-fit:contain;"></div>
                    <div>
                        <h2 class="co-title-main" id="co-title">Captain's Orders</h2>
                        <div class="co-title-sub">
                            {{-- Orders re-audit 2: one short line (the week's count lives on the mission card), so it never wraps. --}}
                            {{ $isEvening ? 'This evening' : 'Today' }}
                        </div>
                    </div>
                    {{-- Journey audit: a finish line — how many of today's orders are done. --}}
                    @if ($ordersTotal > 0)
                        <div class="co-ring {{ $allDone ? 'is-full' : '' }}" data-testid="orders-ring" role="img"
                             style="--p: {{ (int) round($ordersDone / $ordersTotal * 100) }}"
                             aria-label="{{ $ordersDone }} of {{ $ordersTotal }} orders done">
                            <span aria-hidden="true">{{ $ordersDone }}/{{ $ordersTotal }}</span>
                        </div>
                    @endif
                </header>

                <nav class="co-tabs" role="tablist" aria-label="Captain's Orders" wire:loading.class="is-busy" wire:target="showTab">
                    <button type="button" role="tab" id="co-tab-orders" aria-controls="co-panel-body" aria-selected="{{ $tab === 'orders' ? 'true' : 'false' }}"
                            class="co-tab {{ $tab === 'orders' ? 'is-on' : '' }}" wire:click="showTab('orders')">Orders</button>
                    <button type="button" role="tab" id="co-tab-journal" aria-controls="co-panel-body" aria-selected="{{ $tab === 'journal' ? 'true' : 'false' }}"
                            class="co-tab {{ $tab === 'journal' ? 'is-on' : '' }}" wire:click="showTab('journal')">Ship's Log</button>
                </nav>

                @if ($tab === 'orders')
                    <div class="co-body" id="co-panel-body" role="tabpanel" aria-labelledby="co-tab-orders">
                        @if ($smoothAsk)
                            {{-- CS-15: Smooth gets to know a child who signed up themselves, one tap, skippable. --}}
                            <div class="co-ask" data-testid="smooth-ask" wire:key="smooth-ask-{{ $smoothAsk['key'] }}">
                                <p class="co-ask-q">{{ $smoothAsk['prompt'] }}</p>
                                <div class="co-ask-opts">
                                    @foreach ($smoothAsk['choices'] as $choice => $option)
                                        <button type="button" class="co-ask-opt" wire:click="answerSmooth('{{ $smoothAsk['key'] }}', '{{ $choice }}')">{{ $option['label'] }}</button>
                                    @endforeach
                                </div>
                                <button type="button" class="co-ask-skip" wire:click="skipSmooth('{{ $smoothAsk['key'] }}')">Skip</button>
                            </div>
                        @endif

                        @if ($todayLog && ($isRestDay || $allDone))
                            @include('livewire.partials.orders-today-log')
                        @endif

                        @if ($isRestDay)
                            <div class="co-rest">
                                <x-orders-icon name="anchor" :size="34" />
                                <p class="co-rest-txt">Calm seas, Captain! It's the weekend — rest and enjoy it. Your streak sails on.</p>
                            </div>
                            {{-- Child-day audit: a keen child can still reach reading and writing at the weekend. --}}
                            <p class="co-tasks-head"><x-orders-icon name="wave" /> Bonus tides — only if you feel like it</p>
                            <ul class="co-checklist" data-testid="bonus-tides">
                                <li class="co-duty"><span class="co-check" aria-hidden="true"></span><span class="co-duty-label">Bonus Morning Tide: read a story</span><a class="co-duty-do" href="{{ route('student.morning-tide') }}">Read</a></li>
                                <li class="co-duty"><span class="co-check" aria-hidden="true"></span><span class="co-duty-label">Bonus Writer's Log</span><a class="co-duty-do" href="{{ route('student.writing') }}">Write</a></li>
                            </ul>
                        @else
                            {{-- CO-23: the orders come first — the first thing in view is the first thing to do. --}}
                            <p class="co-lead">
                                {{ $isEvening ? "This evening — here's what's still on your orders." : "Today's orders, Captain. Do them in any order you like." }}
                            </p>
                            <ul class="co-checklist" data-testid="orders-list">
                                @foreach ($duties as $row)
                                    @include('livewire.partials.orders-row', ['row' => $row])
                                @endforeach
                                {{-- CP-03..06 / CO-23: class, introduce, drill and homework — one list, parchment rows. --}}
                                @foreach ($classRows as $row)
                                    @include('livewire.partials.orders-row', ['row' => $row])
                                @endforeach
                                @if ($classLine)
                                    <li class="co-duty is-info" data-testid="class-line"><span class="co-check" aria-hidden="true"></span><span class="co-duty-label">{{ $classLine }}</span></li>
                                @endif
                            </ul>
                            @if ($homeworkExtra > 0)
                                <a class="co-link" href="{{ route('student.homework') }}"><x-orders-icon name="book" /> Homework · {{ $homeworkExtra }} to hand in <x-orders-icon name="arrow-right" /></a>
                            @endif

                            @if ($allDone)
                                <p class="co-alldone">All orders cleared — a fine day's sailing!</p>
                                @if ($celebrate)
                                    <x-celebration title="Orders cleared!" sub="Every one of today's orders is done, Captain. A fine day's sailing!">
                                        <button type="button" onclick="this.closest('.ce-overlay').remove()">Aye aye!</button>
                                    </x-celebration>
                                @endif
                            @elseif ($isEvening)
                                {{-- CO-27: honest name — it opens the Ship's Log, where today's work is summed up. --}}
                                <button type="button" class="co-review" wire:click="showTab('journal')">See my Ship's Log ›</button>
                            @endif
                        @endif

                        {{-- CO-11 / CO-17: the week's mission — a kind count; the week's lessons fold away. --}}
                        @if ($weeklyGoal > 0)
                            <div class="co-week" data-testid="week-mission">
                                <div class="co-week-title"><x-orders-icon name="anchor" /> This week's mission</div>
                                <div class="co-week-prog">{{ $weeklyDone }} of {{ $weeklyGoal }} {{ $weeklyGoal === 1 ? 'level' : 'levels' }} done — ready when you are</div>
                                <button type="button" class="co-week-toggle" wire:click="toggleWeek" aria-expanded="{{ $showWeek ? 'true' : 'false' }}">
                                    {{ $showWeek ? "Hide this week's islands" : "See this week's islands" }}
                                    <x-orders-icon name="chevron-down" :style="$showWeek ? 'transform:rotate(180deg)' : null" />
                                </button>
                                @if ($showWeek)
                                    <ul class="co-week-list" data-testid="week-lessons">
                                        {{-- Orders re-audit 2: today's lesson is marked "Today" (its button is the map order's);
                                             the rest are a quiet "Have a look", so the week never shouts five more Starts. --}}
                                        @foreach ($weekLessons as $lesson)
                                            @php($isToday = $lesson['id'] === $todayLessonId && $lesson['state'] !== 'completed')
                                            @include('livewire.partials.orders-row', ['row' => [
                                                'key' => 'week-'.$loop->index, 'kind' => 'week', 'label' => $lesson['title'], 'detail' => null,
                                                'subject' => $lesson['subject'], 'hint' => null, 'counted' => false,
                                                'state' => match ($lesson['state']) { 'completed' => 'done', 'in_progress' => 'started', default => 'todo' },
                                                'url' => $isToday ? null : $lesson['url'], 'pill' => $isToday, 'quiet' => true,
                                                'verb' => $isToday ? 'Today' : 'Have a look', 'subjectFirst' => true,
                                            ]])
                                        @endforeach
                                    </ul>
                                @endif
                            </div>
                        @endif
                    </div>
                @else
                    {{-- SL-01..03: the Ship's Log — today so far, streaks, milestones, grades and her recent days. --}}
                    <div class="co-body" id="co-panel-body" role="tabpanel" aria-labelledby="co-tab-journal">
                        @if ($todayLog)
                            @include('livewire.partials.orders-today-log')
                        @endif

                        <div class="co-streak-hero">
                            @if ($voyageStreak > 0)
                                <div class="co-streak-num">{{ $voyageStreak }}</div>
                                <div class="co-streak-cap">{{ $voyageStreak === 1 ? 'day' : 'days' }} in a row on your Voyage</div>
                            @else
                                {{-- CO-27: a new sailor sees an invitation, not a big zero. --}}
                                <div class="co-streak-start">Start a streak today!</div>
                                <div class="co-streak-cap">Clear today's orders to begin.</div>
                            @endif
                        </div>
                        @if ($anySubStreak)
                            <ul class="co-substreaks">
                                @foreach ($subStreaks as $s)
                                    <li><span class="co-sub-label">{{ $s['label'] }}</span><span class="co-sub-num">{{ $s['count'] }}</span></li>
                                @endforeach
                            </ul>
                        @endif
                        <div class="co-miles">
                            @foreach ($milestones as $m)
                                <div class="co-mile {{ $m['reached'] ? 'is-hit' : '' }}">
                                    <span class="co-mile-n">{{ $m['days'] }}</span>days
                                </div>
                            @endforeach
                        </div>

                        {{-- ED-04: your own grades, kindly — never anyone else's --}}
                        @if ($grades->isNotEmpty())
                            <p class="co-tasks-head"><x-orders-icon name="scroll" /> Your grades</p>
                            <ul class="co-checklist">
                                @foreach ($grades as $grade)
                                    <li class="co-duty"><span class="co-duty-label">{{ $grade['title'] }}: <strong>{{ $grade['grade'] }}</strong> — {{ $grade['kind_word'] }}</span></li>
                                @endforeach
                            </ul>
                        @endif

                        <p class="co-tasks-head"><x-orders-icon name="compass" /> Recent days</p>
                        @if ($logs->isEmpty())
                            <p class="co-empty">Your Ship's Log starts today. Sail on!</p>
                        @else
                            <ul class="co-logs">
                                @foreach ($logs as $log)
                                    <li>
                                        <span class="co-log-date">{{ $log['today'] ? 'Today' : $log['date'] }}</span>
                                        @if ($log['done'])
                                            <span class="co-log-badge co-log-done">Cleared</span>
                                        @elseif ($log['today'])
                                            <span class="co-log-badge co-log-today">In progress</span>
                                        @elseif ($log['rest'])
                                            <span class="co-log-badge co-log-rest">Rest day</span>
                                        @elseif ($log['some'] ?? false)
                                            <span class="co-log-badge co-log-some">A bit done</span>
                                        @else
                                            <span class="co-log-badge co-log-open">Not cleared</span>
                                        @endif
                                    </li>
                                @endforeach
                            </ul>
                        @endif

                        {{-- CW-02 / XP-11 / CO-23: the crew isn't a job, so it lives here — and only once she has one. --}}
                        @if ($hasCrew)
                            <a class="co-link" href="{{ route('student.crew') }}"><x-orders-icon name="crew" /> My crew and this week's board <x-orders-icon name="arrow-right" /></a>
                        @endif
                    </div>
                @endif
            </div>
            <button type="button" class="co-edge-toggle" wire:click="toggle" aria-label="Hide Captain's Orders">
                <x-orders-icon name="chevron-left" /><span class="co-edge-text" aria-hidden="true">Hide</span>
            </button>
        </aside>
    @endif
</div>

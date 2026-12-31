<div>
    <style>
        .fm-head { margin-bottom: 22px; }
        .fm-h1 { font-family:'Nunito',sans-serif; font-weight:800; font-size:30px; color:var(--ink); margin:0 0 3px; }
        .fm-sub { font-size:14px; color:var(--ink-faint); font-weight:700; margin:0; }

        .fm-card { background:var(--paper-2); border:1px solid var(--line); border-radius:var(--radius); padding:20px 22px; box-shadow:var(--shadow-sm); margin-bottom:16px; }
        .fm-card h2 { font-family:'Nunito',sans-serif; font-weight:800; font-size:19px; color:var(--ink); margin:0 0 4px; }
        .fm-note { font-size:14px; color:var(--ink-faint); margin:0 0 16px; }

        .fm-child { border:1px solid var(--line); border-radius:12px; padding:16px; margin-bottom:14px; background:var(--paper); }
        .fm-child:last-child { margin-bottom:0; }
        .fm-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
        @media (max-width:640px){ .fm-grid{ grid-template-columns:1fr; } }

        .fm-field label { display:block; font-size:14px; font-weight:800; color:var(--ink-soft); margin-bottom:6px; }
        .fm-field .opt { color:var(--ink-faint); font-weight:700; text-transform:none; letter-spacing:0; }
        .fm-field input { width:100%; min-height:48px; font-family:'Nunito',sans-serif; font-size:16px; color:var(--ink); background:var(--paper-2); border:1px solid var(--line); border-radius:11px; padding:10px 13px; }
        .fm-field input:focus { outline:none; border-color:var(--teal); box-shadow:0 0 0 3px var(--teal-tint); }
        .fm-err { color:var(--danger,#b42318); font-size:14px; font-weight:700; margin:6px 0 0; }

        .fm-btn { display:inline-flex; align-items:center; gap:8px; min-height:46px; font-family:'Nunito',sans-serif; font-size:15px; font-weight:800; cursor:pointer; color:#fff; background:var(--sea); border:none; border-radius:11px; padding:10px 18px; margin-top:12px; }
        @media (hover: hover) { .fm-btn:hover { background:var(--sea-deep); } }
        .fm-btn-out { color:var(--teal-deep); background:var(--paper-2); border:1px solid var(--line); }
        .fm-btn-danger { color:#fff; background:#b42318; padding:0 14px; font-size:14px; margin:0; }
        .fm-flash { background:var(--good-tint,#e6f6ee); border:1px solid var(--good,#2e9e6b); color:var(--good,#1f7a51); border-radius:11px; padding:12px 16px; margin-bottom:16px; font-weight:700; font-size:14px; }

        .fm-cp { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 0; border-bottom:1px solid var(--line); }
        .fm-cp:last-child { border-bottom:0; }
        .fm-cp .who { font-size:14px; }
        .fm-cp .who b { color:var(--ink); }
        .fm-cp .who span { color:var(--ink-faint); }
        .fm-badge { display:inline-flex; align-items:center; gap:5px; padding:3px 9px; border-radius:999px; font-size:13px; font-weight:800; background:var(--amber-tint,#fdf0d5); color:#6b4400; }
        .fm-empty { font-size:14px; color:var(--ink-faint); font-style:italic; }

        /* PU-04: Family — each child as a compact card, the other parent, and your account. */
        .fm-kid-h { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
        .fm-av { width:44px; height:44px; border-radius:50%; flex:none; display:flex; align-items:center; justify-content:center; font-family:'Fredoka',sans-serif; font-weight:600; font-size:20px; }
        .fm-av.c0 { background:#fde68a; color:#4a3300; } .fm-av.c1 { background:#a5f3fc; color:#0c2440; } .fm-av.c2 { background:#fbcfe8; color:#5b1238; }
        .fm-kid-h b { font-family:'Fredoka',sans-serif; font-size:19px; font-weight:600; color:var(--ink); }
        .fm-field select { width:100%; min-height:48px; font-family:'Nunito',sans-serif; font-size:16px; color:var(--ink); background:var(--paper-2); border:1px solid var(--line); border-radius:11px; padding:10px 13px; }
        .fm-more > summary { display:flex; align-items:center; min-height:44px; cursor:pointer; color:var(--sea); font-weight:800; font-size:15px; list-style:none; }
        .fm-more > summary::-webkit-details-marker { display:none; }
        .fm-rows a { display:flex; align-items:center; gap:12px; min-height:56px; border-top:1px solid var(--line); text-decoration:none; color:var(--ink); font-weight:800; font-size:16px; }
        .fm-rows a:first-child { border-top:0; }
        .fm-rows .ic { width:36px; height:36px; border-radius:12px; flex:none; background:var(--sea-tint); color:var(--sea); display:flex; align-items:center; justify-content:center; }
        .fm-rows small { display:block; font-size:14px; font-weight:600; color:var(--ink-faint); }
        /* Fix pass: Family in the Voyage's look — visual cards, chips, sheets. */
        .fm-sec { font-family:'Fredoka',sans-serif; font-size:19px; font-weight:600; color:var(--ink); margin:20px 4px 10px; }
        .fm-kids { display:flex; flex-direction:column; gap:10px; }
        .fm-kid { display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:12px; background:var(--paper-2); border-radius:22px; padding:14px; box-shadow:var(--shadow-sm); }
        .fm-kid .fm-av { width:52px; height:52px; font-size:22px; }
        .fm-kid-b b { font-family:'Fredoka',sans-serif; font-size:19px; font-weight:600; color:var(--ink); }
        .fm-chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:4px; }
        .fm-chip { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:999px; font-size:13px; font-weight:800; background:var(--sea-tint); color:var(--sea-deep); }
        .fm-chip.gold { background:#fef3c7; color:#6b4400; }
        .fm-ring { position:relative; width:48px; height:48px; }
        .fm-ring svg { width:48px; height:48px; }
        .fm-ring em { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-style:normal; font-family:'Fredoka',sans-serif; font-weight:600; font-size:17px; color:var(--ink); }
        .fm-isles { display:flex; flex-direction:column; align-items:center; gap:2px; }
        .fm-isles small { font-size:12px; font-weight:800; color:var(--ink-faint); }
        .fm-acts { grid-column:1 / -1; display:flex; flex-wrap:wrap; gap:8px; }
        .fm-acts .g-btn { min-height:44px; padding:0 16px; font-size:15px; }
        .fm-add { display:flex; align-items:center; justify-content:center; gap:8px; width:100%; min-height:56px; border-radius:22px; border:2px dashed #9cc3db; background:transparent; color:var(--sea-deep); font-family:'Nunito',sans-serif; font-weight:800; font-size:16px; text-decoration:none; cursor:pointer; }
        .fm-rows { background:var(--paper-2); border-radius:22px; padding:4px 16px; box-shadow:var(--shadow-sm); }
        .fm-sheet-bg { position:fixed; inset:0; z-index:300; background:rgba(6,24,46,.55); display:flex; align-items:flex-end; justify-content:center; }
        .fm-sheet { width:100%; max-width:520px; max-height:90vh; overflow:auto; background:var(--paper-2); border-radius:26px 26px 0 0; padding:18px 18px calc(22px + env(safe-area-inset-bottom)); display:flex; flex-direction:column; gap:12px; }
        .fm-sheet h2 { font-family:'Fredoka',sans-serif; font-size:22px; font-weight:600; margin:0; }
        .fm-sheet .g-btn { width:100%; }
    </style>

    <h1 class="g-page-h">Family</h1>

    @if ($flash)
        <div class="fm-flash" role="status">{{ $flash }}</div>
    @endif

    {{-- Children: a visual card each — avatar, island ring, class and SEA chips; edits open a sheet. --}}
    <h2 class="fm-sec">Children</h2>
    <div class="fm-kids">
        @forelse ($students as $child)
            @php
                $card = $cards[$child->id];
                $circ = 2 * M_PI * 20;
                $pct = $card['total'] > 0 ? $card['conquered'] / $card['total'] : 0;
            @endphp
            <div class="fm-kid" wire:key="child-{{ $child->id }}">
                <span class="fm-av c{{ $loop->index % 3 }}" aria-hidden="true">{{ mb_strtoupper(mb_substr($child->name, 0, 1)) }}</span>
                <div class="fm-kid-b">
                    <b>{{ $child->name }}</b>
                    <div class="fm-chips">
                        @if ($card['standard'])<span class="fm-chip"><x-guardian.icon name="school" :size="14" />Std {{ $card['standard'] }}</span>@endif
                        <span class="fm-chip gold"><x-guardian.icon name="calendar" :size="14" />{{ $card['sea'] ? 'SEA '.$card['sea'] : 'SEA year?' }}</span>
                    </div>
                </div>
                {{-- Polish pass: the ring only once an island is conquered, captioned — never a bare "0". --}}
                @if ($card['conquered'] > 0)
                    <span class="fm-isles" role="img" aria-label="{{ $card['conquered'] }} of {{ $card['total'] }} islands" data-testid="isle-ring">
                        <span class="fm-ring">
                            <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="var(--sea-tint)" stroke-width="6"/><circle cx="24" cy="24" r="20" fill="none" stroke="var(--amber)" stroke-width="6" stroke-linecap="round" stroke-dasharray="{{ round($circ, 2) }}" stroke-dashoffset="{{ round($circ * (1 - $pct), 2) }}" transform="rotate(-90 24 24)"/></svg>
                            <em>{{ $card['conquered'] }}</em>
                        </span>
                        <small>{{ $card['conquered'] === 1 ? 'Isle' : 'Isles' }}</small>
                    </span>
                @else
                    <span></span>
                @endif
                <div class="fm-acts">
                    <button type="button" class="g-btn g-btn-out" wire:click="edit({{ $child->id }})"><x-guardian.icon name="pen" :size="16" /> Edit</button>
                    <a href="{{ route('guardian.children') }}" class="g-btn g-btn-out"><x-guardian.icon name="key" :size="16" /> Login and password</a>
                </div>
            </div>
        @empty
            <p class="fm-empty">No children yet.</p>
        @endforelse
        <a href="{{ route('child.setup') }}" class="fm-add"><x-guardian.icon name="plus" :size="20" /> Add a child</a>
    </div>

    {{-- The other parent: one card with their relationship icon; the invite is a sheet. --}}
    <h2 class="fm-sec">The other parent</h2>
    @if ($coParent)
        <div class="fm-kid" wire:key="cp-{{ $coParent->id }}">
            <span class="fm-av c1" aria-hidden="true"><x-guardian.icon :name="in_array($coParent->relationship, ['grandparent', 'aunt_uncle', 'sibling'], true) ? 'users' : 'heart'" :size="20" /></span>
            <div class="fm-kid-b">
                <b>{{ $coParent->name }}</b>
                <div class="fm-chips">
                    @if ($coParent->relationship)<span class="fm-chip">{{ \App\Models\GuardianProfile::relationshipLabel($coParent->relationship) }}</span>@endif
                    <span class="fm-chip gold">{{ ucfirst($coParent->status) }}</span>
                </div>
            </div>
            <div class="fm-acts">
                <button type="button" class="g-btn g-btn-quiet"
                        wire:click="removeCoParent({{ $coParent->id }})"
                        wire:confirm="Remove {{ $coParent->name }} as the other parent?">Remove</button>
            </div>
        </div>
    @else
        <button type="button" class="fm-add" wire:click="invite"><x-guardian.icon name="mail" :size="20" /> Invite the other parent</button>
    @endif

    {{-- PU-04: the parent's own account lives under Family — icon rows. --}}
    <h2 class="fm-sec">You</h2>
    <nav class="fm-rows" aria-label="Your account">
        <a href="{{ route('guardian.account') }}#profile"><span class="ic"><x-guardian.icon name="user" :size="18" /></span><span>Profile<small>{{ $guardian->name }}</small></span></a>
        <a href="{{ route('guardian.account') }}#updates"><span class="ic"><x-guardian.icon name="bell" :size="18" /></span><span>Updates<small>{{ \App\Models\GuardianProfile::DIGEST_FREQUENCIES[$guardian->guardianProfile?->frequency() ?? \App\Models\GuardianProfile::DIGEST_DEFAULT] }}</small></span></a>
        <a href="{{ route('guardian.account') }}#billing"><span class="ic"><x-guardian.icon name="card" :size="18" /></span><span>Billing</span></a>
    </nav>

    {{-- Sheets (server-rendered; no Alpine around the buttons). --}}
    @if ($editing && isset($children[$editing]))
        @php($ed = $students->firstWhere('id', $editing))
        <div class="fm-sheet-bg" role="dialog" aria-modal="true" aria-labelledby="fm-sheet-h">
            <form class="fm-sheet" wire:submit="saveChild({{ $editing }})">
                <h2 id="fm-sheet-h">Edit {{ $ed->name }}</h2>
                <div class="fm-field">
                    <label for="child-{{ $editing }}-name">Name</label>
                    <input id="child-{{ $editing }}-name" type="text" wire:model="children.{{ $editing }}.name">
                    @error("children.{$editing}.name") <p class="fm-err">{{ $message }}</p> @enderror
                </div>
                <div class="fm-field">
                    <label for="child-{{ $editing }}-target_sea_year">SEA year</label>
                    <select id="child-{{ $editing }}-target_sea_year" wire:model="children.{{ $editing }}.target_sea_year" @if ($focusSeaYear) autofocus data-deep-focus @endif>
                        <option value="">Not set</option>
                        @php($years = \App\Services\Onboarding\SeaYears::options())
                        @if ($ed->target_sea_year && ! isset($years[$ed->target_sea_year]))<option value="{{ $ed->target_sea_year }}">{{ $ed->target_sea_year }}</option>@endif
                        @foreach ($years as $year => $label)<option value="{{ $year }}">{{ $label }}</option>@endforeach
                    </select>
                    @error("children.{$editing}.target_sea_year") <p class="fm-err">{{ $message }}</p> @enderror
                </div>
                <div class="fm-grid">
                    <div class="fm-field">
                        <label for="child-{{ $editing }}-current_school">School <span class="opt">(optional)</span></label>
                        <input id="child-{{ $editing }}-current_school" type="text" wire:model="children.{{ $editing }}.current_school">
                        @error("children.{$editing}.current_school") <p class="fm-err">{{ $message }}</p> @enderror
                    </div>
                    <div class="fm-field">
                        <label for="child-{{ $editing }}-birth_year">Birth year <span class="opt">(optional)</span></label>
                        <input id="child-{{ $editing }}-birth_year" type="number" min="2005" max="{{ now()->year }}" wire:model="children.{{ $editing }}.birth_year">
                        @error("children.{$editing}.birth_year") <p class="fm-err">{{ $message }}</p> @enderror
                    </div>
                </div>
                <button type="submit" class="g-btn">Save</button>
                <button type="button" class="g-btn g-btn-quiet" wire:click="closeSheet">Cancel</button>
            </form>
        </div>
    @elseif ($inviting && ! $coParent)
        <div class="fm-sheet-bg" role="dialog" aria-modal="true" aria-labelledby="fm-sheet-h">
            <form class="fm-sheet" wire:submit="addCoParent">
                <h2 id="fm-sheet-h">Invite the other parent</h2>
                <div class="fm-field">
                    <label for="co-name">Their name</label>
                    <input id="co-name" type="text" wire:model="coName" placeholder="e.g. Marcus Thomas">
                    @error('coName') <p class="fm-err">{{ $message }}</p> @enderror
                </div>
                <div class="fm-field">
                    <label for="co-email">Their email</label>
                    <input id="co-email" type="email" wire:model="coEmail" placeholder="them@example.com">
                    @error('coEmail') <p class="fm-err">{{ $message }}</p> @enderror
                </div>
                <div class="fm-field">
                    <label for="co-relationship">They are <span class="opt">(optional)</span></label>
                    <select id="co-relationship" wire:model="coRelationship">
                        <option value="">Choose</option>
                        @foreach (\App\Models\GuardianProfile::RELATIONSHIPS as $key => $label)<option value="{{ $key }}">{{ $label }}</option>@endforeach
                    </select>
                    @error('coRelationship') <p class="fm-err">{{ $message }}</p> @enderror
                </div>
                <button type="submit" class="g-btn">Send invitation</button>
                <button type="button" class="g-btn g-btn-quiet" wire:click="closeSheet">Cancel</button>
            </form>
        </div>
    @endif
    {{-- Audit r2 N9: a link to #child-{id}-{field} (Home's "Set the SEA year") lands on that field, focused. --}}
    <script>
        (function () {
            var field = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
            // Polish pass: a bare ?edit= deep link opens the sheet on the SEA year field.
            field = field || document.querySelector('[data-deep-focus]');
            if (field && field.matches('input, select')) {
                field.scrollIntoView({ block: 'center' });
                field.focus({ preventScroll: true });
            }
        })();
    </script>
</div>

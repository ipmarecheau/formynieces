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

        /* Family tree illustration */
        .fm-tree { overflow-x:auto; padding:8px 0 4px; margin-bottom:16px; }
        .fm-tree-inner { min-width:max-content; margin:0 auto; text-align:center; }
        .fm-parents { display:inline-flex; align-items:center; gap:16px; }
        .fm-amp { color:var(--ink-faint); font-weight:800; font-size:16px; }
        .fm-node { border:1.5px solid var(--line); border-radius:12px; padding:9px 14px; background:var(--paper-2); min-width:118px; box-shadow:var(--shadow-sm); }
        .fm-node .role { display:block; font-size:13px; font-weight:800; color:var(--teal-deep); }
        .fm-node .nm { display:block; font-weight:800; color:var(--ink); font-size:14px; margin-top:2px; }
        .fm-node .meta { display:block; font-size:13px; color:var(--ink-faint); margin-top:1px; }
        .fm-node.is-guardian { border-color:var(--teal); }
        .fm-node.is-child { border-color:var(--amber); }
        .fm-node.is-placeholder { border-style:dashed; background:transparent; }
        .fm-node.is-placeholder .nm { color:var(--ink-faint); font-weight:700; }
        @media (max-width:640px) {
            /* Let names wrap so both parents always fit across a phone. */
            .fm-tree-inner { min-width:0; }
            .fm-parents, .fm-branch { display:flex; justify-content:center; flex-wrap:wrap; gap:10px; }
            .fm-parents { flex-wrap:nowrap; }
            .fm-node { min-width:0; padding:9px 10px; overflow-wrap:anywhere; }
            .fm-parents .fm-node { flex:1 1 0; }
            .fm-node .role { letter-spacing:.02em; }
        }
        .fm-trunk { width:2px; height:20px; background:var(--line); margin:2px auto 0; }
        .fm-branch { position:relative; display:inline-flex; gap:16px; padding-top:20px; }
        .fm-branch::before { content:''; position:absolute; top:0; left:24px; right:24px; height:2px; background:var(--line); }
        .fm-branch.solo::before { display:none; }
        .fm-kid { position:relative; }
        .fm-kid::before { content:''; position:absolute; top:-20px; left:50%; width:2px; height:20px; background:var(--line); transform:translateX(-50%); }
    </style>

    <a href="{{ route('guardian.account') }}" class="g-btn g-btn-quiet" style="margin-left:-6px;">← Settings</a>
    <div class="fm-head">
        <h1 class="fm-h1">Family</h1>
        <p class="fm-sub">Your children's details and the other parent.</p>
    </div>

    @if ($flash)
        <div class="fm-flash" role="status">{{ $flash }}</div>
    @endif

    {{-- Family tree illustration --}}
    <div class="fm-card">
        <div class="fm-tree">
            <div class="fm-tree-inner">
                <div class="fm-parents">
                    <div class="fm-node is-guardian">
                        <span class="role">You</span>
                        <span class="nm">{{ $guardian->name }}</span>
                    </div>
                    <span class="fm-amp">&amp;</span>
                    @if ($coParent)
                        <div class="fm-node is-guardian">
                            <span class="role">{{ $coParent->relationship ?: 'Other parent' }}</span>
                            <span class="nm">{{ $coParent->name }}</span>
                            <span class="meta">{{ ucfirst($coParent->status) }}</span>
                        </div>
                    @else
                        <div class="fm-node is-placeholder">
                            <span class="role">Other parent</span>
                            <span class="nm">Not added yet</span>
                        </div>
                    @endif
                </div>

                @if ($students->isNotEmpty())
                    <div class="fm-trunk"></div>
                    <div class="fm-branch {{ $students->count() === 1 ? 'solo' : '' }}">
                        @foreach ($students as $child)
                            <div class="fm-kid">
                                <div class="fm-node is-child">
                                    <span class="role">Child</span>
                                    <span class="nm">{{ $child->name }}</span>
                                    @if ($child->birth_year)<span class="meta">Born {{ $child->birth_year }}</span>@endif
                                </div>
                            </div>
                        @endforeach
                    </div>
                @endif
            </div>
        </div>
    </div>

    {{-- Children --}}
    <div class="fm-card">
        <h2>Children</h2>
        <p class="fm-note">Only the name is required — birth year and school are optional and can be added anytime.</p>

        @forelse ($students as $child)
            <div class="fm-child" wire:key="child-{{ $child->id }}">
                <div class="fm-grid">
                    <div class="fm-field">
                        <label for="child-{{ $child->id }}-name">Name</label>
                        <input id="child-{{ $child->id }}-name" type="text" wire:model="children.{{ $child->id }}.name">
                        @error("children.{$child->id}.name") <p class="fm-err">{{ $message }}</p> @enderror
                    </div>
                    <div class="fm-field">
                        <label for="child-{{ $child->id }}-birth_year">Birth year <span class="opt">(optional)</span></label>
                        <input id="child-{{ $child->id }}-birth_year" type="number" min="2005" max="{{ now()->year }}" placeholder="e.g. 2016"
                               wire:model="children.{{ $child->id }}.birth_year">
                        @error("children.{$child->id}.birth_year") <p class="fm-err">{{ $message }}</p> @enderror
                    </div>
                    <div class="fm-field">
                        <label for="child-{{ $child->id }}-current_school">Current school <span class="opt">(optional)</span></label>
                        <input id="child-{{ $child->id }}-current_school" type="text" placeholder="e.g. St. Mary&#39;s Government"
                               wire:model="children.{{ $child->id }}.current_school">
                        @error("children.{$child->id}.current_school") <p class="fm-err">{{ $message }}</p> @enderror
                    </div>
                    <div class="fm-field">
                        <label for="child-{{ $child->id }}-target_sea_year">SEA exam year <span class="opt">(sets the plan's deadline)</span></label>
                        <input id="child-{{ $child->id }}-target_sea_year" type="number" min="2025" max="2035" placeholder="e.g. 2027"
                               wire:model="children.{{ $child->id }}.target_sea_year">
                        @error("children.{$child->id}.target_sea_year") <p class="fm-err">{{ $message }}</p> @enderror
                    </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
                    <button type="button" class="fm-btn" wire:click="saveChild({{ $child->id }})">Save {{ $child->name }}</button>
                    <a href="{{ route('guardian.children') }}" class="fm-btn fm-btn-out" style="text-decoration:none;"><x-guardian.icon name="key" :size="18" /> Login and password</a>
                </div>
            </div>
        @empty
            <p class="fm-empty">No children yet.</p>
        @endforelse

        <a href="{{ route('child.setup') }}" wire:navigate class="fm-btn fm-btn-out" style="display:inline-block; text-decoration:none;"><x-guardian.icon name="plus" :size="18" /> Add another child</a>
    </div>

    {{-- Co-parent --}}
    <div class="fm-card">
        <h2>The other parent</h2>
        <p class="fm-note">You can add one other parent or guardian. They'll get an email to join with this address.</p>

        @if ($coParent)
            <div class="fm-cp" wire:key="cp-{{ $coParent->id }}">
                <div class="who">
                    <b>{{ $coParent->name }}</b> <span>· {{ $coParent->email }}</span>
                    @if ($coParent->relationship)<span>· {{ $coParent->relationship }}</span>@endif
                    <div style="margin-top:4px;"><span class="fm-badge">{{ ucfirst($coParent->status) }}</span></div>
                </div>
                <button type="button" class="fm-btn fm-btn-danger"
                        wire:click="removeCoParent({{ $coParent->id }})"
                        wire:confirm="Remove {{ $coParent->name }} as the other parent?">Remove</button>
            </div>
        @else
        <form wire:submit="addCoParent">
            <div class="fm-grid">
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
                    <label for="co-relationship">Relationship <span class="opt">(optional)</span></label>
                    <input id="co-relationship" type="text" wire:model="coRelationship" placeholder="e.g. Father, Aunt">
                    @error('coRelationship') <p class="fm-err">{{ $message }}</p> @enderror
                </div>
            </div>
            <button type="submit" class="fm-btn">Send invitation</button>
        </form>
        @endif
    </div>
    {{-- Audit r2 N9: a link to #child-{id}-{field} (Home's "Set the SEA year") lands on that field, focused. --}}
    <script>
        (function () {
            var field = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
            if (field && field.matches('input, select')) {
                field.scrollIntoView({ block: 'center' });
                field.focus({ preventScroll: true });
            }
        })();
    </script>
</div>

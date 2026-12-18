<div>
    @if ($open)
        <style>
            /* Audit r2 N10/P2: the parent app's components — 14px+ sentence-case labels, sea primary. */
            .fpw { border:1px solid var(--line); border-radius:18px; background:var(--paper-2); padding:18px 20px; box-shadow:var(--shadow-sm); margin-bottom:16px; }
            .fpw-eyebrow { font-size:14px; font-weight:800; color:var(--ink-faint); margin:0; }
            .fpw-h { font-size:19px; font-weight:800; color:var(--ink); margin:4px 0 4px; }
            .fpw-sub { font-size:15px; color:var(--ink-soft); margin:0 0 16px; line-height:1.5; }
            .fpw-label { display:block; font-size:14px; font-weight:800; color:var(--ink-soft); margin:0 0 6px; }
            .fpw-input { width:100%; min-height:48px; padding:10px 13px; border:1px solid #b9c6d3; border-radius:11px; font-family:inherit; font-size:16px; color:var(--ink); background:var(--paper-2); }
            .fpw-input:focus { outline:none; border-color:var(--sea); box-shadow:0 0 0 3px var(--sea-tint); }
            .fpw-hint { font-size:14px; color:var(--ink-faint); margin:6px 0 0; }
            .fpw-err { font-size:14px; color:var(--danger); font-weight:700; margin:6px 0 0; }
            .fpw-chips { display:flex; flex-wrap:wrap; gap:8px; }
            .fpw-chip { min-height:44px; display:inline-flex; align-items:center; gap:8px; font-size:15px; font-weight:700; color:var(--ink-soft); background:var(--paper); border:1px solid var(--line); border-radius:999px; padding:7px 14px; cursor:pointer; }
            .fpw-chip input { accent-color:var(--sea); width:20px; height:20px; }
            .fpw-acc { border:1px solid var(--line); border-radius:12px; padding:0; margin-top:8px; background:var(--paper); }
            .fpw-acc[open] { padding-bottom:10px; }
            .fpw-acc-sum { min-height:48px; cursor:pointer; list-style:none; padding:11px 13px; font-size:15px; font-weight:800; color:var(--ink); display:flex; justify-content:space-between; align-items:center; gap:8px; }
            .fpw-acc-sum::-webkit-details-marker { display:none; }
            .fpw-acc-sum::after { content:"Show"; color:var(--sea-deep); font-size:14px; flex:none; }
            .fpw-acc[open] > .fpw-acc-sum::after { content:"Hide"; }
            .fpw-acc-sub { margin:0 13px; }
            .fpw-actions { display:flex; gap:10px; margin-top:18px; }
            .fpw-actions .g-btn { flex:1; }
        </style>

        <section class="fpw" aria-label="Finish your profile">
            <p class="fpw-eyebrow">Optional · finish your profile</p>
            <h2 class="fpw-h">A couple of quick extras</h2>
            <p class="fpw-sub">Both logins are ready — this just helps us tailor things. You can skip it and do it anytime.</p>

            <div style="margin-bottom:14px;">
                <label class="fpw-label" for="fpw-name">Your name (parent / guardian)</label>
                <input type="text" id="fpw-name" class="fpw-input" wire:model="name" placeholder="e.g. Maria Thomas" autocomplete="name">
                @error('name') <p class="fpw-err">{{ $message }}</p> @enderror
            </div>

            <div>
                <label class="fpw-label" for="fpw-phone">Your mobile (WhatsApp) — optional</label>
                <input type="tel" id="fpw-phone" class="fpw-input" wire:model="phone" placeholder="+1 868 555 1234" autocomplete="tel" inputmode="tel">
                <p class="fpw-hint">With your country code. We'll only use it for account updates.</p>
                @error('phone') <p class="fpw-err">{{ $message }}</p> @enderror
            </div>

            @php ($strands = $this->strandsBySubject())
            @if (! empty($strands))
                <details class="fpw-acc" style="margin-top:16px;">
                    <summary class="fpw-acc-sum">Areas {{ $childFirstName ?? 'your child' }} finds tricky?</summary>
                    <p class="fpw-hint" style="margin:8px 0 4px;">Leave this closed if nothing stands out — the placement check finds the rest. Saved for {{ $childFirstName ?? 'your child' }} only.</p>
                    @foreach ($strands as $subject => $subjectStrands)
                        <details class="fpw-acc fpw-acc-sub">
                            <summary class="fpw-acc-sum">{{ \App\Services\Guardian\ChildProgressReport::SUBJECTS[$subject] ?? $subject }}</summary>
                            <div class="fpw-chips" style="margin-top:8px;">
                                @foreach ($subjectStrands as $strand)
                                    <label class="fpw-chip">
                                        <input type="checkbox" wire:model="weakAreas" value="{{ $strand }}">
                                        {{ $strand }}
                                    </label>
                                @endforeach
                            </div>
                        </details>
                    @endforeach
                </details>
            @endif

            {{-- Primary actions stay directly in view — the checklist above is collapsed so it never pushes them below the fold. --}}
            <div class="fpw-actions">
                <button type="button" class="g-btn" wire:click="save">Save</button>
                <button type="button" class="g-btn g-btn-out" style="flex:none;" wire:click="skip">Skip for now</button>
            </div>
        </section>
    @endif
</div>

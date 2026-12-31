<div>
    <style>
        .ac-rows { display:flex; flex-direction:column; }
        .ac-row { display:flex; justify-content:space-between; gap:16px; padding:12px 0; border-top:1px solid var(--line); font-size:16px; }
        .ac-row:first-child { border-top:0; }
        .ac-row .k { color:var(--ink-faint); font-weight:700; white-space:nowrap; }
        .ac-row .v { color:var(--ink); font-weight:800; text-align:right; }
        .ac-table { width:100%; border-collapse:collapse; font-size:15px; }
        .ac-table th { text-align:left; font-size:14px; font-weight:800; color:var(--ink-faint); padding:8px 10px; border-bottom:1px solid var(--line); }
        .ac-table td { padding:10px; border-bottom:1px solid var(--line); color:var(--ink); }
        .ac-table tr:last-child td { border-bottom:0; }
        .ac-danger { border-color:#f0c9c2; }
        /* Fix pass: each part is an icon row; its form opens on tap (no raw forms on first view). */
        .ac-sec { padding:4px 16px; }
        .ac-sec > summary { display:flex; align-items:center; gap:12px; min-height:56px; cursor:pointer; list-style:none; }
        .ac-sec > summary::-webkit-details-marker { display:none; }
        .ac-sec > summary .ic { width:36px; height:36px; border-radius:12px; flex:none; background:var(--sea-tint); color:var(--sea); display:flex; align-items:center; justify-content:center; }
        .ac-sec > summary .t { flex:1; font-weight:800; font-size:16px; color:var(--ink); }
        .ac-sec > summary .t small { display:block; font-size:14px; font-weight:600; color:var(--ink-faint); }
        .ac-sec[open] { padding-bottom:16px; }
        .ac-danger h2 { color:#a3190f; }
        .ac-cols { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; align-items:start; }
        @media (max-width:900px) { .ac-cols { grid-template-columns:minmax(0,1fr); } }
        @media (max-width:600px) { .ac-table thead { display:none; } .ac-table tr { display:grid; padding:8px 0; border-bottom:1px solid var(--line); } .ac-table td { border:0; padding:2px 0; } }
    </style>

    <a href="{{ route('guardian.family') }}" class="g-btn g-btn-quiet" style="margin-left:-6px;">← Family</a>
    <h1 class="g-page-h">Your account</h1>

    @if ($flash)
        <div class="g-flash" role="status">{{ $flash }}</div>
    @endif

    <div class="ac-cols">
        <div>
            {{-- PU-10: how the parent hears from us — channels, how often, quiet hours. --}}
            <details wire:ignore.self class="g-card ac-sec" id="updates" style="scroll-margin-top:80px;">
                <summary><span class="ic"><x-guardian.icon name="bell" :size="18" /></span><span class="t">Updates<small>{{ \App\Models\GuardianProfile::DIGEST_FREQUENCIES[$frequency] ?? '' }}</small></span></summary>
                <div class="g-btns" role="group" aria-label="Channels" style="margin:10px 0 12px;">
                    @foreach (\App\Models\GuardianProfile::offeredChannels() as $key => $label)
                        <button type="button" class="g-btn {{ in_array($key, $channels, true) ? '' : 'g-btn-out' }}" aria-pressed="{{ in_array($key, $channels, true) ? 'true' : 'false' }}" wire:click="toggleChannel('{{ $key }}')">{{ $label }}</button>
                    @endforeach
                </div>
                @error('channels') <p class="g-err">{{ $message }}</p> @enderror
                <div class="g-field">
                    <label for="ac-freq">How often</label>
                    <select id="ac-freq" wire:model="frequency">
                        @foreach (\App\Models\GuardianProfile::DIGEST_FREQUENCIES as $key => $label)<option value="{{ $key }}">{{ $label }}</option>@endforeach
                    </select>
                </div>
                <div class="ac-cols" style="gap:10px;">
                    <div class="g-field"><label for="ac-qs">Quiet from</label><input id="ac-qs" type="time" wire:model="quietStart"></div>
                    <div class="g-field"><label for="ac-qe">Quiet until</label><input id="ac-qe" type="time" wire:model="quietEnd"></div>
                </div>
                <button type="button" class="g-btn" wire:click="saveUpdates">Save updates</button>
            </details>

            <details wire:ignore.self class="g-card ac-sec" id="billing" style="scroll-margin-top:80px;">
                <summary><span class="ic"><x-guardian.icon name="card" :size="18" /></span><span class="t">Billing</span></summary>
                <div class="ac-rows">
                    <div class="ac-row"><span class="k">Plan</span><span class="v">{{ $billing['plan'] }}</span></div>
                    <div class="ac-row"><span class="k">Status</span><span class="v"><span class="g-badge {{ $billing['tone'] }}">{{ $billing['status'] }}</span></span></div>
                    @if ($billing['next'])
                        <div class="ac-row"><span class="k">First bill</span><span class="v">{{ $billing['next'] }}</span></div>
                    @endif
                    <div class="ac-row"><span class="k">Payment</span><span class="v" style="font-weight:600;">{{ $billing['method'] }}</span></div>
                </div>
                <p class="g-muted" style="margin-top:10px;">Questions about a bill? <a href="{{ route('contact') }}" style="display:inline-flex; align-items:center; min-height:44px; color:var(--teal-deep); font-weight:800;">Contact us</a>.</p>

                <h3 style="font-size:17px; margin:18px 0 6px;">Billing history</h3>
                @if ($invoices->isEmpty())
                    <p class="g-muted">No invoices yet.</p>
                @else
                    <table class="ac-table">
                        <thead><tr><th>Invoice</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
                        <tbody>
                            @foreach ($invoices as $invoice)
                                <tr>
                                    <td>{{ $invoice->number }}</td>
                                    <td>{{ $invoice->issued_at?->format('j M Y') }}</td>
                                    <td>{{ $invoice->formattedAmount() }}</td>
                                    <td><span class="g-badge {{ $invoice->status === 'paid' ? 'good' : ($invoice->status === 'due' ? 'warn' : '') }}">{{ ucfirst($invoice->status) }}</span></td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                @endif
            </details>
        </div>

        <div>
            <details wire:ignore.self class="g-card ac-sec" id="profile" style="scroll-margin-top:80px;">
                <summary><span class="ic"><x-guardian.icon name="user" :size="18" /></span><span class="t">Profile<small>{{ $name }}</small></span></summary>
                <p class="g-muted" style="margin-bottom:14px;">Changing your email asks you to confirm the new address.</p>
                <form wire:submit="updateProfile">
                    <div class="g-field">
                        <label for="ac-name">Your name</label>
                        <input id="ac-name" type="text" wire:model="name" autocomplete="name">
                        @error('name') <p class="g-err">{{ $message }}</p> @enderror
                    </div>
                    <div class="g-field">
                        <label for="ac-email">Email address</label>
                        <input id="ac-email" type="email" wire:model="email" autocomplete="email">
                        @error('email') <p class="g-err">{{ $message }}</p> @enderror
                        @unless ($user->hasVerifiedEmail())
                            <p class="g-muted" style="margin-top:6px;">This email is not confirmed yet.</p>
                        @endunless
                    </div>
                    <div class="g-field">
                        <label for="ac-phone">Mobile number (WhatsApp) <span class="opt">— optional</span></label>
                        <input id="ac-phone" type="tel" wire:model="phone" placeholder="+1 868 555 1234" autocomplete="tel" inputmode="tel">
                        @error('phone') <p class="g-err">{{ $message }}</p> @enderror
                    </div>
                    <button type="submit" class="g-btn">Save profile</button>
                </form>
            </details>

            <details wire:ignore.self class="g-card ac-sec" id="password" style="scroll-margin-top:80px;">
                <summary><span class="ic"><x-guardian.icon name="lock" :size="18" /></span><span class="t">Password</span></summary>
                @if ($isSocial)
                    <p class="g-p" style="margin-bottom:14px;">You signed in with {{ ucfirst($user->social_provider) }}, so there's no SmoothSeas password yet. We can email you a link to set one.</p>
                    <button type="button" class="g-btn g-btn-out" wire:click="sendPasswordLink">Email me a link to set a password</button>
                @else
                    <form wire:submit="updatePassword">
                        <div class="g-field">
                            <label for="ac-current">Current password</label>
                            <input id="ac-current" type="password" wire:model="current_password" autocomplete="current-password">
                            @error('current_password') <p class="g-err">{{ $message }}</p> @enderror
                        </div>
                        <div class="g-field">
                            <label for="ac-new">New password</label>
                            <input id="ac-new" type="password" wire:model="password" autocomplete="new-password">
                            @error('password') <p class="g-err">{{ $message }}</p> @enderror
                        </div>
                        <div class="g-field">
                            <label for="ac-confirm">Confirm new password</label>
                            <input id="ac-confirm" type="password" wire:model="password_confirmation" autocomplete="new-password">
                        </div>
                        <button type="submit" class="g-btn">Update password</button>
                    </form>
                @endif
            </details>

            <details wire:ignore.self class="g-card ac-sec" id="signed-in" style="scroll-margin-top:80px;">
                <summary><span class="ic"><x-guardian.icon name="logout" :size="18" /></span><span class="t">Signed in</span></summary>
                <p class="g-muted" style="overflow-wrap:anywhere;">Signed in as {{ $user->email }}</p>
                {{-- Audit r2 N14: Log out lives here, not in the phone's top bar. --}}
                <form method="POST" action="{{ route('logout') }}" style="margin-top:10px;">@csrf<button type="submit" class="g-btn g-btn-out"><x-guardian.icon name="logout" :size="18" /> Log out</button></form>
            </details>

            <details wire:ignore.self class="g-card ac-sec ac-danger" id="delete" style="scroll-margin-top:80px;">
                <summary><span class="ic"><x-guardian.icon name="trash" :size="18" /></span><span class="t">Delete account</span></summary>
                <p class="g-muted" style="margin-bottom:14px;">This permanently deletes your account and every linked child{{ $childNames ? ' ('.implode(', ', $childNames).')' : '' }}, with all their progress. It can't be undone. To take a break instead, pause learning on Progress.</p>
                {{-- Audit r2 N4: the confirmation sits on the form, where Livewire honours it for wire:submit. --}}
                <form wire:submit="deleteAccount"
                      wire:confirm="Permanently delete your account and every linked child{{ $childNames ? ' ('.implode(', ', $childNames).')' : '' }}, with all their progress? This can't be undone.">
                    @if ($isSocial)
                        <div class="g-field">
                            <label for="ac-delconfirm">Type DELETE to confirm</label>
                            <input id="ac-delconfirm" type="text" wire:model="delete_confirm" autocomplete="off" autocapitalize="characters">
                            @error('delete_confirm') <p class="g-err">{{ $message }}</p> @enderror
                        </div>
                    @else
                        <div class="g-field">
                            <label for="ac-del">Confirm your password</label>
                            <input id="ac-del" type="password" wire:model="delete_password" autocomplete="current-password">
                            @error('delete_password') <p class="g-err">{{ $message }}</p> @enderror
                        </div>
                    @endif
                    <button type="submit" class="g-btn g-btn-danger"><x-guardian.icon name="trash" :size="18" /> Delete my account</button>
                </form>
            </details>
        </div>
    </div>
    {{-- Family's rows link to #profile / #updates / #billing: open that part. --}}
    <script>
        (function () {
            var part = location.hash ? document.getElementById(location.hash.slice(1)) : null;
            if (part && part.tagName === 'DETAILS') { part.open = true; part.scrollIntoView({ block: 'start' }); }
        })();
    </script>
</div>

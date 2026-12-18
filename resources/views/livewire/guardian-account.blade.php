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
        .ac-danger h2 { color:#a3190f; }
        .ac-cols { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; align-items:start; }
        @media (max-width:900px) { .ac-cols { grid-template-columns:minmax(0,1fr); } }
        @media (max-width:600px) { .ac-table thead { display:none; } .ac-table tr { display:grid; padding:8px 0; border-bottom:1px solid var(--line); } .ac-table td { border:0; padding:2px 0; } }
    </style>

    <h1 class="g-page-h">Settings</h1>
    <p class="g-page-sub">Your children's learning, logins, and your account.</p>

    @if ($flash)
        <div class="g-flash" role="status">{{ $flash }}</div>
    @endif

    <div class="ac-cols">
        <div>
            {{-- PH-05: the chosen child's learning controls, with state and confirmations. --}}
            <livewire:guardian-learning-controls :child-id="$childId" :key="'glc-'.($childId ?? 0)" />

            <section class="g-card" aria-labelledby="fam-h">
                <h2 id="fam-h">Children</h2>
                <a href="{{ route('guardian.family') }}" class="g-row">
                    <x-guardian.icon name="home" />
                    <span class="g-row-t">Children's details and the other parent<span class="g-row-s">Names, school, SEA year, invite a co-parent</span></span>
                    <x-guardian.icon name="arrow" :size="18" />
                </a>
                <a href="{{ route('guardian.children') }}" class="g-row">
                    <x-guardian.icon name="key" />
                    <span class="g-row-t">Logins and passwords<span class="g-row-s">See or reset a child's password</span></span>
                    <x-guardian.icon name="arrow" :size="18" />
                </a>
                <a href="{{ route('child.setup') }}" class="g-row">
                    <x-guardian.icon name="plus" />
                    <span class="g-row-t">Add a child</span>
                    <x-guardian.icon name="arrow" :size="18" />
                </a>
            </section>

            <section class="g-card" aria-labelledby="bill-h">
                <h2 id="bill-h">Billing</h2>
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
            </section>
        </div>

        <div>
            <section class="g-card" aria-labelledby="prof-h">
                <h2 id="prof-h">Profile</h2>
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
            </section>

            <section class="g-card" aria-labelledby="pw-h">
                <h2 id="pw-h">Password</h2>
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
            </section>

            <section class="g-card" aria-labelledby="out-h">
                <h2 id="out-h">Signed in</h2>
                <p class="g-muted" style="overflow-wrap:anywhere;">Signed in as {{ $user->email }}</p>
                {{-- Audit r2 N14: Log out lives here, not in the phone's top bar. --}}
                <form method="POST" action="{{ route('logout') }}" style="margin-top:10px;">@csrf<button type="submit" class="g-btn g-btn-out"><x-guardian.icon name="logout" :size="18" /> Log out</button></form>
            </section>

            <section class="g-card ac-danger" aria-labelledby="del-h">
                <h2 id="del-h">Delete account</h2>
                <p class="g-muted" style="margin-bottom:14px;">This permanently deletes your account and every linked child{{ $childNames ? ' ('.implode(', ', $childNames).')' : '' }}, with all their progress. It can't be undone. To take a break instead, pause learning above.</p>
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
            </section>
        </div>
    </div>
</div>

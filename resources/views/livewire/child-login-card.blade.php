<div>
    <style>
        /* Audit r2 N10/P1: the parent app's own look — line icons, 14px+ sentence-case labels, no emoji. */
        .clc{border:1px solid var(--line);border-radius:18px;background:var(--paper-2);padding:18px 18px;box-shadow:var(--shadow-sm);}
        .clc-t{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:800;color:var(--ink);margin:0 0 6px;}
        .clc-t .g-ic{color:var(--sea);}
        .clc-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;}
        .clc-row + .clc-row{border-top:1px solid var(--line);}
        .clc-k{font-size:14px;color:var(--ink-faint);font-weight:800;margin:0;}
        .clc-v{font-size:16px;font-weight:800;color:var(--ink);margin:3px 0 0;font-variant-numeric:tabular-nums;letter-spacing:.02em;word-break:break-all;}
        .clc-obf{letter-spacing:2px;color:var(--ink-faint);}
        .clc-btns{display:flex;gap:6px;flex:none;}
        .clc-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-family:inherit;font-size:14px;font-weight:800;border:1px solid var(--line);border-radius:10px;min-height:44px;min-width:56px;padding:8px 12px;cursor:pointer;white-space:nowrap;color:var(--sea-deep);background:var(--paper-2);}
        .clc-reveal{background:var(--sea-tint);border-color:var(--sea-tint);}
        .clc-hint{font-size:14px;line-height:1.5;color:var(--ink-soft);font-weight:700;background:var(--paper);border-radius:12px;padding:10px 12px;margin:12px 0 0;}
        .clc-foot{display:flex;flex-direction:column;gap:8px;margin-top:12px;}
        .clc-foot a,.clc-foot button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;text-decoration:none;font-family:inherit;font-size:15px;font-weight:800;border-radius:12px;padding:10px;border:1px solid var(--line);color:var(--sea-deep);background:var(--paper-2);cursor:pointer;}
        .clc-foot a.clc-solid{background:var(--sea);color:#fff;border-color:var(--sea);}
        .clc-od{margin-top:12px;border:1px solid var(--line);border-radius:12px;background:var(--paper);padding:12px 13px;}
        .clc-od p{margin:0;}
        .clc-od-t{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:800;color:var(--ink);margin:0 0 8px;}
        .clc-od-url{font-size:15px;font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums;word-break:break-all;background:var(--paper-2);border:1px solid var(--line);border-radius:10px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:10px;}
        .clc-pair{margin-top:12px;border:1.5px solid var(--sea);border-radius:14px;padding:14px;background:var(--paper-2);}
        .clc-pair-code{font-size:32px;font-weight:800;letter-spacing:.3em;text-align:center;color:var(--ink);font-variant-numeric:tabular-nums;margin:4px 0 2px;}
        .clc-pair p{margin:0;font-size:14px;line-height:1.5;color:var(--ink-soft);font-weight:700;}
        .clc-pair a.clc-open,.clc-pair button{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;text-decoration:none;font-family:inherit;font-size:15px;font-weight:800;border-radius:12px;padding:10px;margin-top:10px;border:0;background:var(--sea);color:#fff;cursor:pointer;}
        .clc-get{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;}
        .clc-get a{flex:1 1 30%;display:flex;align-items:center;justify-content:center;min-height:44px;font-size:14px;font-weight:800;color:var(--sea-deep);background:var(--sea-tint);border-radius:10px;padding:8px 6px;text-decoration:none;}
        .clc-od ol{margin:9px 0 0;padding-left:20px;font-size:14px;color:var(--ink-soft);font-weight:700;line-height:1.6;}
    </style>

    <section class="clc" aria-label="Your child's login">
        @php $clcFirst = explode(' ', trim($child->name))[0]; @endphp
        <h2 class="clc-t"><x-guardian.icon name="key" /> {{ $clcFirst }}'s login</h2>

        <div class="clc-row">
            <div>
                <p class="clc-k">Login ID</p>
                <p class="clc-v" id="clc-id-{{ $child->id }}">{{ $child->email }}</p>
            </div>
            <button type="button" class="clc-btn clc-copy" onclick="clcCopy(this,'{{ $child->email }}')"><x-guardian.icon name="copy" :size="16" /> Copy</button>
        </div>

        <div class="clc-row">
            <div>
                <p class="clc-k">Password</p>
                <p class="clc-v">
                    @if ($password !== null)
                        <span id="clc-pw-{{ $child->id }}">{{ $password }}</span>
                    @else
                        <span class="clc-obf">••••••••••</span>
                    @endif
                </p>
            </div>
            <span class="clc-btns">
                @if ($password !== null)
                    <button type="button" class="clc-btn clc-copy" onclick="clcCopy(this,@js($password))">Copy</button>
                    <button type="button" class="clc-btn clc-reveal" wire:click="toggleReveal">Hide</button>
                @else
                    <button type="button" class="clc-btn clc-reveal" wire:click="toggleReveal"><x-guardian.icon name="eye" :size="16" /> Show</button>
                @endif
            </span>
        </div>

        @if ($password !== null)
            <button type="button" class="clc-btn clc-copy" style="width:100%;margin-top:10px;"
                onclick="clcDownload(@js($child->name), @js($child->email), @js($password), @js(route('student.login')))">
                <x-guardian.icon name="download" :size="16" /> Download {{ $clcFirst }}'s login (.txt)
            </button>
        @endif

        @php
            $inParentApp = \App\Support\NativeApp::for(request())->isApp();
        @endphp

        {{-- FR-05/06: the easy way in — a 6-digit code, on another device or this same phone. --}}
        <div class="clc-pair">
            <p class="clc-od-t"><x-guardian.icon name="phone" :size="18" /> SmoothSeas Kids app</p>
            @if ($pairCode)
                <div class="clc-pair-code" aria-label="Code {{ implode(' ', str_split($pairCode)) }}">{{ $pairCode }}</div>
                <p style="text-align:center;">Works once, until {{ $pairExpiresAt }}.</p>
                @if ($inParentApp)
                    <a class="clc-open" href="smoothseaskids://pair?code={{ $pairCode }}">Open the Kids app on this phone</a>
                    <p style="margin-top:8px;">On another phone or tablet, open SmoothSeas Kids and type the code.</p>
                @else
                    <p style="margin-top:6px;">Open SmoothSeas Kids (or <strong>smoothseas.org/go</strong>) on {{ $clcFirst }}'s device and type the code under <strong>“or use a code”</strong>.</p>
                    @include('partials.pair-qr', ['code' => $pairCode, 'name' => $clcFirst])
                @endif
            @else
                <p>Sign {{ $clcFirst }} in without typing the login: get a code, then type it into the Kids app.</p>
                <button type="button" wire:click="makePairCode">Get a Kids app code</button>
            @endif
            <p style="margin-top:10px;">Don't have the app yet?</p>
            <div class="clc-get">
                @foreach (\App\Support\AppLinks::forRequest()->for('kids') as $link)
                    <a href="{{ $link['url'] }}" rel="noopener">{{ $link['label'] }}</a>
                @endforeach
            </div>
        </div>

        @if ($inParentApp)
            {{-- NA-03: the Parent app never signs a child in — the child uses the Kids app. --}}
            <p class="clc-hint">{{ $clcFirst }} signs in with the code or this login — not you — in the <strong>SmoothSeas Kids</strong> app.</p>
        @else
            <p class="clc-hint">{{ $clcFirst }} signs in with this — not you. On their own device, go to <strong>smoothseas.org/go</strong>. Sharing this device? Hand it over below.</p>

            <div class="clc-foot">
                <a href="{{ route('student.handoff', $child) }}" class="clc-solid"><x-guardian.icon name="phone" :size="18" /> Log in {{ $clcFirst }} on this device</a>
                <button type="button" wire:click="toggleOtherDevice"><x-guardian.icon name="monitor" :size="18" /> Log in {{ $clcFirst }} on another device</button>
            </div>
        @endif
        <p style="text-align:center;margin:9px 0 0;"><a href="{{ route('guardian.children') }}" style="display:inline-flex;align-items:center;min-height:44px;padding:0 16px;font-size:14px;font-weight:800;color:var(--sea-deep);text-decoration:none;">Reset password</a></p>

        @if ($showOtherDevice)
            <div class="clc-od">
                <p class="clc-od-t">On {{ $clcFirst }}'s own device</p>
                <div class="clc-od-url">
                    <span>{{ route('student.login') }}</span>
                    <button type="button" class="clc-btn clc-copy" onclick="clcCopy(this,'{{ route('student.login') }}')">Copy</button>
                </div>
                <ol>
                    <li>Open that link on {{ $clcFirst }}'s device.</li>
                    <li>Enter the Login ID and Password above.</li>
                    <li>Tap <strong>Set sail →</strong>.</li>
                </ol>
            </div>
        @endif
    </section>

    <script>
        function clcDownload(name, loginId, password, url){
            var body = "SmoothSeas login for " + name + "\n\n" +
                "Sign in at: " + url + "\n" +
                "Login ID:   " + loginId + "\n" +
                "Password:   " + password + "\n\n" +
                "Keep this safe. You can also see it anytime on your SmoothSeas dashboard, or reset the password there.";
            var blob = new Blob([body], { type: 'text/plain' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = name.replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '-smoothseas-login.txt';
            document.body.appendChild(a); a.click();
            setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
        }
        function clcCopy(btn, txt){
            try { navigator.clipboard.writeText(txt); } catch (e) {}
            const o = btn.textContent; btn.textContent = 'Copied ✓';
            setTimeout(() => { btn.textContent = o; }, 1200);
        }
    </script>
</div>

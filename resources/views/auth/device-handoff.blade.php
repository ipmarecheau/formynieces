<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Handing this device to {{ $child->name }} · SmoothSeas</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
        *{box-sizing:border-box}
        body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;
            font-family:'Nunito',system-ui,sans-serif;color:#0b2a31;
            background:radial-gradient(1200px 600px at 50% -10%, #1aa7c0, #0d7d8c 45%, #0a5c68 100%);}
        .card{width:100%;max-width:400px;background:#fff;border-radius:26px;padding:30px 26px 24px;box-shadow:0 30px 70px -30px rgba(0,0,0,.5);text-align:center}
        .turtle{font-size:52px;line-height:1;margin-bottom:4px}
        h1{font-family:'Fredoka',sans-serif;font-weight:600;font-size:22px;margin:0 0 6px;color:#0a5c68}
        .sub{font-size:13.5px;color:#4b6670;font-weight:700;margin:0 0 20px;line-height:1.5}

        /* login credential block */
        .creds{background:#f2f9f8;border:1.5px solid #d7ebe9;border-radius:16px;padding:14px 14px 16px;margin-bottom:18px;text-align:left}
        .field{margin-bottom:12px}
        .field:last-child{margin-bottom:0}
        .label{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#6e8890;margin:0 0 5px}
        .value-row{display:flex;align-items:center;gap:8px}
        .value{flex:1;min-width:0;font-family:'Fredoka',monospace;font-weight:600;font-size:16px;color:#0a3c44;
            background:#fff;border:1.5px solid #d7ebe9;border-radius:11px;padding:10px 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .value.pw{letter-spacing:.04em}
        .copy{flex:none;border:0;cursor:pointer;border-radius:11px;padding:10px 14px;font-family:'Fredoka',sans-serif;font-weight:600;font-size:13.5px;
            background:#0d7d8c;color:#fff;transition:background .15s,transform .05s}
        .copy:hover{background:#0a6a77}
        .copy:active{transform:translateY(1px)}
        .copy.done{background:#1f9d57}
        .prompt{font-size:13px;font-weight:800;color:#0d7d8c;margin:0 0 16px;line-height:1.4}
        .prompt.copied{color:#1f9d57}

        .count{font-family:'Fredoka';font-weight:600;font-size:14px;color:#0d7d8c;background:#e7f5f4;border-radius:999px;padding:8px 16px;display:inline-block;margin-bottom:16px}
        .count.paused{background:#fff3d6;color:#8a6100}
        .btn{width:100%;background:linear-gradient(160deg,#f2a900,#d99400);color:#3a2600;border:0;border-radius:15px;
            padding:15px;font-family:'Fredoka';font-weight:600;font-size:18px;cursor:pointer;display:block;text-decoration:none}
        .btn:hover{filter:brightness(1.04)}
        .foot{margin-top:16px;font-size:12.5px;color:#6e8890;font-weight:700}
        .foot a{color:#0d7d8c;font-weight:800;text-decoration:none}
    </style>
    <x-mobile-base />
</head>
<body>
    <div class="card">
        <div class="turtle">🐢</div>
        <h1>Handing this device to {{ $child->name }}</h1>
        <p class="sub">Copy {{ $child->name }}'s password now. After you hand over, their login ID is already filled in — you just paste the password.</p>

        @if ($childPassword)
            <div class="creds">
                <div class="field">
                    <p class="label">Login ID</p>
                    <div class="value-row">
                        <span class="value" id="login-id">{{ $loginId }}</span>
                    </div>
                </div>
                <div class="field">
                    <p class="label">Password</p>
                    <div class="value-row">
                        <span class="value pw" id="child-pw">{{ $childPassword }}</span>
                        <button type="button" class="copy" id="copy-pw"
                            data-pw="{{ $childPassword }}"
                            aria-label="Copy {{ $child->name }}'s password">Copy</button>
                    </div>
                </div>
            </div>
            <p class="prompt" id="copy-prompt">☝️ Tap <strong>Copy</strong> first — then hand the device over.</p>
        @else
            <p class="sub">Their login ID will already be filled in — {{ $child->name }} just types their password.</p>
        @endif

        <p class="count" id="count-wrap">Signing you out in <span id="handoff-count">15</span>s…</p>

        <a href="{{ $commitUrl }}" class="btn" id="handoff-go">Hand it over now →</a>

        <p class="foot" style="margin-top:14px;">This hand-off link works until {{ $expiresAt->timezone(config('app.timezone'))->format('g:i A') }}. If it expires, come back and tap the button again.</p>

        <div class="foot" style="margin-top:14px; display:flex; gap:16px; justify-content:center;">
            <a href="{{ route('guardian.dashboard') }}">← Back to dashboard</a>
            <a href="{{ route('guardian.children') }}">Child login manually</a>
        </div>
    </div>

    <script>
        (function () {
            var n = 15;
            var el = document.getElementById('handoff-count');
            var wrap = document.getElementById('count-wrap');
            var go = document.getElementById('handoff-go');
            var copyBtn = document.getElementById('copy-pw');
            var prompt = document.getElementById('copy-prompt');
            var paused = false;

            // Pause the auto sign-out on any interaction, so the parent has time to copy
            // the password without the page redirecting out from under them.
            function pause() {
                if (paused) { return; }
                paused = true;
                if (wrap) {
                    wrap.classList.add('paused');
                    wrap.textContent = 'Take your time — tap “Hand it over now” when ready.';
                }
            }

            var tick = setInterval(function () {
                if (paused) { return; }
                n -= 1;
                if (el) { el.textContent = n; }
                if (n <= 0) { clearInterval(tick); window.location.assign(go.href); }
            }, 1000);

            ['pointerdown', 'keydown', 'touchstart'].forEach(function (evt) {
                document.addEventListener(evt, pause, { once: true, passive: true });
            });

            if (copyBtn) {
                copyBtn.addEventListener('click', function () {
                    var pw = copyBtn.getAttribute('data-pw') || '';
                    function done() {
                        copyBtn.textContent = 'Copied ✓';
                        copyBtn.classList.add('done');
                        if (prompt) {
                            prompt.classList.add('copied');
                            prompt.innerHTML = '✅ Copied! Now tap <strong>Hand it over now</strong> and paste it on the next screen.';
                        }
                    }
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(pw).then(done).catch(selectFallback);
                    } else {
                        selectFallback();
                    }
                    function selectFallback() {
                        // Older/insecure contexts: select the text so the parent can copy manually.
                        var pwEl = document.getElementById('child-pw');
                        if (pwEl && window.getSelection && document.createRange) {
                            var range = document.createRange();
                            range.selectNodeContents(pwEl);
                            var sel = window.getSelection();
                            sel.removeAllRanges();
                            sel.addRange(range);
                        }
                        try { document.execCommand('copy'); done(); } catch (e) { done(); }
                    }
                });
            }
        })();
    </script>
</body>
</html>

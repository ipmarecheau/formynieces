{{-- Native bridge for the SmoothSeas apps (NA-06..10). Added to every page the apps load by
     NativeAppScreens — browsers never get it. Pinch-to-zoom stays on (decided 8 Dec 2026). --}}
@php
    $ssVersion = is_file(base_path('version.txt')) ? trim((string) file_get_contents(base_path('version.txt'))) : 'dev';
    $ssApp = \App\Support\NativeApp::for(request());
    $ssUser = auth()->user();
    $ssHome = $ssUser ? app(\App\Services\Auth\HomeRoute::class)->for($ssUser) : $ssApp->startUrl();
    // Push registers only where the server can send: Android without Firebase set up would crash.
    $ssPushPlatforms = array_values(array_filter([
        filled(config('services.apns.key_id')) && filled(config('services.apns.private_key')) ? 'ios' : null,
        filled(config('services.fcm.project_id')) && filled(config('services.fcm.credentials')) ? 'android' : null,
    ]));
@endphp
<div id="ss-native" hidden
     data-version="{{ $ssVersion }}"
     data-signed-in="{{ $ssUser ? '1' : '0' }}"
     data-start="{{ $ssApp->startUrl() }}"
     data-ping="{{ route('app.ping') }}"
     data-push="{{ route('push.token') }}"
     data-push-platforms="{{ implode(',', $ssPushPlatforms) }}"
     data-homes="{{ json_encode(array_values(array_unique([parse_url($ssHome, PHP_URL_PATH) ?: '/', '/voyage', '/welcome-back', '/dashboard', '/guardian/dashboard', '/go', '/login', '/diagnostic']))) }}"></div>
<style>
    .ss-in-app a, .ss-in-app img { -webkit-touch-callout: none; }
    .ss-in-app button, .ss-in-app a { -webkit-user-select: none; user-select: none; }
    #ss-offline { position: fixed; inset: 0; z-index: 2147483000; display: none; align-items: center; justify-content: center; padding: 24px; background: rgba(15, 23, 42, .88); color: #fff; font-family: Nunito, system-ui, sans-serif; text-align: center; }
    #ss-offline.ss-show { display: flex; }
    #ss-offline .ss-card, #ss-ask .ss-card { max-width: 340px; border-radius: 18px; padding: 22px 20px; }
    #ss-offline .ss-card { background: #0f3d5e; }
    #ss-offline h2 { margin: 0 0 6px; font-size: 20px; font-weight: 800; }
    #ss-offline p { margin: 0 0 16px; font-size: 15px; opacity: .9; }
    .ss-btn { appearance: none; border: 0; border-radius: 12px; padding: 12px 20px; font: 800 15px Nunito, system-ui, sans-serif; cursor: pointer; background: #14b8a6; color: #fff; }
    .ss-btn.ss-quiet { background: transparent; color: inherit; text-decoration: underline; }
    #ss-back { position: fixed; left: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); z-index: 2147482000; display: none; align-items: center; gap: 4px; border: 0; border-radius: 999px; padding: 9px 15px 9px 11px; font: 800 14px Nunito, system-ui, sans-serif; background: rgba(15, 23, 42, .78); color: #fff; box-shadow: 0 4px 14px rgba(0, 0, 0, .25); }
    #ss-back.ss-show { display: inline-flex; }
    #ss-ask { position: fixed; left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); z-index: 2147482500; display: none; justify-content: center; font-family: Nunito, system-ui, sans-serif; }
    #ss-ask.ss-show { display: flex; }
    #ss-ask .ss-card { background: #fff; color: #0f172a; box-shadow: 0 10px 30px rgba(0, 0, 0, .25); }
    #ss-ask p { margin: 0 0 12px; font-size: 15px; font-weight: 700; }
    #ss-ask .ss-row { display: flex; gap: 8px; justify-content: flex-end; }
</style>
<div id="ss-offline" role="alertdialog" aria-labelledby="ss-offline-title">
    <div class="ss-card">
        <h2 id="ss-offline-title">You're offline</h2>
        <p>Check your Wi-Fi or data, then try again.</p>
        <button type="button" class="ss-btn" data-ss-retry>Retry</button>
    </div>
</div>
<button type="button" id="ss-back" aria-label="Back">&#8249; Back</button>
<div id="ss-ask" role="dialog" aria-labelledby="ss-ask-text">
    <div class="ss-card">
        <p id="ss-ask-text">{{ $ssUser?->isStudent() ? 'Can we remind you about class, homework and your daily mission?' : 'Can we tell you about classes, homework and your child\'s progress?' }}</p>
        <div class="ss-row">
            <button type="button" class="ss-btn ss-quiet" data-ss-later>Not now</button>
            <button type="button" class="ss-btn" data-ss-allow>Allow</button>
        </div>
    </div>
</div>
<script>
(function () {
    if (window.__ssNative) { return; }
    window.__ssNative = true;

    var cfg = document.getElementById('ss-native').dataset;
    var Cap = window.Capacitor;
    var plugins = (Cap && Cap.Plugins) || {};
    var homes = JSON.parse(cfg.homes || '[]');
    var isHome = homes.indexOf(location.pathname.replace(/\/+$/, '') || '/') !== -1;
    var WAKE_RELOAD_MS = 10 * 60 * 1000;

    document.documentElement.classList.add('ss-in-app');

    // The page has drawn: drop the brand splash now rather than at its 3 s fallback.
    if (plugins.SplashScreen && typeof plugins.SplashScreen.hide === 'function') {
        plugins.SplashScreen.hide().catch(function () {});
    }

    // NA-07 — offline screen, on any page.
    var offline = document.getElementById('ss-offline');
    function showOffline() { offline.classList.add('ss-show'); }
    offline.querySelector('[data-ss-retry]').addEventListener('click', function () {
        if (navigator.onLine !== false) { location.reload(); }
    });
    window.addEventListener('offline', showOffline);
    window.addEventListener('online', function () {
        if (offline.classList.contains('ss-show')) { location.reload(); }
    });

    // NA-06 — an expired page reloads; a request that cannot reach the server shows offline.
    document.addEventListener('livewire:init', function () {
        if (!window.Livewire || typeof window.Livewire.hook !== 'function') { return; }
        window.Livewire.hook('request', function (ctx) {
            ctx.fail(function (e) {
                if (e.status === 419 || e.status === 401) { e.preventDefault(); location.reload(); return; }
                if (!e.status || navigator.onLine === false) { e.preventDefault(); showOffline(); }
            });
        });
    });

    // NA-06 — waking the app: after 10 minutes, a deploy, a rotation, or an ended session, reload.
    var hiddenAt = null, widthAt = window.innerWidth, waking = false;
    function wake() {
        if (hiddenAt === null || waking) { return; }
        var away = Date.now() - hiddenAt, rotated = window.innerWidth !== widthAt;
        hiddenAt = null;
        if (away < 60 * 1000 && !rotated) { return; }
        waking = true;
        fetch(cfg.ping, { headers: { 'Accept': 'application/json' }, credentials: 'same-origin', cache: 'no-store' })
            .then(function (r) { return r.json(); })
            .then(function (d) {
                if (cfg.signedIn === '1' && !d.signed_in) { location.replace(cfg.start); return; }
                if (d.version !== cfg.version || away >= WAKE_RELOAD_MS || rotated) { location.reload(); return; }
                waking = false;
            })
            .catch(function () { waking = false; if (navigator.onLine === false) { showOffline(); } });
    }
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); widthAt = window.innerWidth; }
        else { wake(); }
    });
    if (plugins.App && plugins.App.addListener) {
        plugins.App.addListener('pause', function () { hiddenAt = Date.now(); widthAt = window.innerWidth; });
        plugins.App.addListener('resume', wake);
    }

    // NA-08 — a Back button on inner screens; Android back goes back, or closes the app from home.
    var back = document.getElementById('ss-back');
    if (!isHome && history.length > 1) { back.classList.add('ss-show'); }
    back.addEventListener('click', function () { history.back(); });
    if (plugins.App && plugins.App.addListener) {
        plugins.App.addListener('backButton', function () {
            if (isHome || history.length <= 1) { plugins.App.exitApp(); } else { history.back(); }
        });
    }

    // FR-03 — tapping a push opens the screen it is about (same-site paths only).
    function openPath(p) {
        if (typeof p === 'string' && p.charAt(0) === '/' && p.charAt(1) !== '/' && p !== location.pathname) { location.href = p; }
    }
    if (plugins.PushNotifications && plugins.PushNotifications.addListener) {
        plugins.PushNotifications.addListener('pushNotificationActionPerformed', function (a) {
            var d = (a && a.notification && a.notification.data) || {};
            openPath(d.deep_link || (d.data && d.data.deep_link));
        });
    }
    // On-device reminders were retired (2026-12-10): clear any an older build scheduled.
    var Local = plugins.LocalNotifications;
    if (Local && typeof Local.getPending === 'function') {
        Local.getPending().then(function (r) {
            if (r && r.notifications && r.notifications.length) { return Local.cancel({ notifications: r.notifications }); }
        }).catch(function () {});
    }

    // FR-05 — the Parent app hands a sign-in code to the Kids app on the same phone:
    // smoothseaskids://pair?code=123456 opens the Kids app, which signs the child in.
    function pairFrom(url) {
        var m = /^smoothseaskids:\/\/pair\b.*[?&]code=(\d{6})/i.exec(url || '');
        if (!m || sessionStorage.getItem('ss_paired') === m[1]) { return; }
        sessionStorage.setItem('ss_paired', m[1]);
        location.href = '/go/pair?code=' + m[1];
    }
    if (plugins.App && plugins.App.addListener) {
        plugins.App.addListener('appUrlOpen', function (e) { pairFrom(e && e.url); });
        if (typeof plugins.App.getLaunchUrl === 'function') {
            plugins.App.getLaunchUrl().then(function (r) { pairFrom(r && r.url); }).catch(function () {});
        }
    }

    // NA-09/10 — notifications: explain first, then ask; once allowed, register for push.
    if (cfg.signedIn !== '1') { return; }
    var Push = plugins.PushNotifications;
    var platform = Cap && typeof Cap.getPlatform === 'function' ? Cap.getPlatform() : '';

    function xsrf() {
        var m = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : '';
    }
    var pushRegistered = false;
    function registerPush() {
        if (pushRegistered || !Push || (cfg.pushPlatforms || '').split(',').indexOf(platform) === -1) { return; }
        pushRegistered = true;
        Push.addListener('registration', function (t) {
            fetch(cfg.push, {
                method: 'POST', credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-XSRF-TOKEN': xsrf() },
                body: JSON.stringify({ token: t.value, platform: platform }),
            }).catch(function () {});
        });
        Push.register().catch(function () {});
    }
    // OV-08 — the child picked a reminder time; only now ask the phone for permission.
    window.addEventListener('ss-ask-push', function () {
        if (!Push || typeof Push.requestPermissions !== 'function') { return; }
        localStorage.setItem('ss_notify_asked', String(Date.now()));
        Push.requestPermissions().then(function (r) {
            if (r && r.receive === 'granted') { registerPush(); }
        }).catch(function () {});
    });
    if (!Push || typeof Push.checkPermissions !== 'function') { return; }
    Push.checkPermissions().then(function (p) {
        var state = p && p.receive;
        if (state === 'granted') { registerPush(); return; }
        if (state === 'denied' || !isHome || localStorage.getItem('ss_notify_asked')) { return; }

        var ask = document.getElementById('ss-ask');
        ask.classList.add('ss-show');
        ask.querySelector('[data-ss-later]').addEventListener('click', function () {
            localStorage.setItem('ss_notify_asked', String(Date.now()));
            ask.classList.remove('ss-show');
        });
        ask.querySelector('[data-ss-allow]').addEventListener('click', function () {
            localStorage.setItem('ss_notify_asked', String(Date.now()));
            ask.classList.remove('ss-show');
            Push.requestPermissions().then(function (r) {
                if (r && r.receive === 'granted') { registerPush(); }
            }).catch(function () {});
        });
    }).catch(function () {});
})();
</script>

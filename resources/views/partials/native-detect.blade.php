{{-- NA-01: app builds that shipped without a user-agent tag are found here. Inside the native
     shell, ask it which app it is, remember that in a cookie, and reload once so the server
     can serve the app's own screens. A browser has no window.Capacitor and does nothing. --}}
<script>
(function () {
    var C = window.Capacitor;
    if (!C || typeof C.isNativePlatform !== 'function' || !C.isNativePlatform()) { return; }
    if (/(?:^|; )ss_native=/.test(document.cookie)) { return; }
    try { if (sessionStorage.getItem('ss_native_tried')) { return; } sessionStorage.setItem('ss_native_tried', '1'); } catch (e) { return; }
    function remember(kind) {
        document.cookie = 'ss_native=' + kind + '; path=/; max-age=157680000; samesite=lax' + (location.protocol === 'https:' ? '; secure' : '');
        location.reload();
    }
    var guess = location.pathname === '/go' ? 'kids' : 'parent';
    var App = C.Plugins && C.Plugins.App;
    if (App && typeof App.getInfo === 'function') {
        App.getInfo().then(function (info) { remember(/\.child$/.test(info.id || '') ? 'kids' : 'parent'); })
            .catch(function () { remember(guess); });
    } else {
        remember(guess);
    }
})();
</script>

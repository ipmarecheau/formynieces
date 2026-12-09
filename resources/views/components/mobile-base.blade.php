{{-- The phone-first base every app screen shares. SmoothSeas runs mainly inside the Capacitor
     iOS/Android shells, so touch behaviour comes first and wider screens are the exception.

     Deliberately NOT here:
     • viewport-fit=cover — both shells already inset the page below the notch and above the
       system bars; opting in would hand that job back to every page.
     • CSS zoom / viewport-width scaling — Android's WebView ignores the latter, and zoom skews
       the positions the guided tours measure. Screens scale with clamp() instead. --}}
{{-- NA-03: inside the SmoothSeas apps, mark the page before it paints so website-only bits
     (the Parents/Students switch, links to the other app's sign-in, the logo link home) never
     flash — even on a build the server can't recognise yet. Capacitor injects window.Capacitor
     at document start; current builds also tag the user agent. --}}
<script>
    (function () {
        var cap = window.Capacitor;
        if ((cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform())
            || /SmoothSeas(Kids|Parent|App|DevApp)\b/.test(navigator.userAgent)) {
            document.documentElement.classList.add('ss-in-app');
        }
    })();
</script>
<style>
    .ss-in-app .ss-web-only { display: none !important; }
    .ss-in-app .auth-brand { pointer-events: none; }

    html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
    body { overflow-wrap: break-word; -webkit-tap-highlight-color: transparent; }

    /* No double-tap zoom or tap delay on anything she presses. */
    a, button, label, summary, select, [role="button"] { touch-action: manipulation; }
    button, summary, [role="button"] { -webkit-user-select: none; user-select: none; }

    :where(a, button, summary, [role="button"], [tabindex]):focus-visible { outline: 3px solid #22d3ee; outline-offset: 2px; }

    @media (max-width: 899px) {
        /* iOS zooms the whole page when a focused field is under 16px, and does not zoom back. */
        input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([data-code]),
        select, textarea { font-size: 16px !important; }

        input[type="range"] { min-height: 44px; }
    }
</style>

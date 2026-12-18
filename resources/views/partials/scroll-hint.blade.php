{{-- CS-23: on a screen taller than the phone, a "More below" hint shows until the end is reached.
     Safe to include in <head>: the pill is added to <body> by script, and re-checked when Livewire
     swaps a step in. It is a small chip that taps pass through, so it never blocks a button. Keep "<" out of the script: assertSeeText's strip_tags
     reads it as a tag and swallows the page text. --}}
<style>
    .ss-scroll-hint { position: fixed; left: 50%; bottom: calc(8px + env(safe-area-inset-bottom)); z-index: 60; transform: translateX(-50%);
        display: inline-flex; align-items: center; gap: 5px; min-height: 30px; padding: 0 12px; border: 0; border-radius: 999px;
        background: rgba(6, 26, 46, .82); color: #fde68a; font: 800 13px/1 system-ui, sans-serif; letter-spacing: .01em;
        box-shadow: 0 6px 16px rgba(0,0,0,.35); pointer-events: none; }
    .ss-scroll-hint[hidden] { display: none; }
    .ss-scroll-hint span { display: inline-block; animation: ss-hint-bob 1.4s ease-in-out infinite; }
    @keyframes ss-hint-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
    @media (prefers-reduced-motion: reduce) { .ss-scroll-hint span { animation: none; } }
</style>
<script>
    (() => {
        const make = () => {
            if (document.querySelector('.ss-scroll-hint')) { return; }
            // Not a button: taps pass straight through to whatever is underneath.
            const hint = document.createElement('div');
            hint.className = 'ss-scroll-hint';
            hint.hidden = true;
            hint.setAttribute('aria-hidden', 'true');
            const arrow = document.createElement('span');
            arrow.setAttribute('aria-hidden', 'true');
            arrow.textContent = '↓';
            hint.append(arrow, ' More');
            document.body.appendChild(hint);
            const check = () => {
                const left = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
                hint.hidden = ! (left > 24);
            };
            addEventListener('scroll', check, { passive: true });
            addEventListener('resize', check);
            new ResizeObserver(check).observe(document.body);
            document.addEventListener('livewire:navigated', check);
            check();
        };
        document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', make) : make();
    })();
</script>

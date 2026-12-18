{{-- OV — shared styles for the onboarding voyage screens. --}}
<style>
    .ov-wrap { max-width: 460px; margin: 0 auto; padding: 24px 18px 110px; /* room to scroll clear of the floating Help button */ color: #e6f2fb; text-align: center; }
    .ov-card { display: flex; flex-direction: column; align-items: center; gap: 16px; animation: ov-fade 0.35s ease both; }
    .ov-smooth { width: 132px; height: 132px; object-fit: contain; filter: drop-shadow(0 8px 20px rgba(0,0,0,0.35)); }
    .ov-smooth-sm { width: 96px; height: 96px; }
    .ov-title { font-family: 'Fredoka One', cursive; font-size: 1.6rem; line-height: 1.2; margin: 0; }
    .ov-bubble { background: #ffffff; color: #0f3d5e; font-weight: 700; font-size: 1rem; line-height: 1.45; border-radius: 18px; padding: 14px 16px; max-width: 380px; }
    .ov-reaction { background: rgba(103,232,249,0.12); border: 1.5px solid rgba(103,232,249,0.35); color: #bfe6ff; font-weight: 700; border-radius: 14px; padding: 10px 14px; margin: 0 auto 18px; max-width: 400px; }
    .ov-form { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 340px; }
    .ov-label { font-weight: 800; color: #bfe6ff; text-align: left; font-size: 0.9rem; }
    .ov-input { width: 100%; border-radius: 14px; border: 2px solid rgba(34,211,238,0.45); background: #0c2440; color: #fff; font-size: 1.1rem; font-weight: 700; padding: 12px 14px; }
    .ov-error { color: #fca5a5; font-weight: 700; font-size: 0.9rem; text-align: left; }
    .ov-btn { display: inline-block; background: linear-gradient(135deg, #f97316, #f6b71e); color: #241a0a; font-size: 1.05rem; font-weight: 900; padding: 14px 30px; border: none; border-radius: 999px; text-decoration: none; box-shadow: 0 8px 22px rgba(246,183,30,0.35); cursor: pointer; margin-top: 6px; }
    .ov-choices { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 340px; }
    .ov-choice { background: #0c2440; border: 2px solid rgba(34,211,238,0.4); color: #e6f2fb; font-size: 1.1rem; font-weight: 800; border-radius: 16px; padding: 14px; cursor: pointer; }
    .ov-note { color: #93b2cc; font-size: 0.9rem; font-weight: 600; }
    .ov-swatches { display: flex; gap: 12px; justify-content: center; margin: 6px 0; }
    .ov-swatch { width: 44px; height: 44px; border-radius: 999px; border: 3px solid transparent; cursor: pointer; }
    .ov-swatch.is-on { border-color: #ffffff; box-shadow: 0 0 0 3px rgba(255,255,255,0.25); }
    .ov-dots { display: flex; gap: 7px; justify-content: center; margin: 0 0 18px; }
    .ov-dot { width: 8px; height: 8px; border-radius: 999px; background: rgba(191,230,255,0.28); }
    .ov-dot.is-on { background: #fde68a; }
    @media (hover: hover) { .ov-btn:hover, .ov-choice:hover { filter: brightness(1.08); } }
    /* CS-23: no pinned buttons — a pinned button covered the boat colours and the name box on small
       phones. Screens stay in the page flow; the "More below" hint (partials.scroll-hint) shows the way. */
    /* CS-23: the smallest phones (320 wide, or short screens) — a smaller Smooth and tighter spacing,
       text kept at a readable size. */
    @media (max-width: 360px), (max-height: 640px) {
        .ov-wrap { padding: 12px 12px 96px; }
        .ov-card { gap: 12px; }
        .ov-smooth { width: 84px; height: 84px; }
        .ov-title { font-size: 1.35rem; }
        .ov-bubble { font-size: .95rem; padding: 11px 13px; border-radius: 16px; }
        .ov-reaction { font-size: .92rem; padding: 8px 12px; margin-bottom: 10px; }
        .ov-input { font-size: 1rem; padding: 10px 12px; }
        .ov-btn { font-size: 1rem; padding: 13px 24px; }
        .ov-choice { font-size: 1rem; padding: 12px; }
        .ov-note { font-size: .88rem; margin: 0; }
        .ov-swatches { gap: 10px; }
    }
    @keyframes ov-fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
    @media (prefers-reduced-motion: reduce) {
        .ov-card { animation: none !important; }
    }
</style>

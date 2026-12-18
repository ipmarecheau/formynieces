{{-- A "there's more below" pill for small screens. Drop it at the END of the content that may
     sit below the fold: the empty sentinel marks that end, and the pill floats at the bottom of
     the screen until the sentinel scrolls into view. Tapping it scrolls there.
     The x-data element wraps nothing with wire:* directives, so it cannot swallow Livewire
     clicks (see the multiple-Alpine quirk). --}}
@props(['label' => 'Scroll for more'])
<span class="smh-end" aria-hidden="true"></span>
<button type="button" class="smh-pill" data-scroll-more-hint
    x-data="{
        show: false,
        observer: null,
        init() {
            const end = this.$el.previousElementSibling;
            this.observer = new IntersectionObserver(([entry]) => { this.show = ! entry.isIntersecting; });
            this.observer.observe(end);
        },
        destroy() { this.observer?.disconnect(); },
    }"
    x-show="show" x-cloak x-transition.opacity
    @click="$el.previousElementSibling.scrollIntoView({ behavior: 'smooth', block: 'end' })">
    {{ $label }} <span class="smh-arrow" aria-hidden="true">↓</span>
</button>
@once
<style>
    .smh-end { display: block; height: 1px; }
    .smh-pill {
        position: fixed; left: 50%; bottom: calc(14px + env(safe-area-inset-bottom, 0px));
        transform: translateX(-50%); z-index: 40;
        display: inline-flex; align-items: center; gap: 6px;
        background: #f6b71e; color: #0f3d5e; border: none; border-radius: 999px;
        padding: 8px 16px; font-family: 'Nunito', sans-serif; font-size: 13.5px; font-weight: 800;
        box-shadow: 0 6px 18px rgba(0,0,0,0.35); cursor: pointer; white-space: nowrap;
    }
    .smh-arrow { display: inline-block; animation: smh-bounce 1.4s ease-in-out infinite; }
    @keyframes smh-bounce { 0%, 100% { transform: none; } 50% { transform: translateY(3px); } }
    @media (prefers-reduced-motion: reduce) { .smh-arrow { animation: none; } }
    [x-cloak] { display: none !important; }
</style>
@endonce

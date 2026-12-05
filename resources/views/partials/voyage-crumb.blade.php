{{-- SH-08 — a consistent way home from any child-layer screen. --}}
<a href="{{ route('student.voyage') }}" class="voyage-crumb">⛵ Back to my Voyage</a>
<style>
    .voyage-crumb {
        align-self: flex-start;
        display: inline-flex; align-items: center; gap: .4rem; min-height: 44px;
        color: #fcd34d; text-decoration: none; font-weight: 800; font-size: .95rem;
        margin: 0 0 .35rem;
    }
    @media (hover: hover) { .voyage-crumb:hover { text-decoration: underline; color: #fde68a; } }
</style>

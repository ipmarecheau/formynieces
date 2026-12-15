{{-- SH-08 — a consistent way home from any child-layer screen.
     LL-38: inside a level it goes back to the level's own island, not the whole sea. --}}
@php $crumbIsland = $islandSlug ?? null; @endphp
@if ($crumbIsland)
    <a href="{{ route('student.voyage.island', $crumbIsland) }}" class="voyage-crumb">⛵ Back to the island</a>
@else
    <a href="{{ route('student.voyage') }}" class="voyage-crumb">⛵ Back to my Voyage</a>
@endif
<style>
    .voyage-crumb {
        align-self: flex-start;
        display: inline-flex; align-items: center; gap: .4rem; min-height: 44px;
        color: #fcd34d; text-decoration: none; font-weight: 800; font-size: .95rem;
        margin: 0 0 .35rem;
    }
    @media (hover: hover) { .voyage-crumb:hover { text-decoration: underline; color: #fde68a; } }
</style>

<div class="sjk">
    <style>
        .sjk { max-width: 640px; margin: 0 auto; padding: 8px clamp(14px, 4vw, 20px) 48px; font-family: 'Nunito', sans-serif; color: #e6f2fb; }
        .sjk-title { font-family: 'Fredoka One', cursive; font-size: clamp(1.3rem, 6vw, 1.6rem); line-height: 1.25; color: #fde68a; margin: 0 0 8px; }
        .sjk-lede { font-size: 1rem; line-height: 1.55; color: #bcd3e6; margin: 0 0 18px; }
        .sjk-card { background: #0c2440; border: 1.5px solid rgba(34,211,238,0.35); border-radius: 20px; padding: clamp(16px, 4.6vw, 22px); margin-bottom: 16px; }
        .sjk-form { display: flex; flex-direction: column; gap: 14px; }
        .sjk-file { width: 100%; padding: 14px; border: 2px dashed rgba(103,232,249,0.45); border-radius: 14px; background: rgba(103,232,249,0.06); color: #e6f2fb; }
        .sjk-file::file-selector-button { min-height: 44px; margin-right: 12px; padding: 0 16px; border: none; border-radius: 999px; background: #67e8f9; color: #06263a; font: 800 15px 'Nunito', sans-serif; cursor: pointer; }
        .sjk-btn { min-height: 52px; border: none; border-radius: 999px; padding: 0 28px; background: linear-gradient(135deg, #0e7490, #f6b71e); color: #fff; font-family: 'Fredoka One', cursive; font-size: 1.05rem; cursor: pointer; }
        .sjk-btn:disabled { opacity: .55; }
        .sjk-err { color: #fca5a5; font-weight: 700; }
        .sjk-note { margin-top: 14px; color: #5eead4; font-weight: 800; }
        .sjk-h2 { font-family: 'Fredoka One', cursive; font-size: 1.15rem; color: #67e8f9; margin: 0 0 12px; }
        .sjk-row { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 8px 14px; margin-bottom: 8px; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1.5px solid rgba(103,232,249,0.2); }
        .sjk-empty { color: #bcd3e6; }
    </style>

    @include('partials.voyage-crumb')

    <h1 class="sjk-title">🐢 Your school papers journal</h1>
    <p class="sjk-lede">
        Got a marked paper back from school? File it here! Smooth reads it so your voyage can learn
        from it too. You never have to look at a grade on this page — just sail on.
    </p>

    <div class="sjk-card">
        <form wire:submit="savePaper" class="sjk-form">
            <input type="file" wire:model="paper" accept="image/*,.pdf" class="sjk-file" aria-label="Choose a photo or PDF of your paper">
            @error('paper')<p class="sjk-err">{{ $message }}</p>@enderror
            <button type="submit" class="sjk-btn" wire:loading.attr="disabled" wire:target="paper">
                <span wire:loading.remove wire:target="paper">File my paper 📎</span>
                <span wire:loading wire:target="paper">Tucking it in…</span>
            </button>
        </form>
        @if ($note)
            <p class="sjk-note">{{ $note }}</p>
        @endif
    </div>

    <div class="sjk-card">
        <h2 class="sjk-h2">📎 Papers you filed</h2>
        @forelse ($entries as $e)
            <div class="sjk-row">
                <span>📄</span>
                <span>Filed {{ $e->assessment_date?->format('j M Y') }}</span>
            </div>
        @empty
            <p class="sjk-empty">Nothing filed yet — your first paper will live here.</p>
        @endforelse
    </div>
</div>

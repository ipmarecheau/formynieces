<div>
@php($c = $this->content())
@if($c)
<style>
    .sg-fab { position: fixed; right: 18px; bottom: 18px; z-index: 60; width: 60px; height: 60px; border-radius: 50%; border: 3px solid #67e8f9; background: #0c2440; padding: 4px; cursor: pointer; box-shadow: 0 6px 18px rgba(0,0,0,0.35); transition: transform 0.15s; }
    @media (hover: hover) { .sg-fab:hover { transform: scale(1.06); } }
    .sg-fab img { width: 100%; height: 100%; object-fit: contain; }
    .sg-fab-badge { position: absolute; top: -4px; right: -4px; background: #fcd34d; color: #06182e; font-family: 'Fredoka One', cursive; font-size: 13px; width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
    .sg-overlay { position: fixed; inset: 0; z-index: 70; background: rgba(4,14,30,0.62); display: flex; align-items: center; justify-content: center; padding: 20px; animation: sgFade 0.25s ease both; }
    .sg-card { background: #0c2440; border: 2px solid rgba(103,232,249,0.5); border-radius: 24px; padding: clamp(18px, 5vw, 26px) clamp(16px, 5vw, 24px) 22px; width: 100%; max-width: 420px; max-height: calc(100vh - 90px); max-height: 85dvh; overflow-y: auto; overscroll-behavior: contain; text-align: center; animation: sgPop 0.3s ease both; }
    .sg-avatar { width: 104px; height: 104px; object-fit: contain; margin: 0 auto 6px; display: block; filter: drop-shadow(0 6px 12px rgba(0,0,0,0.4)); }
    .sg-title { font-family: 'Fredoka One', cursive; font-size: 21px; color: #67e8f9; margin: 0 0 14px; }
    .sg-lines { list-style: none; margin: 0 0 20px; padding: 0; display: flex; flex-direction: column; gap: 12px; }
    .sg-line { display: flex; gap: 10px; align-items: flex-start; font-size: 15.5px; line-height: 1.5; color: #e6f2fb; text-align: left; }
    .sg-num { flex: none; width: 24px; height: 24px; border-radius: 50%; background: #0e7490; color: #fff; font-family: 'Fredoka One', cursive; font-size: 13px; display: flex; align-items: center; justify-content: center; }
    .sg-dismiss { display: block; min-height: 50px; margin: 0 auto; background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; border-radius: 999px; padding: 13px 34px; color: #06182e; font-family: 'Fredoka One', cursive; font-size: 16px; cursor: pointer; }
    @keyframes sgFade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes sgPop { from { opacity: 0; transform: translateY(14px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }

    .sg-fab-locked { opacity: 0.5; cursor: default; filter: grayscale(0.6); }
    .sg-chat { position: fixed; right: 18px; bottom: 18px; z-index: 65; width: min(360px, calc(100vw - 36px)); background: #0c2440; border: 2px solid rgba(103,232,249,0.5); border-radius: 20px; box-shadow: 0 20px 50px -18px rgba(0,0,0,0.7); overflow: hidden; animation: sgPop 0.25s ease both; display: flex; flex-direction: column; max-height: min(560px, calc(100vh - 36px)); max-height: min(560px, 85dvh); }
    .sg-chat-head { display: flex; align-items: center; gap: 10px; padding: 12px 14px; background: linear-gradient(135deg,#0e7490,#0c2440); }
    .sg-chat-head img { width: 40px; height: 40px; object-fit: contain; }
    .sg-chat-head b { font-family: 'Fredoka One', cursive; color: #67e8f9; font-size: 16px; }
    .sg-chat-head .sg-x { margin-left: auto; background: none; border: none; color: #93b2cc; font-size: 26px; width: 44px; height: 44px; cursor: pointer; line-height: 1; }
    .sg-chat-body { padding: 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .sg-msg { max-width: 82%; padding: 9px 12px; border-radius: 14px; font-size: 14.5px; line-height: 1.5; }
    .sg-msg-user { align-self: flex-end; background: #0e7490; color: #fff; border-bottom-right-radius: 4px; }
    .sg-msg-smooth { align-self: flex-start; background: #12335a; color: #e6f2fb; border-bottom-left-radius: 4px; }
    .sg-chips { display: flex; flex-wrap: wrap; gap: 7px; }
    .sg-chip { background: rgba(103,232,249,0.12); border: 1px solid rgba(103,232,249,0.4); color: #a5e9f5; border-radius: 999px; min-height: 44px; padding: 7px 14px; font-size: 14px; font-weight: 700; cursor: pointer; }
    .sg-chat-foot { display: flex; gap: 8px; padding: 12px 14px; border-top: 1px solid rgba(103,232,249,0.2); }
    .sg-chat-foot input { flex: 1; background: #06182e; border: 1.5px solid rgba(103,232,249,0.3); border-radius: 12px; padding: 11px 12px; color: #e6f2fb; font-family: 'Nunito', sans-serif; font-size: 15px; }
    .sg-chat-foot input:focus { outline: none; border-color: #67e8f9; }
    .sg-chat-foot button { background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; border-radius: 12px; color: #06182e; font-size: 18px; padding: 0 16px; cursor: pointer; }
    .sg-locked-note { padding: 16px 14px; text-align: center; color: #93b2cc; font-size: 14px; line-height: 1.5; }
    .sg-howlink { display: block; margin: 0 14px; min-height: 44px; background: none; border: none; color: #67e8f9; font-size: 14px; font-weight: 700; cursor: pointer; text-align: left; }
    @media (max-width: 640px) {
        /* A bottom sheet, sized in dvh so the keyboard lifts the reply box instead of covering it. */
        .sg-chat { left: 0; right: 0; bottom: 0; width: auto; border-radius: 20px 20px 0 0; border-width: 2px 0 0; max-height: 82vh; max-height: 82dvh; padding-bottom: env(safe-area-inset-bottom); }
        .sg-chat-foot button { min-width: 48px; min-height: 48px; }
        .sg-fab { right: 14px; bottom: 14px; width: 56px; height: 56px; }
    }
    /* TP-01: the first-visit offer. Week-sim audit W9: a short bottom sheet (never fixed over the
       page's main button near the top), with two full-size buttons side by side. */
    .sg-offer { position: fixed; left: 0; right: 0; bottom: 0; margin: 0 auto; z-index: 66; max-width: 480px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; background: #0c2440; border: 2px solid rgba(103,232,249,0.55); border-bottom: 0; border-radius: 20px 20px 0 0; padding: 12px 14px calc(12px + env(safe-area-inset-bottom)); box-shadow: 0 -14px 34px -10px rgba(0,0,0,0.7); animation: sgRise 0.3s ease both; }
    .sg-offer img { width: 48px; height: 48px; object-fit: contain; flex: none; }
    .sg-offer-text { flex: 1; min-width: 0; color: #e6f2fb; font-size: 14px; line-height: 1.35; }
    .sg-offer-text b { display: block; color: #67e8f9; font-family: 'Fredoka One', cursive; font-weight: 400; font-size: 15px; }
    .sg-offer.is-inline { position: relative; left: auto; right: auto; bottom: auto; z-index: 1; max-width: 600px; margin: 0 0 16px; box-shadow: none; border: 2px solid rgba(103,232,249,0.55); border-radius: 18px; padding: 10px 12px; animation: sgPop 0.3s ease both; }
    .sg-offer-btns { display: flex; gap: 8px; flex: 1 1 100%; }
    .sg-offer-yes, .sg-offer-no { flex: 1; min-height: 48px; border-radius: 999px; padding: 0 14px; font-weight: 800; font-size: 15px; cursor: pointer; }
    @keyframes sgRise { from { opacity: 0; transform: translateY(100%); } to { opacity: 1; transform: none; } }
    .sg-offer-yes { background: linear-gradient(135deg, #fcd34d, #f59e0b); border: none; color: #06182e; }
    .sg-offer-no { background: none; border: 1.5px solid rgba(147,178,204,0.5); color: #93b2cc; }
    @media (prefers-reduced-motion: reduce) { .sg-overlay, .sg-card, .sg-chat, .sg-offer, .sg-offer.is-inline { animation: none; } }
</style>

@if($offered && ! $chatOpen && ! $open)
    <div class="sg-offer {{ $inline ? 'is-inline' : '' }}" role="{{ $inline ? 'region' : 'dialog' }}" aria-label="Smooth has a tip">
        <img src="{{ $this->avatarUrl('wave') }}" alt="Smooth the turtle">
        <div class="sg-offer-text"><b>{{ $c['title'] }}</b>Want a quick tip from Smooth?</div>
        <div class="sg-offer-btns">
            <button type="button" class="sg-offer-yes" wire:click="showTip">Show me</button>
            <button type="button" class="sg-offer-no" wire:click="declineTips">No thanks</button>
        </div>
    </div>
@endif
@if($open)
    <div class="sg-overlay" role="dialog" aria-modal="true" aria-label="{{ $c['title'] }}">
        <div class="sg-card">
            <img class="sg-avatar" src="{{ $this->avatarUrl($c['pose']) }}" alt="Smooth the turtle">
            <h2 class="sg-title">{{ $c['title'] }}</h2>
            <ul class="sg-lines">
                @foreach($c['lines'] as $i => $line)
                    <li class="sg-line"><span class="sg-num">{{ $i + 1 }}</span><span>{{ $line }}</span></li>
                @endforeach
            </ul>
            <button type="button" class="sg-dismiss" wire:click="dismiss">Got it! 🐢</button>
        </div>
    </div>
@elseif($chatOpen)
    <div class="sg-chat" role="dialog" aria-label="Ask Smooth">
        <div class="sg-chat-head">
            <img src="{{ $this->avatarUrl('wave') }}" alt="Smooth the turtle">
            <b>Ask Smooth 🐢</b>
            <button type="button" class="sg-x" wire:click="closeChat" aria-label="Close">×</button>
        </div>
        <button type="button" class="sg-howlink" wire:click="reopen">💡 How does this screen work?</button>
        <div class="sg-chat-body">
            @forelse($messages as $m)
                <div class="sg-msg {{ $m['role'] === 'user' ? 'sg-msg-user' : 'sg-msg-smooth' }}">{{ $m['content'] }}</div>
            @empty
                <div class="sg-msg sg-msg-smooth">Hi! I'm Smooth, your guide. Ask me anything about your lessons, your Voyage, or how things work. 🌊</div>
                <div class="sg-chips">
                    <button type="button" class="sg-chip" wire:click="$set('draft', 'What should I do next?')">What should I do next?</button>
                    <button type="button" class="sg-chip" wire:click="$set('draft', 'How does my Voyage work?')">How does my Voyage work?</button>
                </div>
            @endforelse
            <div wire:loading wire:target="sendToSmooth" class="sg-msg sg-msg-smooth">Smooth is thinking… 🐢</div>
        </div>
        <form class="sg-chat-foot" wire:submit="sendToSmooth">
            <input type="text" wire:model="draft" placeholder="Ask Smooth…" autocomplete="off" aria-label="Your message to Smooth">
            <button type="submit" aria-label="Send">➤</button>
        </form>
    </div>
@elseif($locked && $fab)
    <button type="button" class="sg-fab sg-fab-locked" disabled aria-label="Smooth is waiting quietly while you focus">
        <img src="{{ $this->avatarUrl($c['pose']) }}" alt="Smooth the turtle, resting">
    </button>
@elseif($fab)
    <button type="button" class="sg-fab" wire:click="{{ $chat ? 'openChat' : 'reopen' }}" aria-label="Ask Smooth">
        <img src="{{ $this->avatarUrl($c['pose']) }}" alt="Smooth the turtle">
        <span class="sg-fab-badge">{{ $chat ? '💬' : '?' }}</span>
    </button>
@endif
@endif
</div>

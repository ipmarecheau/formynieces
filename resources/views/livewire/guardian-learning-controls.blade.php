<section class="g-card" aria-labelledby="lc-h">
    @if ($child)
        <h2 id="lc-h">{{ $first }}'s learning</h2>
        <p class="g-muted" style="margin-bottom:6px;">Only you see these controls.</p>

        @if ($flash)
            <div class="g-flash" role="status" style="margin-top:10px;">{{ $flash }}</div>
        @endif

        @if (! $hasPlan && ! $child->isPaused())
            {{-- Audit r2 N11: nothing to pause or retake before the placement check — say what comes next. --}}
            <div class="g-switch">
                <span class="g-switch-t">Placement check: not taken yet
                    <small>{{ $first }} takes it after signing in. It finds what {{ $first }} already knows, then builds the weekly plan. Pause and retake appear here once the plan exists.</small>
                </span>
                <a href="{{ route('guardian.dashboard') }}#login" class="g-btn g-btn-out"><x-guardian.icon name="key" :size="18" /> Login</a>
            </div>
        @else
            <div class="g-switch">
                <span class="g-switch-t">
                    @if ($child->isPaused())
                        <span class="g-badge warn">Paused</span> since {{ \Illuminate\Support\Carbon::parse($child->paused_at)->format('j M Y') }}
                        <small>Streaks are frozen and no new topics are set.</small>
                    @else
                        <span class="g-badge good">Learning is on</span>
                        <small>Pause for holidays or illness — nothing counts against {{ $first }} while paused.</small>
                    @endif
                </span>
                @if ($child->isPaused())
                    <button type="button" class="g-btn" wire:click="resumeJourney">Resume</button>
                @else
                    <button type="button" class="g-btn g-btn-out" wire:click="pauseJourney"
                            wire:confirm="Pause {{ $first }}'s learning? Streaks freeze and no new topics are set until you resume. Progress is kept.">
                        <x-guardian.icon name="pause" :size="18" /> Pause
                    </button>
                @endif
            </div>

            @if ($hasPlan)
                <div class="g-switch">
                    <span class="g-switch-t">Placement check<small>Ask {{ $first }} to take it again if the plan feels too easy or too hard. It replaces what it found before.</small></span>
                    <button type="button" class="g-btn g-btn-out" wire:click="requestRetake"
                            wire:confirm="Start a new placement check for {{ $first }}? They'll take it next time they sign in, and their plan will follow the new result.">Retake</button>
                </div>
            @endif
        @endif

        @if ($pauses->isNotEmpty())
            <details style="margin-top:8px;">
                <summary class="g-muted" style="min-height:44px; display:flex; align-items:center; cursor:pointer; font-weight:800;">Pause history ({{ $pauses->count() }})</summary>
                <ul style="list-style:none;">
                    @foreach ($pauses as $span)
                        <li class="g-muted" style="padding:4px 0;">{{ $span->paused_at?->format('j M Y') }} — {{ $span->resumed_at ? $span->resumed_at->format('j M Y') : 'still paused' }}</li>
                    @endforeach
                </ul>
            </details>
        @endif
    @else
        <h2 id="lc-h">Learning controls</h2>
        <p class="g-muted">Add a child to manage their learning here.</p>
    @endif
</section>

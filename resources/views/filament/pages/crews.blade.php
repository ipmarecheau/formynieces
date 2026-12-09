{{-- CR-01/05 — crews for one class and every crew chat. --}}
<x-filament-panels::page>
    <style>
        .cw { display: grid; gap: 16px; font-size: 14px; }
        .cw-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 14px 16px; }
        .dark .cw-card { background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.1); }
        .cw-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .cw-in { border: 1px solid #d1d5db; border-radius: 8px; padding: 6px 9px; background: transparent; }
        .cw-btn { border-radius: 8px; padding: 7px 12px; font-weight: 600; border: 1px solid #0d8796; background: #0d8796; color: #fff; cursor: pointer; }
        .cw-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
        .cw-muted { color: #6b7280; }
        .cw-blocked { background: #fef2f2; border-radius: 8px; padding: 6px 8px; }
    </style>

    <div class="cw">
        <div class="cw-card cw-row">
            <select class="cw-in" wire:model.live="group" aria-label="Class">
                @foreach ($this->classOptions() as $key => $label)
                    <option value="{{ $key }}">{{ $label }}</option>
                @endforeach
            </select>
            <span style="flex:1"></span>
            <button type="button" class="cw-btn" wire:click="buildCrews" wire:confirm="Set new crews for this class? Current crews are replaced.">Set this term's crews</button>
        </div>

        @php
            $crews = $this->crews();
        @endphp
        <div class="cw-grid">
            @forelse ($crews as $crew)
                <div class="cw-card" wire:key="crew-{{ $crew->id }}">
                    <p style="font-weight:700;margin-bottom:6px;">The {{ $crew->name }}</p>
                    @foreach ($crew->members as $member)
                        <div class="cw-row" style="justify-content:space-between;margin-bottom:4px;">
                            <span>{{ $member->name }} <span class="cw-muted">· {{ $this->weeklyXp($member) }} XP this week</span></span>
                            <select class="cw-in" aria-label="Move {{ $member->name }}" wire:change="moveTo({{ $member->id }}, $event.target.value)">
                                @foreach ($crews as $option)
                                    <option value="{{ $option->id }}" @selected($option->id === $crew->id)>{{ $option->name }}</option>
                                @endforeach
                            </select>
                        </div>
                    @endforeach
                </div>
            @empty
                <div class="cw-card"><p class="cw-muted">No crews yet — set this term's crews.</p></div>
            @endforelse
        </div>

        @php
            $unplaced = $this->unplaced();
        @endphp
        @if ($crews->isNotEmpty() && $unplaced->isNotEmpty())
            <div class="cw-card">
                <p style="font-weight:700;margin-bottom:6px;">Not in a crew yet</p>
                @foreach ($unplaced as $student)
                    <div class="cw-row" style="margin-bottom:4px;">
                        <span>{{ $student->name }}</span>
                        <select class="cw-in" aria-label="Place {{ $student->name }}" wire:change="moveTo({{ $student->id }}, $event.target.value)">
                            <option value="">Choose a crew…</option>
                            @foreach ($crews as $option)
                                <option value="{{ $option->id }}">{{ $option->name }}</option>
                            @endforeach
                        </select>
                    </div>
                @endforeach
            </div>
        @endif

        <div class="cw-card" wire:poll.15s>
            <p style="font-weight:700;margin-bottom:6px;">Crew chat — every message, newest first</p>
            @forelse ($this->messages() as $message)
                <p class="{{ $message->status === \App\Models\CrewMessage::BLOCKED ? 'cw-blocked' : '' }}" style="margin-bottom:4px;">
                    <span class="cw-muted">{{ $message->created_at->format('D g:i a') }} · {{ $message->crew->name }} ·</span>
                    <strong>{{ $message->student->name }}:</strong> {{ $message->body }}
                    @if ($message->status === \App\Models\CrewMessage::BLOCKED)
                        <span class="cw-muted">— blocked ({{ $message->blocked_reason }})</span>
                    @endif
                </p>
            @empty
                <p class="cw-muted">No messages yet.</p>
            @endforelse
        </div>
    </div>
</x-filament-panels::page>

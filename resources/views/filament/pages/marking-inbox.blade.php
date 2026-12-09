{{-- HW-12 — paper homework waiting for a mark, oldest first. --}}
<x-filament-panels::page>
    <style>
        .mi { display: grid; gap: 14px; font-size: 14px; }
        .mi-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 14px 16px; display: grid; gap: 10px; }
        .dark .mi-card { background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.1); }
        .mi-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .mi-muted { color: #6b7280; }
        .mi-in { border: 1px solid #d1d5db; border-radius: 8px; padding: 7px 10px; background: transparent; }
        .mi-btn { border-radius: 8px; padding: 7px 14px; font-weight: 600; border: 1px solid #0d8796; background: #0d8796; color: #fff; cursor: pointer; }
        .mi-pages { display: flex; flex-wrap: wrap; gap: 8px; }
        .mi-pages a { display: block; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; }
        .mi-pages img { width: 120px; height: 150px; object-fit: cover; display: block; }
        .mi-pdf { display: grid; place-items: center; width: 120px; height: 150px; font-weight: 700; color: #086773; }
        .mi-badge { display: inline-block; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 99px; background: #e3f3f5; color: #086773; }
        .mi-badge.late { background: #fef3c7; color: #92400e; }
    </style>

    @php($queue = $this->queue())

    <div class="mi">
        @forelse ($queue as $submission)
            <div class="mi-card" wire:key="mi-{{ $submission->id }}">
                <div class="mi-row">
                    <strong>{{ $submission->student->name }}</strong>
                    <span>· {{ $submission->assignment->title }}</span>
                    @if ($submission->assignment->module)
                        <span class="mi-badge">{{ $submission->assignment->module->topic }}</span>
                    @endif
                    @if ($submission->is_late)
                        <span class="mi-badge late">Late</span>
                    @endif
                    <span style="flex:1"></span>
                    <span class="mi-muted">Handed in {{ $submission->submitted_at->diffForHumans() }}</span>
                </div>
                <div class="mi-pages">
                    @foreach ($submission->pages as $page)
                        <a href="{{ route('homework.page', $page) }}" target="_blank" rel="noopener">
                            @if ($page->isImage())
                                <img src="{{ route('homework.page', $page) }}" alt="Page {{ $loop->iteration }}">
                            @else
                                <span class="mi-pdf">PDF {{ $loop->iteration }}</span>
                            @endif
                        </a>
                    @endforeach
                </div>
                @if ($submission->ai_suggested_mark)
                    <p class="mi-muted">AI draft — check it before sending.</p>
                @endif
                <div class="mi-row">
                    <input class="mi-in" style="width:120px" wire:model="marks.{{ $submission->id }}" placeholder="Mark, e.g. 8/10" aria-label="Mark for {{ $submission->student->name }}">
                    <input class="mi-in" style="flex:1;min-width:220px" wire:model="comments.{{ $submission->id }}" placeholder="Comment for the child and parent" aria-label="Comment for {{ $submission->student->name }}">
                    <button type="button" class="mi-btn" wire:click="approve({{ $submission->id }})">Approve and send</button>
                </div>
            </div>
        @empty
            <div class="mi-card"><p class="mi-muted">Nothing waiting — every handed-in paper homework is marked.</p></div>
        @endforelse
    </div>
</x-filament-panels::page>

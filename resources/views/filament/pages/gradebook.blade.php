{{-- ED-03/04 — the class gradebook and what to review from the latest drill. --}}
<x-filament-panels::page>
    <style>
        .gb { display: grid; gap: 18px; font-size: 14px; }
        .gb-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 14px 16px; overflow-x: auto; }
        .dark .gb-card { background: rgba(255,255,255,.04); border-color: rgba(255,255,255,.1); }
        .gb table { width: 100%; border-collapse: collapse; }
        .gb th, .gb td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #f0f0f0; vertical-align: top; }
        .gb-muted { color: #6b7280; }
        .gb-in { border: 1px solid #d1d5db; border-radius: 8px; padding: 7px 10px; background: transparent; }
    </style>
    @php($drills = $this->drills())
    <div class="gb">
        <div>
            <select class="gb-in" wire:model.live="group" aria-label="Class">
                @foreach ($this->classOptions() as $key => $label)
                    <option value="{{ $key }}">{{ $label }}</option>
                @endforeach
            </select>
        </div>

        <div class="gb-card">
            <table>
                <thead>
                    <tr>
                        <th>Child</th>
                        @foreach ($drills as $drill)
                            <th>Drill {{ $drill->held_on->format('j M') }}</th>
                        @endforeach
                        <th>Homework marks</th>
                    </tr>
                </thead>
                <tbody>
                    @forelse ($this->rows() as $row)
                        <tr>
                            <td>{{ $row['name'] }}</td>
                            @foreach ($drills as $drill)
                                <td>{{ $row['drills'][$drill->id] ?? '—' }}</td>
                            @endforeach
                            <td class="gb-muted">{{ $row['homework'] ? implode(' · ', $row['homework']) : '—' }}</td>
                        </tr>
                    @empty
                        <tr><td class="gb-muted">No children in this class yet.</td></tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        <div class="gb-card">
            <p style="font-weight:700;margin-bottom:8px;">To review next class — most missed in the latest drill</p>
            @forelse ($this->mostMissed() as $row)
                <p>{{ $row['wrong'] }} of {{ $row['sat'] }} missed: {{ $row['question']->prompt }}</p>
            @empty
                <p class="gb-muted">No drill results yet.</p>
            @endforelse
        </div>

        {{-- CP-08: a short note on each child this week, shown on top of the parent's class view --}}
        <div class="gb-card">
            <p style="font-weight:700;margin-bottom:8px;">This week's notes to parents</p>
            @forelse ($this->noteStudents() as $student)
                <div style="display:flex;gap:8px;align-items:flex-start;margin-bottom:8px;" wire:key="note-{{ $student->id }}">
                    <span style="width:140px;flex:none;padding-top:7px;">{{ $student->name }}</span>
                    <textarea class="gb-in" style="flex:1" rows="2" wire:model="notes.{{ $student->id }}" placeholder="Strong week on fractions — keep drilling word problems."></textarea>
                    <button type="button" class="gb-in" style="cursor:pointer;font-weight:600;" wire:click="saveNote({{ $student->id }})">Save</button>
                </div>
            @empty
                <p class="gb-muted">No children in this class yet.</p>
            @endforelse
        </div>
    </div>
</x-filament-panels::page>

{{-- ED-03/04 — the class gradebook and what to review from the latest drill.
     CV-01..03 / TD-08 — each child as a card: island ring, plan chip, pace badge, plan + minutes menu. --}}
<x-filament-panels::page>
    @php
        $drills = $this->drills();
        $scoreRows = $this->rows();
        $latestDrill = $drills->last();
        $scoresById = $scoreRows->keyBy('id');
    @endphp
    <div class="ss-stack">
        <div class="ss-toolbar">
            <label class="ss-field">
                <span class="ss-field-label">Class</span>
                <select class="ss-input" wire:model.live="group" aria-label="Class">
                    @foreach ($this->classOptions() as $key => $label)
                        <option value="{{ $key }}">{{ $label }}</option>
                    @endforeach
                </select>
            </label>
        </div>

        {{-- CV-01..03: each child's Voyage and study plan; sprint and minutes changes ask first. --}}
        <section class="ss-card" data-testid="class-plans">
            <h3 class="ss-card-title">Voyage &amp; study plan</h3>
            <div class="ss-students">
                @forelse ($this->planRows as $row)
                    @php
                        $voyage = $row['voyage'];
                        $islandPercent = $voyage['island_total'] > 0 ? (int) round($voyage['island_done'] / $voyage['island_total'] * 100) : 0;
                        $tone = \App\Services\Pacing\PlanOverview::paceTone($row['status']);
                        $paceLabel = \App\Services\Pacing\PlanOverview::paceLabel($row['status']);
                        $note = trim($notes[$row['id']] ?? '');
                        $score = $scoresById[$row['id']] ?? null;
                        $latestScore = ($latestDrill && $score) ? ($score['drills'][$latestDrill->id] ?? null) : null;
                    @endphp
                    <article class="ss-student" wire:key="plan-{{ $row['id'] }}" data-testid="student-card-{{ $row['id'] }}">
                        <header class="ss-student-head">
                            <span class="ss-avatar" aria-hidden="true">{{ mb_strtoupper(mb_substr($row['name'], 0, 1)) }}</span>
                            <span class="ss-student-id">
                                <strong>{{ $row['name'] }}</strong>
                                <span class="ss-muted">{{ $voyage['done'] }}/{{ $voyage['total'] }} levels</span>
                            </span>
                            @include('filament.admin.ring', [
                                'percent' => $islandPercent,
                                'size' => 52,
                                'caption' => $voyage['island_number'] ? 'Isle '.$voyage['island_number'] : '—',
                                'label' => $voyage['island'] ? "Island {$voyage['island_number']}: {$voyage['island_done']} of {$voyage['island_total']} levels" : 'No island yet',
                            ])
                        </header>

                        @if ($voyage['island'])
                            <p class="ss-student-island">Island {{ $voyage['island_number'] }} · {{ $voyage['island'] }} · {{ $voyage['island_done'] }}/{{ $voyage['island_total'] }}</p>
                        @endif

                        <div class="ss-chips">
                            <span class="ss-badge ss-badge--{{ $tone }}">{{ $paceLabel }}</span>
                            <span class="ss-chip">{{ $row['mode'] }}</span>
                            @if ($row['minutes'])
                                <span class="ss-chip">~{{ $row['minutes'] }} min/day</span>
                            @endif
                            @if ($latestScore)
                                <span class="ss-chip">Drill {{ $latestScore }}</span>
                            @endif
                        </div>

                        @if ($row['journey'])
                            <details class="ss-menu" wire:ignore.self>
                                <summary class="ss-menu-btn">Plan &amp; minutes</summary>
                                <div class="ss-menu-body">
                                    @if ($row['journey']->isSprint())
                                        <button type="button" class="ss-btn ss-btn--line" wire:click="setPlan({{ $row['id'] }}, 'standard')" wire:confirm="Put {{ $row['name'] }} back on the full syllabus?">Full syllabus</button>
                                    @else
                                        @foreach (['sprint_3m' => '3-mo sprint', 'sprint_1m' => '1-mo sprint'] as $mode => $label)
                                            @if (isset($row['sprint_options'][$mode]))
                                                <span class="ss-opt">
                                                    <button type="button" class="ss-btn ss-btn--line" wire:click="setPlan({{ $row['id'] }}, '{{ $mode }}')" wire:confirm="Put {{ $row['name'] }} on a {{ $label }}? Weekly topics will follow it." @disabled(! $row['sprint_options'][$mode]['eligible'])>{{ $label }}</button>
                                                    @unless ($row['sprint_options'][$mode]['eligible'])
                                                        <span class="ss-reason" data-testid="reason-{{ $mode }}">{{ $row['sprint_options'][$mode]['reason'] }}</span>
                                                    @endunless
                                                </span>
                                            @endif
                                        @endforeach
                                    @endif
                                    <span class="ss-minutes">
                                        <button type="button" class="ss-btn ss-btn--line" wire:click="adjustMinutes({{ $row['id'] }}, -15)" wire:confirm="Lower {{ $row['name'] }}'s planned study time by 15 minutes a day?" aria-label="15 fewer minutes a day">− 15 min</button>
                                        <button type="button" class="ss-btn ss-btn--line" wire:click="adjustMinutes({{ $row['id'] }}, 15)" wire:confirm="Raise {{ $row['name'] }}'s planned study time by 15 minutes a day?" aria-label="15 more minutes a day">+ 15 min</button>
                                    </span>
                                </div>
                            </details>
                        @else
                            <p class="ss-muted">No plan yet (placement check not done).</p>
                        @endif

                        {{-- CP-08: this week's note to the parent, tucked away until needed. --}}
                        <details class="ss-menu" wire:ignore.self>
                            <summary class="ss-menu-btn">{{ $note === '' ? 'Add note' : 'Note to parent' }}</summary>
                            <div class="ss-note">
                                <textarea id="note-{{ $row['id'] }}" class="ss-input" rows="2" wire:model="notes.{{ $row['id'] }}" aria-label="This week's note to {{ $row['name'] }}'s parent"></textarea>
                                <button type="button" class="ss-btn ss-btn--sea" wire:click="saveNote({{ $row['id'] }})">Save note</button>
                            </div>
                        </details>
                        @if ($note !== '')
                            <p class="ss-note-preview">“{{ \Illuminate\Support\Str::limit($note, 70) }}”</p>
                        @endif
                    </article>
                @empty
                    <div class="ss-empty">
                        <img src="{{ asset('images/voyage/companion/smooth.webp') }}" alt="" width="64" height="64">
                        <p>No children in this class yet.</p>
                    </div>
                @endforelse
            </div>
        </section>

        <section class="ss-card">
            <h3 class="ss-card-title">Scores</h3>
            <div class="ss-table-wrap">
                <table class="ss-table">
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
                        @forelse ($scoreRows as $row)
                            <tr>
                                <td>{{ $row['name'] }}</td>
                                @foreach ($drills as $drill)
                                    <td>{{ $row['drills'][$drill->id] ?? '—' }}</td>
                                @endforeach
                                <td class="gb-muted">{{ $row['homework'] ? implode(' · ', $row['homework']) : '—' }}</td>
                            </tr>
                        @empty
                            <tr><td class="ss-muted">No children in this class yet.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        <section class="ss-card">
            <h3 class="ss-card-title">To review next class — most missed in the latest drill</h3>
            @forelse ($this->mostMissed() as $row)
                <p class="ss-missed"><span class="ss-badge ss-badge--warn">{{ $row['wrong'] }} of {{ $row['sat'] }} missed</span> {{ $row['question']->prompt }}</p>
            @empty
                <p class="ss-muted">No drill results yet.</p>
            @endforelse
        </section>

    </div>
</x-filament-panels::page>

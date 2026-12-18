{{-- HW-02/03/06/08 — homework in the app (child and guardian). Phone-first. --}}
<div @class(['hw', 'hw--parent' => $asGuardian])>
    <style>
        .hw { max-width: 640px; margin: 0 auto; padding: 16px 14px 60px; font-family: 'Nunito', system-ui, sans-serif; color: #0b1b24; }
        .hw h1 { font-size: 1.5rem; font-weight: 900; margin: 4px 0 14px; color: #fff; }
        .hw-back { display: inline-flex; align-items: center; min-height: 44px; color: #7fd3dd; font-weight: 800; text-decoration: none; background: none; border: 0; padding: 0; cursor: pointer; font-size: 1rem; }
        .hw-card { background: #fff; border-radius: 18px; padding: 16px; margin-bottom: 12px; box-shadow: 0 8px 24px -16px rgba(7,29,39,.45); }
        .hw-item { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; border: 0; cursor: pointer; font: inherit; color: inherit; min-height: 64px; }
        .hw-item strong { display: block; font-size: 1.05rem; }
        .hw-muted { color: #56697a; font-size: .92rem; }
        .hw-pill { flex: none; margin-left: auto; font-size: .78rem; font-weight: 800; padding: 5px 10px; border-radius: 99px; background: #e3f3f5; color: #086773; }
        .hw-pill.marked { background: #e6f6ee; color: #067647; }
        .hw-pill.missing { background: #fdecea; color: #b42318; }
        .hw-pill.late { background: #fff4d6; color: #7a5600; }
        .hw-pages { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin: 12px 0; }
        .hw-page { border: 1px solid #e6e1d7; border-radius: 12px; overflow: hidden; background: #fbfaf7; }
        .hw-page img { width: 100%; aspect-ratio: 3/4; object-fit: cover; display: block; }
        .hw-page .pdf { display: grid; place-items: center; aspect-ratio: 3/4; font-weight: 800; color: #56697a; }
        .hw-page-tools { display: flex; justify-content: space-between; }
        .hw-page-tools button { flex: 1; min-height: 44px; border: 0; background: none; font-size: 1.05rem; cursor: pointer; }
        .hw-add { display: flex; align-items: center; justify-content: center; min-height: 54px; border-radius: 16px; border: 2px dashed #0d8796; color: #086773; font-weight: 900; cursor: pointer; text-align: center; }
        .hw-add input { position: absolute; width: 1px; height: 1px; opacity: 0; }
        .hw-primary { width: 100%; min-height: 54px; margin-top: 12px; border: 0; border-radius: 16px; background: #f5b301; color: #2d2100; font-weight: 900; font-size: 1.05rem; cursor: pointer; }
        .hw-primary[disabled] { opacity: .5; }
        .hw-err { color: #b42318; font-weight: 700; margin-top: 8px; }
        .hw-ok { background: #e6f6ee; color: #067647; border-radius: 14px; padding: 12px 14px; font-weight: 800; margin-bottom: 12px; }
        .hw-mark { background: #e6f6ee; border-radius: 14px; padding: 12px 14px; margin-top: 10px; }
        /* PH-01: in the parent app the page sits on paper, not the night sea — dark ink, teal links. */
        .hw.hw--parent { max-width: 760px; margin: 0; padding: 0 0 20px; }
        .hw--parent h1 { color: var(--ink, #0f1e2c); font-family: 'Nunito', sans-serif; font-weight: 800; font-size: clamp(26px, 6vw, 34px); }
        .hw--parent .hw-primary { background: var(--sea, #0b5d7a); color: #fff; }
        .hw--parent .hw-add { border-color: var(--sea, #0b5d7a); color: var(--sea-deep, #084a62); }
        .hw--parent .hw-back { color: var(--teal-deep, #0a5c68); }
        .hw--parent .hw-card { border: 1px solid var(--line, #e7ddcd); box-shadow: 0 1px 2px rgba(18,34,46,.06), 0 4px 12px rgba(18,34,46,.05); }
    </style>

    @if ($current)
        <button type="button" class="hw-back" wire:click="close">← All homework</button>
        <h1>{{ $current->assignment->title }}</h1>
        @if ($note)
            <div class="hw-ok" role="status">{{ $note }}</div>
        @endif
        <div class="hw-card">
            <p class="hw-muted">Due {{ $current->assignment->due_on->format('l j F') }} · {{ $this->label($current) }}</p>
            @if ($current->assignment->instructions)
                <p style="margin-top:8px;white-space:pre-line;">{{ $current->assignment->instructions }}</p>
            @endif
            @if ($current->assignment->worksheet_path)
                <p style="margin-top:8px;"><a href="{{ route('homework.worksheet', $current->assignment) }}" style="color:#086773;font-weight:800;">Download the worksheet</a></p>
            @endif

            @if ($current->marked_at)
                <div class="hw-mark">
                    <strong>Mark: {{ $current->mark }}</strong>
                    @if ($current->comment)
                        <p style="margin-top:4px;">“{{ $current->comment }}” — your teacher</p>
                    @endif
                </div>
            @endif
        </div>

        @if ($current->assignment->isApp())
            {{-- HW-11: app homework is a drill on the topic, marked by the app. --}}
            @php
                $answered = app(\App\Services\Homework\HomeworkService::class)->appAnswers($current)->count();
            @endphp
            <div class="hw-card">
                <strong>App homework{{ $current->assignment->module ? ': '.$current->assignment->module->topic : '' }}</strong>
                <p class="hw-muted" style="margin-top:6px;">Answer {{ $current->assignment->questions }} questions on this topic in the app. The app marks it for you.</p>
                @if ($current->marked_at)
                    <p class="hw-muted">Done — handed in {{ $current->submitted_at->diffForHumans() }}.</p>
                @else
                    <p class="hw-muted">{{ min($answered, $current->assignment->questions) }} of {{ $current->assignment->questions }} answered.</p>
                    @unless ($asGuardian)
                        <a class="hw-primary" style="display:inline-block;text-align:center;text-decoration:none;" href="{{ route('practice.enter', $current->assignment->syllabus_module_id) }}">Start the drill</a>
                    @endunless
                @endif
            </div>
        @else
            <div class="hw-card">
                <strong>{{ $current->submitted_at ? 'What was handed in' : 'Your pages' }}</strong>
                @if ($current->pages->isEmpty())
                    <p class="hw-muted" style="margin-top:6px;">Take a photo of each page, or pick photos or a PDF.</p>
                @endif
                <div class="hw-pages">
                    @foreach ($current->pages as $page)
                        <div class="hw-page" wire:key="pg-{{ $page->id }}">
                            @if ($page->isImage())
                                <a href="{{ route('homework.page', $page) }}" target="_blank" rel="noopener"><img src="{{ route('homework.page', $page) }}" alt="Page {{ $loop->iteration }}"></a>
                            @else
                                <a class="pdf" href="{{ route('homework.page', $page) }}" target="_blank" rel="noopener">PDF · page {{ $loop->iteration }}</a>
                            @endif
                            @unless ($current->submitted_at)
                                <div class="hw-page-tools">
                                    <button type="button" aria-label="Move page {{ $loop->iteration }} earlier" wire:click="movePage({{ $page->id }}, -1)" @disabled($loop->first)>◀</button>
                                    <button type="button" aria-label="Remove page {{ $loop->iteration }}" wire:click="removePage({{ $page->id }})">🗑</button>
                                    <button type="button" aria-label="Move page {{ $loop->iteration }} later" wire:click="movePage({{ $page->id }}, 1)" @disabled($loop->last)>▶</button>
                                </div>
                            @endunless
                        </div>
                    @endforeach
                </div>

                @unless ($current->submitted_at)
                    <label class="hw-add">
                        <span wire:loading.remove wire:target="uploads">📷 Add pages</span>
                        <span wire:loading wire:target="uploads">Uploading…</span>
                        <input type="file" wire:model="uploads" multiple accept="image/*,application/pdf">
                    </label>
                    @error('uploads.*') <p class="hw-err">{{ $message }}</p> @enderror
                    @error('uploads') <p class="hw-err">{{ $message }}</p> @enderror
                    <button type="button" class="hw-primary" wire:click="handIn" @disabled($current->pages->isEmpty())>Hand it in</button>
                @else
                    <p class="hw-muted">Handed in {{ $current->submitted_at->diffForHumans() }}{{ $asGuardian && $current->uploaded_by === 'guardian' ? ' by you' : '' }}.</p>
                @endunless
            </div>
        @endif
    @else
        @if ($asGuardian)
            <a class="hw-back" href="{{ route('guardian.class') }}">← Class</a>
        @else
            <a class="hw-back" href="{{ route('student.voyage') }}">← Back to my Voyage</a>
        @endif
        <h1>{{ $asGuardian ? $student->name.'\'s homework' : 'Your homework' }}</h1>
        @forelse ($submissions as $submission)
            @php $status = $submission->status(); @endphp
            <div class="hw-card" style="padding:4px 16px;" wire:key="hw-{{ $submission->id }}">
                <button type="button" class="hw-item" style="background:none;" wire:click="open({{ $submission->id }})">
                    <span>
                        <strong>{{ $submission->assignment->title }}</strong>
                        <span class="hw-muted">Due {{ $submission->assignment->due_on->format('D j M') }}{{ $submission->marked_at ? ' · Mark: '.$submission->mark : '' }}</span>
                    </span>
                    <span @class(['hw-pill', 'marked' => $status === 'marked', 'missing' => $asGuardian && $status === 'missing', 'late' => $asGuardian && $status === 'late'])>{{ $this->label($submission) }}</span>
                </button>
            </div>
        @empty
            <div class="hw-card" data-testid="homework-empty">
                <p class="hw-muted">No homework yet — it will appear here when the teacher sets it.</p>
                @if ($emptyHelp && $emptyHelp['nextClass'])
                    <p>Next class: <b>{{ $emptyHelp['nextClass'] }}</b> ⛵</p>
                @endif
                @if ($emptyHelp && $emptyHelp['level'])
                    <a class="hw-primary" style="display:flex;align-items:center;justify-content:center;text-decoration:none;margin-top:10px;" href="{{ $emptyHelp['level']['url'] }}">While you wait: {{ $emptyHelp['level']['topic'] }} →</a>
                @elseif ($emptyHelp)
                    <a class="hw-primary" style="display:flex;align-items:center;justify-content:center;text-decoration:none;margin-top:10px;" href="{{ route('student.voyage') }}">Sail to my Voyage →</a>
                @endif
            </div>
        @endforelse
    @endif
</div>

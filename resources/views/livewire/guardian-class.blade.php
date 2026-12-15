<div>
    @if ($child === null)
        <h1 class="g-page-h">Class</h1>
        <div class="g-card" style="text-align:center; padding:36px 22px;">
            <h2>Add your first child</h2>
            <p class="g-p" style="margin:6px 0 16px;">Their class, homework and marks show here.</p>
            <a href="{{ route('child.setup') }}" class="g-btn"><x-guardian.icon name="plus" /> Add child</a>
        </div>
    @else
        <h1 class="g-page-h">{{ explode(' ', trim($child->name))[0] }}'s class</h1>
        <p class="g-page-sub">Live class, homework and marks, and practice papers.</p>

        <livewire:guardian-class-card :student-id="$child->id" :key="'gcc-'.$child->id" />

        <section class="g-card" aria-label="Practice at home">
            <a href="{{ route('guardian.homework', $child) }}" class="g-row">
                <x-guardian.icon name="pen" />
                <span class="g-row-t">Homework<span class="g-row-s">Hand in pages for {{ $child->name }}, see marks</span></span>
                <x-guardian.icon name="arrow" :size="18" />
            </a>
            <a href="{{ route('guardian.past-papers', $child) }}" class="g-row">
                <x-guardian.icon name="paper" />
                <span class="g-row-t">Practice papers<span class="g-row-s">Print a paper for the table, then review it together</span></span>
                <x-guardian.icon name="arrow" :size="18" />
            </a>
        </section>
    @endif
</div>

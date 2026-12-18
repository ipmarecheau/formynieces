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

    @endif
</div>

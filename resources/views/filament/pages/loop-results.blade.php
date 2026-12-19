<x-filament::page>
    <x-filament::section>
        <x-slot name="heading">Exam-style accuracy against each child's own start</x-slot>
        <x-slot name="description">The daily mission's exam mix (two exam-style practice questions from the bank, from learned topics, one try, no help — not real SEA papers). First {{ \App\Services\Practice\HonestProgress::WINDOW }} answers vs latest {{ \App\Services\Practice\HonestProgress::WINDOW }}, Medium and Tricky weighted equally; a change counts only past about {{ \App\Services\Practice\HonestProgress::STANDARD_ERRORS }} standard errors (never under {{ \App\Services\Practice\HonestProgress::MEANINGFUL_POINTS }} points). Test accounts excluded.</x-slot>

        @if ($cohort['measured'] === 0)
            <p data-testid="loop-results-empty">No child has enough exam-mix answers yet ({{ \App\Services\Practice\HonestProgress::WINDOW * 2 }} needed). {{ $cohort['students'] }} children in total.</p>
        @else
            <p style="font-size: 1.5rem; font-weight: 700;" data-testid="share-not-progressing">{{ $cohort['share_not_progressing'] }}% not progressing</p>
            <p>{{ $cohort['not_progressing'] }} of {{ $cohort['measured'] }} measured children are flat or down; {{ $cohort['progressing'] }} are up. {{ $cohort['students'] - $cohort['measured'] }} more don't have enough answers yet.</p>
            <p data-testid="average-change">Average change: {{ $cohort['average_change'] > 0 ? '+' : '' }}{{ $cohort['average_change'] }} points.</p>
        @endif
    </x-filament::section>
</x-filament::page>

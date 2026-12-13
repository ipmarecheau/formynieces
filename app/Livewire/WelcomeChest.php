<?php

namespace App\Livewire;

use App\Models\XpEvent;
use App\Services\Crews\XpLedger;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\View\View;
use Livewire\Component;

/**
 * Welcome back (child-day audit, 2026-12-12): a closed treasure chest holds every reward earned
 * since the child last opened one. Tapping it reveals the prizes and the XP counter climbs from
 * the old total to the new one. XP never goes down: with nothing new the chest is already open,
 * the counter holds steady, and it says what fills the next chest (journey audit).
 */
class WelcomeChest extends Component
{
    /** What each XP source is called in the chest. */
    public const PRIZE_LABELS = XpLedger::CHEST_REASONS + [
        'answer' => 'You answered questions',
        'welcome' => 'Your welcome treasure',
    ];

    public bool $opened = false;

    /** XP before the chest's prizes are added. */
    public int $xpBefore = 0;

    /** XP after they are added (the same as before when the chest is empty). */
    public int $xpAfter = 0;

    /** @var array<int, array{reason: string, count: int, points: int}> */
    public array $prizes = [];

    public function mount(): void
    {
        $lifetime = (int) XpEvent::where('student_id', auth()->id())->sum('points');
        $this->xpBefore = $lifetime - (int) $this->pending()->sum('points');
        $this->xpAfter = $this->xpBefore;

        // Journey audit: the chest only teases prizes when it holds some. With nothing new it
        // starts open and says what fills the next one, so it never promises then disappoints.
        $this->opened = ! $this->pending()->exists();
    }

    /** Open the chest: show the prizes, add them to XP, and mark them celebrated (once only). */
    public function open(): void
    {
        if ($this->opened) {
            return;
        }

        $events = $this->pending()->orderBy('id')->get();

        $this->prizes = $events->groupBy('source')
            ->map(fn ($group, string $source): array => [
                'reason' => self::PRIZE_LABELS[$source] ?? 'You earned a reward',
                'count' => $group->count(),
                'points' => (int) $group->sum('points'),
            ])
            ->sortByDesc('points')
            ->values()
            ->all();

        $this->xpAfter = $this->xpBefore + (int) $events->sum('points');

        if ($events->isNotEmpty()) {
            XpEvent::whereIn('id', $events->pluck('id'))->update(['celebrated_at' => now()]);
        }

        $this->opened = true;
    }

    /** @return Builder<XpEvent> */
    private function pending(): Builder
    {
        return XpEvent::where('student_id', auth()->id())->whereNull('celebrated_at');
    }

    /** Whether this child has unopened prizes waiting (used to route a returning child here). */
    public static function hasPrizesFor(int $studentId): bool
    {
        return XpEvent::where('student_id', $studentId)->whereNull('celebrated_at')->exists();
    }

    public function render(): View
    {
        return view('livewire.welcome-chest');
    }
}

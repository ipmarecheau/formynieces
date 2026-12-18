<?php

namespace App\Livewire;

use App\Models\User;
use App\Models\XpEvent;
use App\Services\Crews\XpLedger;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\View\View;
use Livewire\Component;

/**
 * TC-01 — a treasure chest pops on the child's map for every reward they haven't opened yet.
 * Tapping it opens the chest, shows what they earned, and marks those rewards celebrated, so
 * each one is celebrated exactly once. Rewards that arrive together share one chest.
 */
class TreasureChest extends Component
{
    public bool $opened = false;

    /** @var array<int, array{reason: string, points: int}> */
    public array $rewards = [];

    public int $total = 0;

    public bool $closed = false;

    public function mount(): void
    {
        // CO-20: one pop-up per visit. On the visit Smooth's briefing sails in, the chest waits
        // for her next visit rather than stacking under the briefing.
        if (SmoothBriefing::pendingFor(auth()->user())) {
            return;
        }

        $this->loadRewards();
    }

    /**
     * Week-sim audit W10: the welcome-back splash already offered every reward up to this XP event
     * id today, so the Voyage chest only pops for rewards earned after it — one chest per reward
     * per visit. Rewards she left unopened wait for her next welcome-back chest.
     */
    public const SPLASH_SEEN_KEY = 'welcome-chest.seen-upto';

    /** CO-20: whether a chest is waiting to pop for this child (so tips can wait their turn). */
    public static function hasPendingFor(?User $user): bool
    {
        return $user !== null && self::pendingQuery($user->id)->exists();
    }

    /** @return Builder<XpEvent> */
    private static function pendingQuery(int $studentId): Builder
    {
        $seen = session(self::SPLASH_SEEN_KEY);

        return XpEvent::where('student_id', $studentId)
            ->whereIn('source', array_keys(XpLedger::CHEST_REASONS))
            ->whereNull('celebrated_at')
            ->when(is_array($seen) && ($seen['on'] ?? null) === now()->toDateString(), fn (Builder $query) => $query->where('id', '>', (int) $seen['id']));
    }

    public function open(): void
    {
        if ($this->rewards === []) {
            return;
        }

        $this->pending()->update(['celebrated_at' => now()]);
        $this->opened = true;
    }

    public function close(): void
    {
        $this->closed = true;
    }

    private function loadRewards(): void
    {
        $events = $this->pending()->orderBy('id')->get();

        $this->rewards = $events->map(fn (XpEvent $event): array => [
            'reason' => XpLedger::CHEST_REASONS[$event->source],
            'points' => $event->points,
        ])->all();
        $this->total = (int) $events->sum('points');
    }

    /** @return Builder<XpEvent> */
    private function pending(): Builder
    {
        return self::pendingQuery((int) auth()->id());
    }

    /** The rewards grouped for display, e.g. "You finished a lesson ×2". */
    public function grouped(): Collection
    {
        return collect($this->rewards)->groupBy('reason')->map(fn (Collection $group, string $reason): array => [
            'reason' => $reason,
            'count' => $group->count(),
            'points' => (int) $group->sum('points'),
        ])->values();
    }

    public function render(): View
    {
        return view('livewire.treasure-chest');
    }
}

<?php

namespace App\Livewire;

use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Motivation\TodaysOrders;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\View\View;
use Livewire\Component;

/**
 * CO-14 — the first time a child opens their Voyage each day, a big Smooth sails across the
 * screen with what matters today and this week, then points them to Captain's Orders, where
 * Smooth can always be found. Dismissing sends Smooth sailing off and lights up the Orders.
 */
class SmoothBriefing extends Component
{
    /** Session key holding the date the child was last briefed. */
    public const SESSION_KEY = 'smooth-briefed-on';

    /** The most tasks Smooth reads out for today, so the briefing stays short. */
    public const MAX_TODAY = 4;

    /** CO-15: how often Captain's Orders lights up to draw the child's eye. */
    public const ATTENTION_MINUTES = 30;

    public bool $show = false;

    public function mount(): void
    {
        // Level climb audit: when the Voyage opens with a message for her (a locked island, the
        // next class), she reads that first; the briefing waits for her next visit to the map.
        $hasMessage = session()->has('lockMessage') || session()->has('writingGate')
            || session()->has('voyageNote') || session()->has('status');

        $this->show = ! $hasMessage && self::pendingFor(auth()->user());
    }

    /**
     * Whether this child still has today's briefing to see. Remembered on the server as well as
     * in the session (child-day audit), so a new sign-in the same day doesn't bring it back.
     */
    public static function pendingFor(?User $user): bool
    {
        if ($user === null || ! $user->isStudent()) {
            return false;
        }

        $today = Carbon::today()->toDateString();

        return session(self::SESSION_KEY) !== $today
            && Cache::get(self::cacheKey($user->id)) !== $today;
    }

    private static function cacheKey(int $userId): string
    {
        return "smooth-briefed:{$userId}";
    }

    public function dismiss(): void
    {
        session([self::SESSION_KEY => $this->today()->toDateString()]);
        Cache::put(self::cacheKey((int) auth()->id()), $this->today()->toDateString(), $this->today()->endOfDay());
        $this->show = false;
        $this->dispatch('orders-attention');
    }

    /**
     * CO-19 — today's jobs still to do, named exactly as the Orders sheet names them: the counted
     * orders first ("Morning Tide", "Sail the map: Factors and primes", "Writer's Log"), then
     * today's class, then anything else from class. No list of the week's topics.
     *
     * @return array<int, string>
     */
    public function todayTasks(): array
    {
        $rows = collect(app(TodaysOrders::class)->for(auth()->user(), $this->today())['rows'])
            ->reject(fn (array $row): bool => $row['state'] === 'done');

        $label = fn (array $row): string => match (true) {
            $row['detail'] !== null => "{$row['label']}: {$row['detail']}",
            $row['kind'] === 'class' && $row['state'] !== 'done' && ($row['starts'] ?? null) !== null => "{$row['label']} at {$row['starts']}",
            default => $row['label'],
        };

        $duties = $rows->where('kind', 'duty')->map($label);
        $class = $rows->where('kind', 'class')->map($label);
        $rest = $rows->whereNotIn('kind', ['duty', 'class'])->where('counted', true)->map($label);

        return $duties->merge($class)->merge($rest)->unique()->take(self::MAX_TODAY)->values()->all();
    }

    /** @return array{goal: int, done: int, topics: array<int, string>} This week's mission. */
    public function week(): array
    {
        $targets = WeeklyTarget::with('module')
            ->where('student_id', auth()->id())
            ->where('week_start_date', $this->today()->startOfWeek()->toDateString())
            ->get();
        $open = $targets->reject(fn (WeeklyTarget $t): bool => $t->state() === 'completed');

        return [
            'goal' => $targets->count(),
            'done' => $targets->count() - $open->count(),
            'topics' => $open->take(2)->map(fn (WeeklyTarget $t): string => (string) $t->module?->childTitle())->filter()->values()->all(),
        ];
    }

    private function today(): Carbon
    {
        return Carbon::today();
    }

    public function render(): View
    {
        return view('livewire.smooth-briefing');
    }
}

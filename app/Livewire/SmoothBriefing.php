<?php

namespace App\Livewire;

use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Motivation\DailyPlanComposer;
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

    /** @return array<int, string> Today's important tasks still to do, most urgent first. */
    public function todayTasks(): array
    {
        $student = auth()->user();
        $composer = app(DailyPlanComposer::class);
        $plan = $composer->forDay($student->id, $this->today());

        $tasks = collect(app(StudyLoopTasks::class)->for($student))
            ->reject(fn (array $task): bool => $task['done'])
            ->pluck('label');

        $tasks = $tasks->merge(
            collect($composer->todaysLessonTasks($student->id, $this->today()))
                ->reject(fn (array $task): bool => $task['done'])
                ->map(fn (array $task): string => 'Learn: '.$task['topic'])
        );

        $tasks = $tasks->merge(
            collect($plan->duties)->reject(fn ($done): bool => (bool) $done)
                ->keys()->map(fn (string $key): string => CaptainsOrders::DUTY_LABELS[$key] ?? ucfirst($key))
        );

        return $tasks->unique()->take(self::MAX_TODAY)->values()->all();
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
            'topics' => $open->take(2)->map(fn (WeeklyTarget $t): string => (string) $t->module?->topic)->filter()->values()->all(),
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

<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\StudentStreak;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Services\Motivation\StreakEconomyService;
use App\Services\Motivation\TodaysOrders;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\IslandLock;
use App\Support\VoyageCompanion;
use App\Support\VoyageInteriors;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\View\View;

/**
 * The Voyage — the student's home. A gamified sea of island-worlds; her one front
 * door into learning.
 *
 * Tier 1 (overworld) is a hub of island-worlds. Deeper tiers (island regions, then
 * the level path) build on the same AdventureMapBuilder data. The map is
 * mastery-gated and always kind: island cards show a conquered COUNT, never a pace
 * percentage. This week's target islands shimmer (SH-02) and her streak rides along
 * the top (SH-04) — everything a child touches is reached from here.
 */
final class VoyageController extends Controller
{
    public function __construct(
        private AdventureMapBuilder $map,
    ) {}

    public function overworld(Request $request): View
    {
        $user = $request->user();
        $islands = $this->map->buildVoyage($user);

        // SH-02: modules named in this week's target — the islands holding them
        // shimmer as "this week", child-kind, no pace or percentage language.
        $thisWeekModuleIds = $this->thisWeekModuleIds($user->id);

        foreach ($islands as &$island) {
            $island['this_week'] = collect($island['levels'])
                ->pluck('id')
                ->intersect($thisWeekModuleIds)
                ->isNotEmpty();
            // IR-01..04: the marker's earned-progress ring (null on a locked island).
            $island['ring'] = AdventureMapBuilder::ringFor($island);
        }
        unset($island);

        // VC-01..03: this week's topics, pulled from the already-loaded island
        // levels (no extra query), for the companion's plan line. Orders re-audit 2 (N4): only the
        // ones still to do, by the short names the orders use ("Factors and primes").
        $thisWeekTopics = collect($islands)
            ->flatMap(fn ($island) => $island['levels'])
            ->whereIn('id', $thisWeekModuleIds)
            ->reject(fn (array $level): bool => (bool) $level['mastered'])
            ->pluck('title')   // #14: child-facing short names, never the syllabus label
            ->values()
            ->all();

        $streaks = $this->streaksFor($user->id);
        $companion = VoyageCompanion::for($user->displayName(), $streaks, $thisWeekTopics);
        $companion['avatarUrl'] = $this->companionAvatarUrl($companion['avatar']);

        // CE-04: a streak-milestone celebration plays once when she next opens her
        // Voyage — named warmly, never as a metric.
        $streakMilestone = app(StreakEconomyService::class)->claimStreakMilestone($user->id);

        // CO-18: the Continue card points at the same "next" lesson as Captain's Orders and Smooth's
        // briefing — the first unfinished weekly target, else the level her boat is on.
        $orders = app(TodaysOrders::class);
        $continueLevel = $orders->nextLesson($user, null, $islands);

        // Level climb audit: "Continue" only once she has started that level; before, "Start".
        $continueStarted = (bool) ($continueLevel['started'] ?? false);

        // CO-16: the nav's "Orders 1/3" chip — the same count as the sheet's ring.
        $today = $orders->for($user);

        return view('voyage.overworld', [
            'ordersDone' => $today['done'],
            'ordersTotal' => $today['total'],
            'user' => $user,
            'islands' => $islands,
            'streaks' => $streaks,
            'companion' => $companion,
            'streakMilestone' => $streakMilestone,
            'continueLevel' => $continueLevel,
            'continueStarted' => $continueStarted,
            'grownUpAsk' => $this->grownUpAskDue($user),
        ]);
    }

    /**
     * CS-20: Smooth asks a child who chose "I'll add it later" for their grown-up's email at most
     * once before noon and once after noon each day, until the day-3 hold takes over (CS-21).
     */
    private function grownUpAskDue(User $user): bool
    {
        if (! $user->needsGrownUpEmail() || $user->mustAddGrownUpEmail()) {
            return false;
        }

        $slot = now()->format('Y-m-d').(now()->hour < 12 ? '-am' : '-pm');

        return Cache::add("grownup-ask:{$user->id}:{$slot}", true, now()->addDay());
    }

    /**
     * Tier 2 — an island's mini-voyage: a walkable interior path of its levels.
     * Locked islands are never enterable; the student is sailed back to the
     * overworld rather than shown a dead end.
     */
    public function island(Request $request, string $island): View|RedirectResponse
    {
        $user = $request->user();
        $islands = $this->map->buildVoyage($user);

        $current = collect($islands)->firstWhere('slug', $island);
        abort_unless($current !== null, 404);

        if ($current['state'] === 'locked') {
            $index = collect($islands)->search(fn (array $candidate): bool => $candidate['slug'] === $island);

            return redirect()->route('student.voyage')
                ->with('lockMessage', IslandLock::messageFor($current['name'], $islands[$index - 1]['name'] ?? null));
        }

        $stops = VoyageInteriors::stopsFor($current['slug'], count($current['levels']));

        // The first not-yet-mastered level is where the boat sits; earlier
        // levels are done, later ones wait their turn (sequential, kind).
        // Loop re-audit 2 (N2): a level with nothing to play in is skipped.
        $currentStop = AdventureMapBuilder::currentStopIndex($current['levels']);

        return view('voyage.island', [
            'user' => $user,
            'island' => $current,
            'stops' => $stops,
            'currentStop' => $currentStop,
            'background' => VoyageInteriors::backgroundFor($current['slug']),
            // Child-day audit: no Writer's Log stop on the map — daily writing lives in Captain's Orders.
            // SH-02: the levels named in this week's target, highlighted on the island.
            'thisWeekModuleIds' => $this->thisWeekModuleIds($user->id),
        ]);
    }

    /**
     * Resolve a companion pose to Smooth's artwork, gracefully falling back to the
     * waving hero until a given pose has been drawn (the chart pose lands later).
     */
    private function companionAvatarUrl(string $pose): string
    {
        $files = [
            'wave' => 'smooth.webp',
            'cheer' => 'smooth-cheer.webp',
            'chart' => 'smooth-chart.webp',
        ];

        $file = $files[$pose] ?? $files['wave'];
        if (! is_file(public_path("images/voyage/companion/{$file}"))) {
            $file = $files['wave'];
        }

        return asset("images/voyage/companion/{$file}");
    }

    /**
     * Module ids named in the student's current-week target.
     *
     * @return array<int, int>
     */
    private function thisWeekModuleIds(int $studentId): array
    {
        return WeeklyTarget::where('student_id', $studentId)
            ->where('week_start_date', now()->startOfWeek()->toDateString())
            ->pluck('module_id')
            ->all();
    }

    /**
     * The student's active streaks, for the child-facing celebration on the Voyage
     * (SH-04). Streaks live here, never in the guardian's honest layer.
     *
     * @return array{practice:int, login:int, mastery:int}
     */
    private function streaksFor(int $studentId): array
    {
        $counts = StudentStreak::where('student_id', $studentId)
            ->pluck('count', 'type');

        return [
            'practice' => (int) ($counts['practice'] ?? 0),
            'login' => (int) ($counts['login'] ?? 0),
            'mastery' => (int) ($counts['mastery'] ?? 0),
            // The master Voyage streak — the one headline streak a child sees (child-day audit).
            'voyage' => (int) ($counts[StreakEconomyService::MASTER_STREAK] ?? 0),
        ];
    }
}

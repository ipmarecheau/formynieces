<?php

namespace App\Http\Controllers;

use App\Livewire\TreasureChest;
use App\Models\StudentPause;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\WeeklyTarget;
use App\Models\XpEvent;
use App\Services\Diagnostic\DiagnosticReconciliation;
use App\Services\Motivation\StreakEconomyService;
use App\Services\Pacing\AdventureMapBuilder;
use Filament\Facades\Filament;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function index(Request $request): View|RedirectResponse
    {
        $user = $request->user();

        // The honest layer has its own home — a guardian is always routed to the
        // Guardian Bridge, never the student dashboard, from /dashboard.
        if ($user->isGuardian()) {
            return redirect()->route('guardian.dashboard');
        }

        // An admin's home is the admin panel, as at sign-in (HomeRoute).
        if ($user->isAdmin()) {
            return redirect(Filament::getPanel('admin')->getUrl());
        }

        // The old roadmap dashboard is a parent's kind of view; a child's home is the Voyage
        // (child-day audit, 2026-12-12). Parents see progress in the Guardian Bridge.
        return redirect()->route('student.voyage');
    }

    /**
     * Welcome a child (a returning one, or a brand-new one): their Voyage streak and a chest of everything earned since last time.
     */
    public function studentSplash(Request $request): View
    {
        $user = $request->user();

        // Child-day audit: one headline streak — the master Voyage streak.
        $voyageStreak = (int) (StudentStreak::where('student_id', $user->id)
            ->where('type', StreakEconomyService::MASTER_STREAK)
            ->value('count') ?? 0);

        // Level climb audit: a child with no XP, no streak and no progress is new — welcome her
        // aboard and name her first stop, instead of "welcome back" and an empty chest.
        $isFirstVisit = $voyageStreak === 0
            && ! XpEvent::where('student_id', $user->id)->exists()
            && ! StudentProgress::where('student_id', $user->id)->whereIn('status', ['mastered', 'mastered_review', 'needs_work'])->exists();

        $firstStop = $isFirstVisit ? app(AdventureMapBuilder::class)->currentLevel($user) : null;

        // Week-sim audit W10: her sign-up day is "Welcome aboard", never "Welcome back".
        $isFirstDay = $isFirstVisit || ($user->created_at?->isToday() ?? false);

        // W10: the chest here offers everything earned so far; the Voyage's pop-up chest then only
        // shows rewards earned after this, so the same prize is never offered twice in one visit.
        if (! $isFirstVisit) {
            session([TreasureChest::SPLASH_SEEN_KEY => [
                'on' => now()->toDateString(),
                'id' => (int) XpEvent::where('student_id', $user->id)->max('id'),
            ]]);
        }

        return view('student-splash', compact('user', 'voyageStreak', 'isFirstVisit', 'isFirstDay', 'firstStop'));
    }

    private function studentDashboard($user): View
    {
        $weeklyTarget = WeeklyTarget::with('module')
            ->where('student_id', $user->id)
            ->where('week_start_date', now()->startOfWeek()->toDateString())
            ->first();

        $progress = StudentProgress::with('module')
            ->where('student_id', $user->id)
            ->get();

        $masteredCount = $progress->where('status', 'mastered')->count();
        $likelyCount = $progress->where('status', 'inferred_mastered')->count();
        $needsCount = $progress->where('status', 'needs_work')->count();
        $totalCount = $progress->count();
        $completionPercent = $totalCount > 0
            ? round(($masteredCount / $totalCount) * 100)
            : 0;

        // Build Subject → topic-prefix → modules hierarchy with per-group tallies.
        $roadmap = $this->buildRoadmap($progress);

        // Practice day-streak (0 if the student has no practice activity yet).
        $dayStreak = StudentStreak::where('student_id', $user->id)
            ->where('type', 'practice')
            ->value('count') ?? 0;

        // Login day-streak (0 if the student has never signed in before).
        $loginStreak = StudentStreak::where('student_id', $user->id)
            ->where('type', 'login')
            ->value('count') ?? 0;

        // Mastery day-streak (0 if the student has not mastered a module yet).
        $masteryStreak = StudentStreak::where('student_id', $user->id)
            ->where('type', 'mastery')
            ->value('count') ?? 0;

        // On-pace week-streak (0 if the student has not had an on-pace week yet).
        // A kind, student-facing celebration of staying on track across weeks.
        $paceStreak = StudentStreak::where('student_id', $user->id)
            ->where('type', 'pace_weeks')
            ->value('count') ?? 0;

        // A kind "welcome back" shows only on the calendar day a broken practice
        // streak was restarted (recordActivity marked restarted_at = today).
        $streakRestarted = StudentStreak::where('student_id', $user->id)
            ->where('type', 'practice')
            ->whereDate('restarted_at', today())
            ->exists();

        return view('dashboard', compact(
            'user',
            'weeklyTarget',
            'progress',
            'roadmap',
            'masteredCount',
            'likelyCount',
            'needsCount',
            'completionPercent',
            'dayStreak',
            'loginStreak',
            'masteryStreak',
            'paceStreak',
            'streakRestarted'
        ));
    }

    /**
     * Group progress rows into Subject => [ prefix => ['items' => [...], 'tally' => [...]] ].
     * Prefix is the part of the topic before the first colon; the leaf is the rest.
     */
    private function buildRoadmap($progress): array
    {
        $roadmap = [];

        foreach ($progress as $item) {
            $subject = $item->module->subject;
            $topic = $item->module->topic;

            [$prefix, $leaf] = $this->splitTopic($topic);

            $roadmap[$subject] ??= [];
            $roadmap[$subject][$prefix] ??= [
                'items' => [],
                'tally' => ['mastered' => 0, 'inferred_mastered' => 0, 'needs_work' => 0],
            ];

            $roadmap[$subject][$prefix]['items'][] = [
                'id' => $item->module->id,
                'leaf' => $leaf,
                'status' => $item->status,
                'section' => $item->module->sea_section,
            ];

            if (isset($roadmap[$subject][$prefix]['tally'][$item->status])) {
                $roadmap[$subject][$prefix]['tally'][$item->status]++;
            }
        }

        return $roadmap;
    }

    /** "Fractions: Addition and Subtraction" => ['Fractions', 'Addition and Subtraction']. */
    private function splitTopic(string $topic): array
    {
        $pos = strpos($topic, ':');
        if ($pos === false) {
            return [$topic, $topic]; // no colon — prefix and leaf are the same
        }

        return [
            trim(substr($topic, 0, $pos)),
            trim(substr($topic, $pos + 1)),
        ];
    }

    private function parentDashboard($user): View
    {
        $students = $user->students()->with([
            'progress.module',
            'weeklyTargets' => fn ($q) => $q->where('week_start_date', now()->startOfWeek()->toDateString())
                ->with('module'),
        ])->get();

        $reconciliation = app(DiagnosticReconciliation::class);

        $studentSummaries = $students->map(function ($student) use ($reconciliation) {
            $progress = $student->progress;
            $masteredCount = $progress->where('status', 'mastered')->count();
            $totalCount = $progress->count();
            $completionPercent = $totalCount > 0
                ? round(($masteredCount / $totalCount) * 100)
                : 0;

            $currentTarget = $student->weeklyTargets->first();

            $isPending = $reconciliation->isPending($student);

            return [
                'student' => $student,
                'completionPercent' => $completionPercent,
                'masteredCount' => $masteredCount,
                'totalCount' => $totalCount,
                'currentTarget' => $currentTarget,
                'isPending' => $isPending,
                'clearedStrands' => $isPending ? $reconciliation->clearedStrands($student) : [],
                'isPaused' => $student->isPaused(),
                'pauseHistory' => StudentPause::where('student_id', $student->id)
                    ->orderByDesc('paused_at')->get(),
            ];
        });

        return view('dashboard', compact('user', 'studentSummaries'));
    }
}

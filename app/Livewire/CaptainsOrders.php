<?php

namespace App\Livewire;

use App\Models\DailyPlan;
use App\Models\DailyReadingAssignment;
use App\Models\HomeworkSubmission;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingSubmission;
use App\Models\XpEvent;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\ExamDrills;
use App\Services\Crews\CrewBuilder;
use App\Services\LearningProfile;
use App\Services\Motivation\TodaysOrders;
use Illuminate\Contracts\View\View;
use Illuminate\Support\Carbon;
use Livewire\Attributes\On;
use Livewire\Attributes\Session;
use Livewire\Component;

/**
 * Captain's Orders — the collapsible Voyage sidebar (CO / SL).
 *
 * Three tabs: Orders (today's brief + this week's goal), Journal (streaks +
 * milestones), and Logs (the day-by-day record).
 * The student is always resolved from the session, never a URL. No pace deficit,
 * percentage, or weeks-behind figure ever appears here (CO-10 / SL-07); a kind
 * weekly goal count is allowed (CO-11).
 */
class CaptainsOrders extends Component
{
    /** Remembered for the visit, so orders she has put away stay away as she sails about. */
    #[Session(key: 'captains-orders.collapsed')]
    public bool $collapsed = false;

    public string $tab = 'orders';

    /** Debug-only day override for previewing another weekday (e.g. ?as_of=2026-08-17). */
    public ?string $asOf = null;

    /** Orders + the Ship's Log (SL-01). The log folds streaks, milestones, grades and recent days into one tab. */
    private const TABS = ['orders', 'journal'];

    /** Child-facing names of the daily duties (kept here for older callers). */
    public const DUTY_LABELS = TodaysOrders::DUTY_LABELS;

    /** CO-17: the week's lessons sit on the mission card, folded away until she asks for them. */
    public bool $showWeek = false;

    /** The day the sheet last opened itself, so it opens on the first visit of each day. */
    #[Session(key: 'captains-orders.opened-on')]
    public ?string $openedOn = null;

    /** The day "Orders cleared!" was last celebrated, so it plays once a day. */
    #[Session(key: 'captains-orders.celebrated-on')]
    public ?string $celebratedOn = null;

    /** Sub-streak display: label => the StudentStreak type it reads. */
    private const SUBSTREAKS = [
        'Reading' => 'reading',
        'Vocabulary' => 'vocabulary',
        'Writing' => 'writing',
        'Map' => 'mastery',
    ];

    private const MILESTONES = [3, 7, 14, 30];

    /** CS-15: Smooth's two get-to-know-you questions, asked from day 2 instead of at sign-up. */
    private const SMOOTH_QUESTIONS = [
        'likes' => ['prompt' => 'Which do you like more?', 'choices' => VoyageOnboarding::LIKES],
        'feel' => ['prompt' => 'How does maths feel?', 'choices' => VoyageOnboarding::MATHS_FEELS],
    ];

    public function mount(): void
    {
        if (config('app.debug') && ($raw = request()->query('as_of'))) {
            try {
                $this->asOf = Carbon::parse($raw)->toDateString();
            } catch (\Throwable) {
                $this->asOf = null;
            }
        }

        // TP-01: a child fresh from onboarding meets the map first; the orders start rolled up
        // until they've had the orders tip, so Smooth offers it the first time they open them.
        $user = auth()->user();
        $today = $this->today()->toDateString();
        if ($user?->isStudent() && $user->world_revealed_at !== null && ! $user->hasSeenGuide('orders')
            && $user->world_revealed_at->isToday()) {
            $this->collapsed = true;
        } elseif ($this->openedOn !== $today) {
            // Journey audit: the first visit of each day opens on today's orders.
            $this->collapsed = false;
        }
        $this->openedOn = $today;
    }

    public function toggle(): void
    {
        $this->collapsed = ! $this->collapsed;
    }

    public function showTab(string $tab): void
    {
        $tab = $tab === 'logs' ? 'journal' : $tab; // the old Logs tab now lives inside the Ship's Log
        $this->tab = in_array($tab, self::TABS, true) ? $tab : 'orders';
    }

    /**
     * Journey audit: the next unfinished order of today's, after the one she just did, so a
     * finished task can chain on ("Next: Writer's Log →"). Null when nothing is left.
     *
     * @return array{label:string, url:string}|null
     */
    public static function nextOrderFor(User $student, string $justDone): ?array
    {
        return app(TodaysOrders::class)->nextAfter($student, $justDone);
    }

    /**
     * Week-sim audit W9: one pop-up per visit. Smooth's briefing has just listed today's orders,
     * so when she says "Aye aye" the sheet rolls up and glows, instead of being the next thing
     * covering the map.
     */
    #[On('orders-attention')]
    public function rollUpAfterBriefing(): void
    {
        $this->collapsed = true;
    }

    /** CO-16: the "Orders" chip in the Voyage nav opens the sheet on the orders tab. */
    #[On('open-orders')]
    public function openOrders(): void
    {
        $this->collapsed = false;
        $this->tab = 'orders';
    }

    public function toggleWeek(): void
    {
        $this->showWeek = ! $this->showWeek;
    }

    /** CS-15: the child answers one of Smooth's get-to-know-you questions; it goes to their learning profile. */
    public function answerSmooth(string $question, string $choice): void
    {
        $student = auth()->user();
        $choices = self::SMOOTH_QUESTIONS[$question]['choices'] ?? null;
        if ($choices === null || ! array_key_exists($choice, $choices) || ($this->smoothQuestion($student)['key'] ?? null) !== $question) {
            return;
        }

        app(LearningProfile::class)->remember($student, $choices[$choice]['tag']);
        $student->markGuideSeen('ask-'.$question);
    }

    /** CS-15: the child skips one of Smooth's questions; it is never asked again. */
    public function skipSmooth(string $question): void
    {
        if (array_key_exists($question, self::SMOOTH_QUESTIONS)) {
            auth()->user()->markGuideSeen('ask-'.$question);
        }
    }

    /**
     * CS-15: the next of Smooth's questions for a child who signed up themselves, from the day after
     * they joined, each asked once. Null when there is nothing to ask.
     *
     * @return array{key: string, prompt: string, choices: array<string, array{label: string, tag: string, reaction: string}>}|null
     */
    private function smoothQuestion(User $student): ?array
    {
        if (! $student->isStudent() || $student->guardian_email === null
            || $student->created_at === null || $student->created_at->gt($this->today()->copy()->setTimeFrom(now())->subDay())) {
            return null;
        }

        foreach (self::SMOOTH_QUESTIONS as $key => $question) {
            if (! $student->hasSeenGuide('ask-'.$key)) {
                return ['key' => $key] + $question;
            }
        }

        return null;
    }

    private function today(): Carbon
    {
        return $this->asOf ? Carbon::parse($this->asOf) : Carbon::today();
    }

    /**
     * Child-day audit: the evening wrap-up — what the child actually did today (reading, writing and,
     * Orders re-audit 2, her map work), the XP it earned, and when the next class is — worded exactly
     * as the sheet's class line ("Next class: Wednesday 6:30 pm"). Null when nothing is done yet today.
     *
     * @return array{read: ?string, wrote: ?string, sailed: list<string>, xp: int, nextClass: ?string}|null
     */
    private function todayLog(User $student, Carbon $today): ?array
    {
        $read = DailyReadingAssignment::with('passage')
            ->where('student_id', $student->id)
            ->whereDate('date', $today->toDateString())
            ->whereNotNull('completed_at')
            ->first()?->passage?->title;

        $wrote = WritingSubmission::with('prompt')
            ->where('student_id', $student->id)
            ->whereDate('created_at', $today->toDateString())
            ->latest('id')
            ->first()?->prompt?->title;

        $sailed = app(TodaysOrders::class)->mapWorkOn($student->id, $today);

        $xp = (int) XpEvent::where('student_id', $student->id)
            ->where('awarded_on', $today->toDateString())
            ->sum('points');

        if ($read === null && $wrote === null && $sailed === [] && $xp === 0) {
            return null;
        }

        $nextClass = null;
        $timetable = app(ClassTimetable::class);
        $group = $timetable->groupFor($student);
        if ($group !== null) {
            $now = $this->asOf ? Carbon::parse($this->asOf)->setTimeFrom(now()) : now();
            $nextClass = $timetable->localDayAndTime($timetable->nextOccurrence($group, $now)['starts_at'], $now);
        }

        return ['read' => $read, 'wrote' => $wrote, 'sailed' => $sailed, 'xp' => $xp, 'nextClass' => $nextClass];
    }

    public function render(): View
    {
        $student = auth()->user();
        $studentId = (int) $student->id;
        $today = $this->today();
        $now = $this->asOf ? Carbon::parse($this->asOf)->setTimeFrom(now()) : null;

        // CO-17/18: one list for today — the three orders (the map order names today's one lesson)
        // and the class rows. The ring counts every row with a button.
        $orders = app(TodaysOrders::class)->for($student, $today, $now);
        $plan = $orders['plan'];
        $rows = collect($orders['rows']);
        $duties = $rows->where('kind', 'duty')->values();
        $classRows = $rows->where('kind', '!=', 'duty')->values();
        $ordersDone = $orders['done'];
        $ordersTotal = $orders['total'];
        $allDone = $ordersTotal > 0 && $ordersDone === $ordersTotal;

        // Journey audit: a short "Orders cleared!" moment, once a day, the first time all are done.
        $celebrate = $allDone && $this->celebratedOn !== $today->toDateString();
        if ($celebrate) {
            $this->celebratedOn = $today->toDateString();
        }

        // This week's mission — a kind count, never a pace number (CO-11); the week's lessons fold
        // away behind "See this week's islands" (CO-17).
        $weekStart = $today->copy()->startOfWeek()->toDateString();
        $targets = WeeklyTarget::with('module')->where('student_id', $studentId)
            ->where('week_start_date', $weekStart)->get()
            ->filter(fn (WeeklyTarget $t): bool => $t->module !== null);
        $weekLessons = $targets->map(fn (WeeklyTarget $t): array => [
            'id' => $t->module_id,
            'title' => $t->module->childTitle(),
            'subject' => SyllabusModule::childSubject((string) $t->module->subject),
            'state' => $t->state(),
            'url' => route('practice.enter', $t->module_id),
        ])->sortBy(fn (array $l): int => $l['state'] === 'completed' ? 1 : 0)->values();
        $weeklyGoal = $weekLessons->count();
        $weeklyDone = $weekLessons->where('state', 'completed')->count();

        $streaks = StudentStreak::where('student_id', $studentId)->pluck('count', 'type');
        $voyageStreak = (int) ($streaks['voyage'] ?? 0);

        $subStreaks = collect(self::SUBSTREAKS)->map(fn ($type, $label) => [
            'label' => $label,
            'count' => (int) ($streaks[$type] ?? 0),
        ])->values();

        $milestones = collect(self::MILESTONES)->map(fn ($m) => [
            'days' => $m,
            'reached' => $voyageStreak >= $m,
        ]);

        // Journey audit: a day she did anything (any XP — reading, writing, a level) is never a
        // "rest day", weekend or not. CO-27: today is still "in progress", never "not cleared".
        $plans = DailyPlan::where('student_id', $studentId)->orderByDesc('date')->take(7)->get();
        $activeDays = XpEvent::where('student_id', $studentId)
            ->whereIn('awarded_on', $plans->map(fn ($p) => Carbon::parse($p->date)->toDateString()))
            ->where('points', '>', 0)
            ->pluck('awarded_on')
            ->map(fn ($d) => Carbon::parse($d)->toDateString())
            ->unique();
        $logs = $plans->map(fn ($p) => [
            'date' => Carbon::parse($p->date)->format('D j M'),
            'today' => Carbon::parse($p->date)->isSameDay($today),
            'rest' => $p->duties === [] && ! $activeDays->contains(Carbon::parse($p->date)->toDateString()),
            'done' => $p->isMinimumMet(),
            // Level climb audit: a day she did some work but didn't clear the orders is "a bit done",
            // never "at sea" (which a child reads as "I sailed that day").
            'some' => $activeDays->contains(Carbon::parse($p->date)->toDateString())
                || collect($p->duties ?? [])->contains(true),
        ]);

        // CO-23: class as one parchment line when there is no class today; one way to homework.
        $timetable = app(ClassTimetable::class);
        $group = $timetable->groupFor($student);
        $classLine = $group !== null && $classRows->where('kind', 'class')->isEmpty()
            ? 'Next class: '.$timetable->localDayAndTime($timetable->nextOccurrence($group, $now)['starts_at'], $now)
            : null;
        $homeworkToDo = HomeworkSubmission::where('student_id', $studentId)->whereNull('submitted_at')->count();
        $homeworkExtra = max(0, $homeworkToDo - $classRows->where('kind', 'homework')->count());

        // ED-04: the child's own grades, framed kindly — never anyone else's, never a ranking.
        $grades = app(ExamDrills::class)->gradesFor($student)->take(5)
            ->map(fn (array $g) => $g + ['kind_word' => ExamDrills::kindWord($g['percent'])]);

        return view('livewire.captains-orders', [
            'smoothAsk' => $this->smoothQuestion($student),
            'todayLog' => $this->todayLog($student, $today),
            'classRows' => $classRows,
            'classLine' => $classLine,
            'homeworkExtra' => $homeworkExtra,
            'hasCrew' => app(CrewBuilder::class)->crewOf($student) !== null,
            'grades' => $grades,
            'duties' => $duties,
            'weekLessons' => $weekLessons,
            'todayLessonId' => $orders['nextLesson']['id'] ?? null,
            'isRestDay' => $plan->duties === [],
            'isEvening' => ($this->asOf ? Carbon::parse($this->asOf)->hour : Carbon::now()->hour) >= 17,
            'allDone' => $allDone,
            'ordersDone' => $ordersDone,
            'ordersTotal' => $ordersTotal,
            'celebrate' => $celebrate,
            'weeklyGoal' => $weeklyGoal,
            'weeklyDone' => $weeklyDone,
            'voyageStreak' => $voyageStreak,
            'subStreaks' => $subStreaks,
            'anySubStreak' => $subStreaks->contains(fn (array $s): bool => $s['count'] > 0),
            'milestones' => $milestones,
            'logs' => $logs,
        ]);
    }
}

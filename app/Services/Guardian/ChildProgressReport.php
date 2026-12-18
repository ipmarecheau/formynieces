<?php

declare(strict_types=1);

namespace App\Services\Guardian;

use App\Models\DiagnosticSession;
use App\Models\PracticeAttempt;
use App\Models\StudentGuidedTime;
use App\Models\StudentProgress;
use App\Models\StudentStreak;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingSubmission;
use App\Services\ExamAgentService;
use App\Services\Pacing\ExamDateResolver;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

/**
 * PH-03 — the one place every number a parent sees comes from.
 *
 * Home, Progress, the weekly AI note and the exam projection all read this report, so a parent never
 * sees "4 of 92" on one screen and "6 of 53" on the next. It owns the status mapping (in parent
 * words), the child's stage (not signed in → getting started → active → exam passed, or paused), the
 * pace verdict, this week's effort, the next topic, and the exam date.
 */
class ChildProgressReport
{
    /** Live question subjects. Writing runs on its own marked-essay track. */
    public const SUBJECTS = ['Math' => 'Maths', 'ELA' => 'English'];

    /** student_progress.status → the bucket a parent sees. */
    public const BUCKETS = [
        'mastered' => 'mastered',
        'diagnostic_passed' => 'mastered',
        'mastered_review' => 'mastered',
        'inferred_mastered' => 'checking',
        'needs_work' => 'working',
        'not_started' => 'not_started',
    ];

    /** The bucket labels, in the order a parent can act on them. */
    public const BUCKET_LABELS = [
        'working' => 'Working on',
        'checking' => 'Probably known — being checked',
        'mastered' => 'Mastered',
        'not_started' => 'Not started yet',
    ];

    /** Answers before the weekly AI note has enough to say something true. */
    public const EVIDENCE_MIN_ANSWERS = 10;

    public function __construct(private readonly ExamAgentService $examAgent) {}

    /**
     * @return array{
     *   child: User, first_name: string, stage: string, headline: string, detail: string,
     *   action: ?array{label: string, kind: string},
     *   mastery: array{mastered: int, total: int, checking: int, working: int, subjects: array<string, array<string, mixed>>},
     *   week: array{days_active: int, strip: array<int, array{letter: string, label: string, active: bool, today: bool, future: bool}>, minutes: int, questions: int, correct_pct: ?int, topics: array<int, array{topic: string, subject: string, done: bool}>, topics_done: int, topics_total: int},
     *   next_topic: ?string, exam: array{date: ?Carbon, label: ?string, days: ?int, passed: bool},
     *   pace: array{topics_behind: int, weeks_behind: int, plan: array<int, array{subject: string, per_week: int}>},
     *   writing: ?array{count: int, average: float, latest_at: Carbon, did_well: array<int, string>, try_next: ?string},
     *   paused_since: ?Carbon, has_evidence: bool, updated_at: ?Carbon, analysis: array<string, mixed>
     * }
     */
    public function for(User $child): array
    {
        $analysis = $this->examAgent->analyse($child);
        $journey = $child->studentJourney;
        $mastery = $this->mastery($child);
        $week = $this->week($child);
        $exam = $this->exam($child, $journey);
        $pace = $this->pace($analysis, (int) ($journey?->weeks_behind ?? 0));
        $answers = PracticeAttempt::where('student_id', $child->id)->count();

        $report = [
            'child' => $child,
            'first_name' => $this->firstName($child),
            'mastery' => $mastery,
            'week' => $week,
            'next_topic' => $this->nextTopic($child, $analysis, $week, $mastery),
            'exam' => $exam,
            'pace' => $pace,
            'writing' => $this->writing($child),
            'paused_since' => $child->isPaused() ? Carbon::parse($child->paused_at) : null,
            'has_evidence' => ($analysis['has_journey'] ?? false) && $answers >= self::EVIDENCE_MIN_ANSWERS,
            'updated_at' => $journey?->pace_recalculated_at,
            'analysis' => $analysis,
        ];

        $report['stage'] = $this->stage($child, $report);
        // The weekly note only speaks about an active plan — never a paused, unstarted or past-exam one.
        $report['has_evidence'] = $report['has_evidence'] && in_array($report['stage'], ['on_track', 'slightly_behind', 'behind'], true);

        return $report + $this->verdict($report);
    }

    /** The first word of the child's name, for warm, short sentences. */
    public function firstName(User $child): string
    {
        return explode(' ', trim((string) $child->name))[0] ?: 'Your child';
    }

    /**
     * Per-subject mastery over the whole syllabus, with the topics in each bucket.
     *
     * @return array{mastered: int, total: int, checking: int, working: int, subjects: array<string, array<string, mixed>>}
     */
    public function mastery(User $child): array
    {
        $statuses = StudentProgress::where('student_id', $child->id)->pluck('status', 'module_id');
        $modules = SyllabusModule::whereIn('subject', array_keys(self::SUBJECTS))
            ->orderBy('pacing_week')->orderBy('sequence_order')->get(['id', 'subject', 'topic']);

        $subjects = [];
        foreach (self::SUBJECTS as $subject => $label) {
            $buckets = array_fill_keys(array_keys(self::BUCKET_LABELS), []);
            foreach ($modules->where('subject', $subject) as $module) {
                $bucket = self::BUCKETS[$statuses->get($module->id) ?? 'not_started'] ?? 'not_started';
                $buckets[$bucket][] = ['id' => (int) $module->id, 'topic' => self::topicName((string) $module->topic)];
            }
            $total = array_sum(array_map('count', $buckets));
            $subjects[$subject] = [
                'label' => $label,
                'mastered' => count($buckets['mastered']),
                'total' => $total,
                'percent' => $total > 0 ? (int) round(count($buckets['mastered']) / $total * 100) : 0,
                'buckets' => $buckets,
            ];
        }

        return [
            'mastered' => array_sum(array_column($subjects, 'mastered')),
            'total' => array_sum(array_column($subjects, 'total')),
            'checking' => array_sum(array_map(fn (array $s): int => count($s['buckets']['checking']), $subjects)),
            'working' => array_sum(array_map(fn (array $s): int => count($s['buckets']['working']), $subjects)),
            'subjects' => $subjects,
        ];
    }

    /**
     * Proof of effort this week (Monday onward): days active, minutes, questions, share right, and
     * the week's topics with an honest done state.
     *
     * @return array{days_active: int, strip: array<int, array{letter: string, label: string, active: bool, today: bool, future: bool}>, minutes: int, questions: int, correct_pct: ?int, topics: array<int, array{topic: string, subject: string, done: bool}>, topics_done: int, topics_total: int}
     */
    public function week(User $child): array
    {
        $start = Carbon::today()->startOfWeek();

        $attempts = PracticeAttempt::where('student_id', $child->id)->where('created_at', '>=', $start)->get(['is_correct', 'created_at']);
        $time = StudentGuidedTime::where('student_id', $child->id)->where('day', '>=', $start->toDateString())->where('active_seconds', '>', 0)->get(['day', 'active_seconds']);

        $days = $attempts->map(fn ($a): string => Carbon::parse($a->created_at)->toDateString())
            ->merge($time->map(fn ($t): string => Carbon::parse($t->day)->toDateString()))
            ->unique();

        $mastered = StudentProgress::where('student_id', $child->id)->whereIn('status', ['mastered', 'diagnostic_passed', 'mastered_review'])->pluck('module_id')->all();

        $topics = WeeklyTarget::with('module')
            ->where('student_id', $child->id)
            ->where('week_start_date', $start->toDateString())
            ->get()
            ->map(fn (WeeklyTarget $t): array => [
                'topic' => self::topicName((string) ($t->module?->topic ?? 'Topic')),
                'subject' => self::SUBJECTS[$t->module?->subject] ?? (string) $t->module?->subject,
                'done' => (bool) $t->is_completed || in_array($t->module_id, $mastered, true),
            ])
            ->values()
            ->all();

        $questions = $attempts->count();

        // Audit r2 redesign: Monday–Sunday, one entry per day, for the Home week strip.
        $strip = [];
        for ($i = 0; $i < 7; $i++) {
            $day = $start->copy()->addDays($i);
            $strip[] = [
                'letter' => $day->format('D')[0],
                'label' => $day->format('l'),
                'active' => $days->contains($day->toDateString()),
                'today' => $day->isToday(),
                'future' => $day->isFuture() && ! $day->isToday(),
            ];
        }

        return [
            'days_active' => $days->count(),
            'strip' => $strip,
            'minutes' => (int) round($time->sum('active_seconds') / 60),
            'questions' => $questions,
            'correct_pct' => $questions > 0 ? (int) round($attempts->where('is_correct', true)->count() / $questions * 100) : null,
            'topics' => $topics,
            'topics_done' => count(array_filter($topics, fn (array $t): bool => $t['done'])),
            'topics_total' => count($topics),
        ];
    }

    /** A topic in parent words: the syllabus name without its internal subject prefix ("ELA Writing: …" → "Writing: …"). */
    public static function topicName(string $topic): string
    {
        return (string) preg_replace('/^(ELA|Math)\s+/', '', $topic);
    }

    /**
     * The next topic to work on: this week's first unfinished topic, else the first topic being
     * worked on (so it is always one Progress lists first — audit r2 N8), else the plan's next.
     *
     * @param  array<string, mixed>  $week
     * @param  array<string, mixed>  $mastery
     */
    private function nextTopic(User $child, array $analysis, array $week, array $mastery): ?string
    {
        foreach ($week['topics'] as $topic) {
            if (! $topic['done']) {
                return $topic['topic'];
            }
        }

        foreach ($mastery['subjects'] as $subject) {
            if (($first = $subject['buckets']['working'][0] ?? null) !== null) {
                return $first['topic'];
            }
        }

        foreach ($analysis['subject_analysis'] ?? [] as $subject) {
            $first = collect($subject['behind_modules'] ?? [])->first();
            if ($first !== null) {
                return self::topicName((string) $first->topic);
            }
        }

        $done = StudentProgress::where('student_id', $child->id)->whereIn('status', array_keys(array_filter(self::BUCKETS, fn ($b) => $b === 'mastered')))->pluck('module_id');
        $topic = SyllabusModule::whereIn('subject', array_keys(self::SUBJECTS))->whereNotIn('id', $done)
            ->orderBy('pacing_week')->orderBy('sequence_order')->value('topic');

        return $topic !== null ? self::topicName((string) $topic) : null;
    }

    /**
     * The exam date and its lifecycle: from the journey once the roadmap exists, else the SEA year
     * the family chose. Never a hard-coded calendar.
     *
     * @return array{date: ?Carbon, label: ?string, days: ?int, passed: bool}
     */
    private function exam(User $child, $journey): array
    {
        $date = $journey?->exam_date
            ? Carbon::parse($journey->exam_date)
            : ($child->target_sea_year ? Carbon::parse(app(ExamDateResolver::class)->resolve((int) $child->target_sea_year)->toDateString()) : null);

        if ($date === null) {
            return ['date' => null, 'label' => null, 'days' => null, 'passed' => false];
        }

        $days = (int) Carbon::today()->diffInDays($date->copy()->startOfDay(), false);

        return ['date' => $date, 'label' => $date->format('j M Y'), 'days' => max(0, $days), 'passed' => $days < 0];
    }

    /**
     * How far behind the plan, and the weekly catch-up steps (Maths first, by paper weight).
     *
     * @return array{topics_behind: int, weeks_behind: int, plan: array<int, array{subject: string, per_week: int}>}
     */
    private function pace(array $analysis, int $weeksBehind): array
    {
        $plan = collect($analysis['subject_analysis'] ?? [])
            ->filter(fn (array $s): bool => (int) ($s['behind_count'] ?? 0) > 0)
            ->sortByDesc(fn (array $s): int => $s['subject'] === 'Math' ? 2 : 1)
            ->map(fn (array $s): array => [
                'subject' => self::SUBJECTS[$s['subject']] ?? $s['subject'],
                'per_week' => max(1, (int) round((int) $s['behind_count'] / max((int) ($s['weeks_lost'] ?? 0), 1))),
            ])
            ->values()
            ->all();

        return [
            'topics_behind' => (int) ($analysis['total_behind'] ?? 0),
            'weeks_behind' => $weeksBehind,
            'plan' => $plan,
        ];
    }

    /**
     * Marked essays: how many, the average of the four marks, and the latest marker's notes.
     *
     * @return array{count: int, average: float, latest_at: Carbon, did_well: array<int, string>, try_next: ?string}|null
     */
    private function writing(User $child): ?array
    {
        /** @var Collection<int, WritingSubmission> $scored */
        $scored = WritingSubmission::where('student_id', $child->id)->whereNotNull('scored_at')->latest('scored_at')->get();

        if ($scored->isEmpty()) {
            return null;
        }

        $mark = fn (WritingSubmission $w): float => ($w->content_score + $w->language_score + $w->grammar_score + $w->organisation_score) / 4;
        $latest = $scored->first();

        return [
            'count' => $scored->count(),
            'average' => round($scored->take(4)->avg($mark), 1),
            'latest_at' => Carbon::parse($latest->scored_at),
            'did_well' => array_values(array_filter((array) $latest->did_well)),
            'try_next' => $latest->try_next,
        ];
    }

    /** Where the child is in their journey. Each stage gets its own deliberate Home. */
    private function stage(User $child, array $report): string
    {
        if ($report['paused_since'] !== null) {
            return 'paused';
        }

        if (! ($report['analysis']['has_journey'] ?? false)) {
            return $this->hasSignedIn($child) ? 'getting_started' : 'not_signed_in';
        }

        if ($report['exam']['passed']) {
            return 'exam_passed';
        }

        $behind = $report['pace']['topics_behind'];

        return match (true) {
            $behind === 0 => 'on_track',
            $behind <= 3 => 'slightly_behind',
            default => 'behind',
        };
    }

    /**
     * Funnel audit: any trace of the child in the app counts as signed in — a login streak only
     * starts on a form login, so a Kids-app code or a remembered session left "Help Kemar sign in".
     */
    private function hasSignedIn(User $child): bool
    {
        return $child->onboarding_completed_at !== null
            || $child->welcomed_at !== null
            || $child->world_revealed_at !== null
            || StudentStreak::where('student_id', $child->id)->where('type', 'login')->where('count', '>', 0)->exists()
            || DiagnosticSession::where('student_id', $child->id)->exists()
            || PracticeAttempt::where('student_id', $child->id)->exists();
    }

    /**
     * The one-sentence answer, its supporting line, and the single primary action.
     *
     * @return array{headline: string, detail: string, action: ?array{label: string, kind: string}}
     */
    private function verdict(array $r): array
    {
        $name = $r['first_name'];
        $week = $r['week'];
        $effort = $week['questions'] > 0 || $week['days_active'] > 0
            ? $this->effortLine($week)
            : "{$name} hasn't practised yet this week.";

        return match ($r['stage']) {
            'not_signed_in' => [
                'headline' => "Help {$name} sign in",
                'detail' => "{$name}'s account is ready. Give them the login below so they can take the 20-minute placement check.",
                'action' => ['label' => "Show {$name}'s login", 'kind' => 'login'],
            ],
            'getting_started' => [
                'headline' => "{$name} is getting started",
                'detail' => "Next: the 20-minute placement check. It finds what {$name} already knows, then builds the weekly plan. Nothing is marked behind until then.",
                'action' => ['label' => "Show {$name}'s login", 'kind' => 'login'],
            ],
            'paused' => [
                'headline' => "{$name}'s learning is paused",
                'detail' => 'Since '.$r['paused_since']->format('j M').'. Streaks are frozen and no new topics are set until you resume.',
                'action' => ['label' => 'Resume learning', 'kind' => 'resume'],
            ],
            'exam_passed' => [
                'headline' => "{$name}'s SEA date has passed",
                'detail' => 'The date on file was '.$r['exam']['label'].'. Set the next SEA year so the plan points at the right exam.',
                'action' => ['label' => 'Set the SEA year', 'kind' => 'family'],
            ],
            'on_track' => [
                'headline' => "{$name} is on track",
                'detail' => $effort,
                'action' => ['label' => 'See progress', 'kind' => 'progress'],
            ],
            'slightly_behind' => [
                'headline' => "{$name} is a little behind",
                'detail' => $r['pace']['topics_behind'].' '.($r['pace']['topics_behind'] === 1 ? 'topic' : 'topics').' to catch up — well within reach. '.$effort,
                'action' => ['label' => 'See what to work on', 'kind' => 'progress'],
            ],
            default => [
                'headline' => "{$name} is behind the plan",
                'detail' => $this->catchUpLine($r).' '.$effort,
                'action' => ['label' => 'See the catch-up plan', 'kind' => 'progress'],
            ],
        };
    }

    /** "4 days active · 1 h 10 min · 38 questions · 82% right". */
    public function effortLine(array $week): string
    {
        $parts = [$week['days_active'].' '.($week['days_active'] === 1 ? 'day' : 'days').' active this week'];

        if ($week['minutes'] > 0) {
            $parts[] = $week['minutes'] >= 60 ? intdiv($week['minutes'], 60).' h '.($week['minutes'] % 60).' min' : $week['minutes'].' min';
        }

        if ($week['questions'] > 0) {
            $parts[] = $week['questions'].' '.($week['questions'] === 1 ? 'question' : 'questions');
            $parts[] = $week['correct_pct'].'% right';
        }

        return implode(' · ', $parts).'.';
    }

    /** Behind, framed as feasible weekly steps — never a bare deficit. */
    private function catchUpLine(array $r): string
    {
        $plan = $r['pace']['plan'];

        if ($plan === []) {
            return 'Their weekly topics put the catch-up work first.';
        }

        $steps = implode(' and ', array_map(fn (array $p): string => "{$p['per_week']} {$p['subject']}", $plan));

        return "About {$steps} topics a week closes the gap — start with {$plan[0]['subject']}.";
    }
}

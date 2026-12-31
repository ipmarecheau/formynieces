<?php

namespace App\Http\Controllers;

use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\SeaObjective;
use App\Models\SyllabusModule;
use App\Services\PastPapers\ObjectiveSchedule;
use App\Services\PastPapers\SeaAttemptService;
use App\Services\PastPapers\SeaBooklet;
use App\Services\PastPapers\SeaGuidedSolution;
use App\Services\PastPapers\SeaQuestionPool;
use App\Services\PastPapers\SeaReadiness;
use App\Services\Practice\DailyMission;
use DomainException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\View\View;

/**
 * PB-05..19 — the child's side of the SEA past paper bank: the papers hub, the exam simulator,
 * drills, exam checks and guided solutions. Every attempt belongs to the signed-in child.
 */
class SeaPastPaperController extends Controller
{
    public function __construct(
        private SeaAttemptService $attempts,
        private SeaQuestionPool $pool,
    ) {}

    /** PB-05: every paper newest first with her best score, plus drill pickers. */
    public function index(Request $request): View
    {
        $studentId = $request->user()->id;
        $papers = PastPaper::seaReplica()->orderByDesc('year')->get();
        $sittings = PastPaperAttempt::query()
            ->where('student_id', $studentId)
            ->where('mode', PastPaperAttempt::MODE_EXAM)
            ->get()
            ->groupBy('past_paper_id');

        $moduleIds = $this->pool->questions()->whereNotNull('syllabus_module_id')->distinct()->pluck('syllabus_module_id')
            ->merge(DB::table('sea_objective_module')->pluck('syllabus_module_id'))->unique();

        // RQ-02/03/16/17: readiness for every topic and objective, her review schedule and this week's tide.
        $readiness = app(SeaReadiness::class);
        $schedule = app(ObjectiveSchedule::class);
        $schedule->sync($studentId);
        $questionObjectives = $readiness->questionObjectives();
        $objectiveModules = $readiness->objectiveModules();
        $byModule = [];
        $byObjective = [];
        foreach ($this->pool->questions()->pluck('syllabus_module_id', 'id') as $questionId => $filedUnder) {
            $modules = $filedUnder ? [(int) $filedUnder => true] : [];
            foreach ($questionObjectives[$questionId] ?? [] as $objectiveId) {
                $byObjective[$objectiveId][] = (int) $questionId;
                foreach ($objectiveModules[$objectiveId] ?? [] as $moduleId) {
                    $modules[$moduleId] = true;
                }
            }
            foreach (array_keys($modules) as $moduleId) {
                $byModule[$moduleId][] = (int) $questionId;
            }
        }
        $tide = $this->attempts->tideThisWeek($studentId);

        return view('sea-papers.hub', [
            'papers' => $papers->map(function (PastPaper $paper) use ($sittings): array {
                $mine = $sittings->get($paper->id, collect());
                $done = $mine->whereNotNull('submitted_at');
                $best = $done->sortByDesc(fn (PastPaperAttempt $a) => $a->percent() ?? -1)->first();

                return [
                    'paper' => $paper,
                    'best' => $best,
                    'last_sat' => $done->max('submitted_at'),
                    'sittings' => $done->count(),
                    'open' => $mine->firstWhere('submitted_at', null),
                ];
            }),
            'modules' => SyllabusModule::query()->whereIn('id', $moduleIds)->where('subject', 'Math')->orderBy('sequence_order')->get(),
            'objectives' => SeaObjective::query()->has('questions')->orderBy('id')->get()->groupBy('strand'),
            'moduleStatus' => collect($byModule)->map(fn (array $ids): array => $readiness->statusOf($studentId, $ids))->all(),
            'objectiveStatus' => collect($byObjective)->map(fn (array $ids): array => $readiness->statusOf($studentId, $ids))->all(),
            'review' => $schedule->summary($studentId) + [
                'ready' => count($readiness->readyQuestionIds($studentId)),
                'unlock' => $readiness->nextUnlock($studentId),
            ],
            'tide' => $tide,
            'versionCount' => $this->pool->drillCount() + 1,
            'recent' => PastPaperAttempt::query()->where('student_id', $studentId)->submitted()
                ->with('paper', 'module', 'objective')->latest('submitted_at')->take(5)->get(),
        ]);
    }

    /** PB-06/07: start (or resume) a timed sitting. */
    public function start(Request $request, PastPaper $paper): RedirectResponse
    {
        abort_unless($paper->provenance === PastPaper::SEA_REPLICA, 404);
        $strategy = $request->input('strategy') === PastPaperAttempt::STRATEGY_FRESH
            ? PastPaperAttempt::STRATEGY_FRESH
            : PastPaperAttempt::STRATEGY_ORIGINAL;

        $attempt = $this->attempts->startExam($request->user(), $paper, $strategy);

        return redirect()->route('student.past-papers.attempt', $attempt);
    }

    /** PB-13/14: a drill for one module or one MOE objective. */
    public function drill(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'module_id' => ['nullable', 'integer', 'exists:syllabus_modules,id'],
            'objective_id' => ['nullable', 'integer', 'exists:sea_objectives,id'],
        ]);
        abort_if(empty($data['module_id']) && empty($data['objective_id']), 422);

        try {
            $attempt = $this->attempts->startDrill(
                $request->user(),
                empty($data['objective_id']) ? SyllabusModule::find($data['module_id']) : null,
                empty($data['objective_id']) ? null : SeaObjective::find($data['objective_id']),
            );
        } catch (DomainException $e) {
            return back()->with('status', $e->getMessage());
        }

        return redirect()->route('student.past-papers.attempt', $attempt);
    }

    /** PB-20/23: a level's exam check. */
    public function check(Request $request, SyllabusModule $module): RedirectResponse
    {
        try {
            $attempt = $this->attempts->startCheck($request->user(), $module);
        } catch (DomainException $e) {
            return redirect()->route('practice.enter', $module)->with('status', $e->getMessage());
        }

        return redirect()->route('student.past-papers.attempt', $attempt);
    }

    /** RQ-14: today's mission real questions, in the booklet. */
    public function mission(Request $request, DailyMission $mission): RedirectResponse
    {
        $attempt = $mission->seaAttempt($request->user());

        return $attempt
            ? redirect()->route('student.past-papers.attempt', $attempt)
            : redirect()->route('student.mission');
    }

    /** RQ-16: start (or carry on) this week's timed mixed tide. */
    public function tide(Request $request): RedirectResponse
    {
        try {
            $attempt = $this->attempts->startTide($request->user());
        } catch (DomainException $e) {
            return redirect()->route('student.past-papers')->with('status', $e->getMessage());
        }

        return redirect()->route('student.past-papers.attempt', $attempt);
    }

    /** PB-06/08/10: the booklet — answers hidden until handed in; marked review afterwards. */
    public function show(Request $request, PastPaperAttempt $attempt, SeaBooklet $booklet): View
    {
        $this->authorizeAttempt($request, $attempt);

        if (! $attempt->isSubmitted() && $attempt->isOutOfTime()) {
            $attempt = $this->attempts->submit($attempt);
        }
        $attempt->load('paper', 'module', 'objective');

        return view('sea-papers.booklet', [
            'attempt' => $attempt,
            'pages' => $booklet->pages($attempt),
            'review' => $attempt->isSubmitted(),
            'title' => $this->titleFor($attempt),
            'code' => $attempt->paper?->exam_code ?? 'SmoothSeas · Real SEA questions',
            'drillCount' => $this->pool->drillCount(),
        ]);
    }

    /** PB-09: autosave one answer with the seconds spent on it. */
    public function save(Request $request, PastPaperAttempt $attempt): JsonResponse
    {
        $this->authorizeAttempt($request, $attempt);
        $data = $request->validate([
            'position' => ['required', 'integer', 'min:1'],
            'response' => ['nullable'],
            'seconds' => ['required', 'integer', 'min:0'],
        ]);

        $saved = $this->attempts->saveAnswer($attempt, (int) $data['position'], $data['response'] ?? null, (int) $data['seconds']);

        return response()->json([
            'saved' => $saved,
            'submitted' => $attempt->fresh()->isSubmitted(),
            'remaining' => $attempt->fresh()->secondsRemaining(),
        ]);
    }

    /** PB-16: mark one drill question at once. */
    public function checkItem(Request $request, PastPaperAttempt $attempt, int $position): JsonResponse
    {
        $this->authorizeAttempt($request, $attempt);

        try {
            return response()->json($this->attempts->checkItem($attempt, $position));
        } catch (DomainException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }

    /** PB-10: hand the paper in. */
    public function submit(Request $request, PastPaperAttempt $attempt): RedirectResponse
    {
        $this->authorizeAttempt($request, $attempt);
        $this->attempts->submit($attempt);

        return redirect()->route('student.past-papers.attempt', $attempt);
    }

    /** PB-17/18: the guided steps for a marked question. */
    public function guide(Request $request, PastPaperAttempt $attempt, int $position, SeaGuidedSolution $guide): JsonResponse
    {
        $this->authorizeAttempt($request, $attempt);
        $item = $attempt->items()->where('position', $position)->with('version.question')->firstOrFail();
        abort_unless($attempt->isSubmitted() || $item->checked_at !== null, 403);

        return response()->json($guide->stepsFor($item->version, $attempt->student_id));
    }

    /** PB-19: Smooth's reply to her answer on one step. */
    public function guideReply(Request $request, PastPaperAttempt $attempt, int $position, SeaGuidedSolution $guide): JsonResponse
    {
        $this->authorizeAttempt($request, $attempt);
        $data = $request->validate([
            'step' => ['required', 'integer', 'min:0'],
            'message' => ['required', 'string', 'max:300'],
        ]);
        $item = $attempt->items()->where('position', $position)->with('version.question')->firstOrFail();
        abort_unless($attempt->isSubmitted() || $item->checked_at !== null, 403);

        return response()->json($guide->reply($item->version, (int) $data['step'], $data['message'], $attempt->student_id));
    }

    private function authorizeAttempt(Request $request, PastPaperAttempt $attempt): void
    {
        abort_unless($attempt->student_id === $request->user()->id, 404);
    }

    private function titleFor(PastPaperAttempt $attempt): string
    {
        return match ($attempt->mode) {
            PastPaperAttempt::MODE_EXAM => $attempt->paper->title.($attempt->version_strategy === PastPaperAttempt::STRATEGY_FRESH ? ' — fresh version' : ''),
            PastPaperAttempt::MODE_CHECK => 'Exam check — '.$attempt->module?->topic,
            PastPaperAttempt::MODE_MISSION => "Today's real SEA questions",
            PastPaperAttempt::MODE_TIDE => 'Weekly mixed tide — '.$attempt->started_at->format('j M'),
            default => 'Drill — '.($attempt->objective ? 'MOE #'.$attempt->objective->id.' '.$attempt->objective->text : $attempt->module?->topic),
        };
    }
}

<?php

namespace App\Livewire;

use App\Models\SyllabusModule;
use App\Models\User;
use App\Notifications\ReconciliationPendingNotification;
use App\Services\Diagnostic\DiagnosticReconciliation;
use App\Services\Diagnostic\ItemWalk;
use App\Services\Diagnostic\SessionLifecycle;
use App\Services\Diagnostic\SessionPlanner;
use App\Services\Pacing\RoadmapGenerator;
use App\Support\IslandTaxonomy;
use App\Support\VoyageChart;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Component;

#[Layout('components.layouts.diagnostic')]
class DiagnosticWalk extends Component
{
    #[Locked]
    public int $sessionId;

    public ?array $question = null;

    public string $prompt = '';

    public array $options = [];

    /**
     * Display order for the current item's options: display position => original index.
     * Options are shuffled so the correct answer is never fixed in its authored position;
     * choose() uses this to translate the tapped position back to the anchor's index.
     *
     * @var array<int, int>
     */
    public array $optionOrder = [];

    public bool $showInterstitial = false;

    /** OV-04 — the route whose break is showing (0 = none); breaks replace the old cheer screen. */
    public int $routeBreak = 0;

    /** OV-04/05 — routes inked on the sea chart so far (4 once the quiz is done). */
    public int $routesDrawn = 0;

    /** OV-04 — questions left after this break. */
    public int $questionsLeft = 0;

    public bool $isComplete = false;

    /**
     * A warm, non-quantitative summary shown on completion (assessment-first): the
     * strands she already showed strength in, and where her map begins. No scores.
     *
     * @var array{strengths:array<int,string>, startWith:?string}
     */
    public array $resultSummary = ['strengths' => [], 'startWith' => null];

    public bool $awaitingGuardian = false;

    public string $strand = '';

    public string $islandName = '';

    public string $islandIcon = '';

    public int $itemNumber = 0;

    public int $planTotal = 0;

    public function mount(): void
    {
        $this->sessionId = app(SessionLifecycle::class)->startOrResume(auth()->id());
        $this->planTotal = $this->resolvePlanTotal();
        $this->loadCurrent();
        $this->redirectIfAwaitingGuardian();
    }

    /**
     * A completed diagnostic whose result awaits the guardian's decision sends
     * her to the waiting page rather than the map link. Called after every
     * loadCurrent() — completion can happen on mount (already-walked session) or
     * on the final answer via choose(). [RR-11]
     */
    protected function redirectIfAwaitingGuardian(): void
    {
        if ($this->awaitingGuardian) {
            // A hard redirect (NOT wire:navigate): the waiting page is a
            // standalone non-Livewire document, and an SPA navigate to it
            // silently no-ops, leaving the student on the completion card. [RR-11]
            $this->redirect(route('student.awaiting-guardian'));
        }
    }

    protected function walk(): ItemWalk
    {
        return new ItemWalk(new SessionPlanner);
    }

    protected function lifecycle(): SessionLifecycle
    {
        return app(SessionLifecycle::class);
    }

    protected function resolvePlanTotal(): int
    {
        $session = DB::table('diagnostic_sessions')->find($this->sessionId);
        $plan = json_decode($session->item_plan ?? '[]', true);

        return is_array($plan) ? count($plan) : 0;
    }

    protected function loadCurrent(): void
    {
        $this->question = $this->walk()->currentQuestion($this->sessionId);

        // OV-04: the quiz is four legs; finishing a leg shows Smooth inking the next route.
        $answered = DB::table('diagnostic_responses')->where('diagnostic_session_id', $this->sessionId)->count();
        $this->routesDrawn = VoyageChart::routesDrawn($answered, $this->planTotal, $this->question === null);
        $this->routeBreak = $this->question !== null ? VoyageChart::breakAt($answered, $this->planTotal) : 0;
        $this->questionsLeft = max(0, $this->planTotal - $answered);
        $this->showInterstitial = $this->routeBreak > 0;

        if ($this->question === null) {
            // Plan walked — derive + persist the mastery map, mark completed.
            // complete() is idempotent; the status guard avoids redundant calls.
            $session = DB::table('diagnostic_sessions')->find($this->sessionId);
            if ($session !== null && $session->status !== 'completed') {
                $this->lifecycle()->complete($this->sessionId);

                // Generate her roadmap (journey + first weekly target) from the
                // completed diagnostic. Kept OUTSIDE complete() so the guardian
                // reconciliation step slots in between: when the diagnostic
                // cleared a strand the guardian flagged, generation waits until
                // she reconciles (or the 3-day auto-proceed resolves it). [RR-04]
                $student = User::find($session->student_id);
                if ($student !== null && $student->target_sea_year !== null) {
                    // The child never waits: build her roadmap now so she sails straight on.
                    app(RoadmapGenerator::class)->generate($student);

                    // If the diagnostic disagreed with a guardian-flagged weak area, let the
                    // guardian know a review is waiting on their dashboard — non-blocking.
                    if (app(DiagnosticReconciliation::class)->requiresGuardianDecision($student)) {
                        $guardian = $student->parent_id ? User::find($student->parent_id) : null;
                        $guardian?->notify(new ReconciliationPendingNotification($student));
                    }
                }
            }

            $this->isComplete = true;

            // The child is never held on the diagnostic — any guardian disagreement is
            // reconciled later, in the background, from the guardian's dashboard.
            $this->awaitingGuardian = false;

            if (isset($session->student_id)) {
                $this->resultSummary = $this->summarizeResult((int) $session->student_id);
            }

            $this->prompt = '';
            $this->options = [];
            $this->strand = '';
            $this->islandName = '';
            $this->islandIcon = '';

            return;
        }

        $anchor = DB::table('anchor_questions')->find($this->question['anchor_id']);
        $this->prompt = $anchor->prompt;

        // Shuffle the options for display (correct answer must not sit in a fixed
        // position), keeping the display->original map so choose() scores correctly.
        // Deterministic per (session, anchor) so a re-render never reshuffles.
        $options = json_decode($anchor->options, true);
        $this->optionOrder = $this->shuffledOptionOrder((int) $this->question['anchor_id'], count($options));
        $this->options = array_map(fn (int $i) => $options[$i], $this->optionOrder);

        $this->strand = $this->question['strand'] ?? '';
        $this->itemNumber = $this->question['item_number'] ?? 0;
        [$this->islandName, $this->islandIcon] = $this->islandFor($this->strand, $anchor->subject ?? '');
    }

    protected function islandFor(string $strand, string $subject): array
    {
        return IslandTaxonomy::resolve($strand, $subject);
    }

    /**
     * A warm, non-quantitative completion summary from her mastery map: up to two
     * strands she already showed strength in, and the first level her map begins with.
     * Strand = the "Strand: Topic" prefix. No scores or percentages.
     *
     * Week-sim audit W7: the starting point is named by its level (the child's short title,
     * "Factors and primes"), and the strand it sits in is never also called a strength — so the
     * summary can't say "strong in Number Concepts… begin with Number Concepts".
     *
     * @return array{strengths:array<int,string>, startWith:?string}
     */
    protected function summarizeResult(int $studentId): array
    {
        $rows = DB::table('student_progress')
            ->join('syllabus_modules', 'syllabus_modules.id', '=', 'student_progress.module_id')
            ->where('student_progress.student_id', $studentId)
            ->orderBy('syllabus_modules.sequence_order')
            ->get(['student_progress.status', 'syllabus_modules.topic', 'syllabus_modules.code']);

        $strandOf = fn (string $topic): string => trim(Str::before($topic, ':'));

        $firstToLearn = $rows->firstWhere('status', 'needs_work')
            ?? $rows->first(fn ($r) => $r->status !== 'mastered');
        $startStrand = $firstToLearn ? $strandOf($firstToLearn->topic) : null;

        $strengths = $rows->where('status', 'mastered')
            ->map(fn ($r) => $strandOf($r->topic))
            ->reject(fn (string $strand): bool => $strand === $startStrand)
            ->unique()->take(2)->values()->all();

        return [
            'strengths' => $strengths,
            'startWith' => $firstToLearn ? SyllabusModule::childTitleFor($firstToLearn->code, (string) $firstToLearn->topic) : null,
        ];
    }

    public function choose(int $index): void
    {
        if ($this->question === null) {
            return;
        }

        // Map the tapped display position back to the anchor's original option index.
        $originalIndex = $this->optionOrder[$index] ?? $index;

        $this->walk()->submitAnswer(
            $this->sessionId,
            $this->question['anchor_id'],
            $originalIndex,
        );

        $this->loadCurrent();
        $this->redirectIfAwaitingGuardian();
    }

    /**
     * A deterministic shuffle of an item's option positions, seeded by (session, anchor)
     * so the same item always renders the same order (stable across Livewire re-renders)
     * while different items — and different children — vary. Returns display->original.
     *
     * @return array<int, int>
     */
    private function shuffledOptionOrder(int $anchorId, int $count): array
    {
        $order = range(0, max(0, $count - 1));

        mt_srand(crc32("{$this->sessionId}:{$anchorId}"));
        for ($i = $count - 1; $i > 0; $i--) {
            $j = mt_rand(0, $i);
            [$order[$i], $order[$j]] = [$order[$j], $order[$i]];
        }
        mt_srand();

        return $order;
    }

    public function continueFromInterstitial(): void
    {
        $this->showInterstitial = false;
        $this->routeBreak = 0;
    }

    public function render()
    {
        return view('livewire.diagnostic-walk');
    }
}

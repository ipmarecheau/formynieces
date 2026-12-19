<?php

namespace App\Services\Lessons;

use App\Livewire\LessonWalk;
use App\Livewire\PracticeWalk;
use App\Livewire\ReteachWalk;
use App\Livewire\TutorialWalk;
use App\Livewire\WarmupWalk;
use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Practice\CompetencyCheck;
use App\Services\Practice\LearningGate;
use App\Services\Practice\PracticeQuestions;
use App\Services\Practice\QuestionExposure;
use App\Services\Practice\RecordPracticeAttempt;
use App\Services\Practice\Remediation;
use App\Services\Practice\StuckLadder;
use App\Support\AnswerMatcher;
use App\Support\LessonLoopTemplate;
use App\Support\SaybackJudge;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * LessonLoopAudit — is a level's content enough for learning loop v2? (lesson loop audit)
 *
 * Two halves, no AI:
 *  1. Static checks of the lesson and its question bank against LessonLoopTemplate.
 *  2. A simulation: synthetic children walk the REAL loop services (CompetencyCheck, the practice picker,
 *     RecordPracticeAttempt, Remediation, StuckLadder, the re-check) with the clock moved forward —
 *       • Ace       — tests out, passes the day-2 re-check, then two-week reviews;
 *       • Learner   — misses the check, does lesson → examples → practice, learns it, misses the re-check,
 *                     tops up on Medium, re-climbs, takes the re-check again;
 *       • Struggler — gets stuck on Medium: re-teach, it doesn't land, a night's rest, the warm-up, the
 *                     examples again, then wheel-spins to the ten-answer cap and a note home.
 *     Every step that would leave a child with nothing to do (a rung running dry, a re-check with no
 *     fresh Tricky question, a re-teach with no rule) is a gap, with what to author to close it.
 *
 * The whole simulation runs inside a transaction that is always rolled back, with the clock restored.
 * Callers should also fake outbound mail/notifications/HTTP (the command does).
 */
class LessonLoopAudit
{
    /** Safety cap on answers in one simulated climb. */
    private const MAX_ANSWERS = 80;

    /** @var list<array{key:string, severity:string, stage:string, detail:string, fix:string}> */
    private array $gaps = [];

    /** @var array<string, list<array{ok:bool, text:string}>> */
    private array $journeys = [];

    /** @var array<string, mixed> */
    private array $stats = [];

    public function __construct(
        private readonly PracticeQuestions $questions,
        private readonly QuestionExposure $exposure,
        private readonly CompetencyCheck $check,
        private readonly RecordPracticeAttempt $record,
        private readonly Remediation $remediation,
        private readonly StuckLadder $ladder,
        private readonly LearningGate $gate,
    ) {}

    /**
     * Audit one level.
     *
     * @return array{module_id:int, code:?string, subject:string, topic:string, lesson:?string, status:string,
     *     gaps: list<array{key:string, severity:string, stage:string, detail:string, fix:string}>,
     *     journeys: array<string, list<array{ok:bool, text:string}>>, stats: array<string, mixed>}
     */
    public function audit(SyllabusModule $module): array
    {
        $this->gaps = [];
        $this->journeys = [];
        $this->stats = [];

        $lesson = Lesson::where('module_id', $module->id)->where('is_published', true)->first();
        $bank = $this->questions->forModule($module->id);

        $this->staticChecks($module, $lesson, $bank);

        $clock = Carbon::getTestNow();
        DB::beginTransaction();
        try {
            if ($bank->isNotEmpty()) {
                $this->simulateAce($module);
                $this->simulateLearner($module, $lesson);
                $this->simulateStruggler($module, $lesson);
            } else {
                $this->journeys['Ace'] = [['ok' => false, 'text' => 'No active questions — nothing to simulate.']];
            }
        } finally {
            DB::rollBack();
            Carbon::setTestNow($clock);
        }

        $order = ['blocker' => 0, 'gap' => 1, 'polish' => 2];
        $gaps = collect($this->gaps)->unique('key')->sortBy(fn (array $gap): int => $order[$gap['severity']] ?? 3)->values()->all();
        $worst = $gaps[0]['severity'] ?? null;

        return [
            'module_id' => $module->id,
            'code' => $module->code,
            'subject' => (string) $module->subject,
            'topic' => (string) $module->topic,
            'lesson' => $lesson?->title,
            'status' => match ($worst) {
                'blocker' => 'blocked',
                'gap' => 'gaps',
                'polish' => 'polish',
                default => 'ready',
            },
            'gaps' => $gaps,
            'journeys' => $this->journeys,
            'stats' => $this->stats,
        ];
    }

    // ------------------------------------------------------------------ static checks

    /** @param  Collection<int, PracticeQuestion>  $bank */
    private function staticChecks(SyllabusModule $module, ?Lesson $lesson, Collection $bank): void
    {
        $byRung = [1 => $bank->where('difficulty', 1)->count(), 3 => $bank->where('difficulty', 3)->count(), 5 => $bank->where('difficulty', 5)->count()];
        $this->stats['bank'] = ['easy' => $byRung[1], 'medium' => $byRung[3], 'tricky' => $byRung[5], 'other' => $bank->count() - array_sum($byRung)];

        $short = array_filter($byRung, fn (int $count): bool => $count < LessonLoopTemplate::QUESTIONS_PER_RUNG);
        if ($short !== []) {
            $this->gap('practice.standard', 'Below the '.LessonLoopTemplate::QUESTIONS_PER_RUNG.'-per-rung standard: '.$this->rungList($short).'.');
        }

        $noExplanation = $bank->filter(fn (PracticeQuestion $q): bool => trim(strip_tags((string) $q->explanation)) === '');
        if ($noExplanation->isNotEmpty()) {
            $this->gap('practice.explanations', $noExplanation->count().' question(s) have no explanation (ids '.$this->ids($noExplanation).').');
        }

        $tagged = $bank->filter(fn (PracticeQuestion $q): bool => ! empty(($q->distractor_notes ?? [])['misconceptions'] ?? []));
        $this->stats['misconception_share'] = $bank->isEmpty() ? 0 : (int) round($tagged->count() / $bank->count() * 100);
        if ($bank->isNotEmpty() && $tagged->count() / $bank->count() < LessonLoopTemplate::MISCONCEPTION_SHARE) {
            $this->gap('practice.misconceptions', "{$tagged->count()} of {$bank->count()} questions tag a distractor with a misconception ({$this->stats['misconception_share']}%).");
        }

        $prerequisiteQuestions = PracticeQuestion::whereIn('module_id', $module->prerequisites()->pluck('syllabus_modules.id'))
            ->where('is_active', true)->whereIn('difficulty', [1, 3])->count();
        $this->stats['prerequisite_questions'] = $prerequisiteQuestions;
        if ($prerequisiteQuestions < WarmupWalk::QUESTIONS) {
            $this->gap('warmup.prerequisite', $prerequisiteQuestions === 0
                ? 'No prerequisite level is linked (or it has no Easy/Medium questions): after a rest, the "new way in" warm-up is this level\'s own Easy questions again.'
                : "Prerequisites hold only {$prerequisiteQuestions} Easy/Medium question(s); the warm-up asks ".WarmupWalk::QUESTIONS.'.');
        }

        if ($lesson === null) {
            $this->gap('lesson.published', 'No published lesson for this level.');
            $this->gap('reteach.rule', 'No lesson, so no rule for Smooth to explain or for her to say back.');
            $this->gap('reteach.proof', 'No lesson, so the typed proof has no practice items.');
            $this->gap('clue.available', 'No lesson rule to fall back on for clues.');
            $this->gap('note.tip', 'No lesson rule for the grown-up note\'s two-minute tip.');

            return;
        }

        $blocks = array_values($lesson->blocks ?? []);
        $interactive = array_filter($blocks, fn ($block): bool => is_array($block) && in_array($block['type'] ?? '', LessonLoopTemplate::INTERACTIVE_TYPES, true));
        $this->stats['lesson_blocks'] = count($blocks);
        $this->stats['interactive_blocks'] = count($interactive);

        if (count($interactive) < 2) {
            $this->gap('lesson.interactive', count($interactive).' interactive block(s).');
        }

        $broken = [];
        $noBlank = [];
        $noExplain = [];
        $noRule = [];
        $thinItems = [];
        foreach ($interactive as $index => $block) {
            $label = 'block '.($index + 1).' ('.($block['type'] ?? '?').')';
            if (($problem = $this->unanswerable($block)) !== null) {
                $broken[] = "{$label}: {$problem}";
            }
            if ($block['type'] === 'fillblank' && ! str_contains((string) ($block['prompt'] ?? ''), '___')) {
                $noBlank[] = $label.': "'.Str::limit((string) ($block['prompt'] ?? ''), 60).'"';
            }
            if (in_array($block['type'], ['check', 'fillblank'], true) && trim((string) ($block['explain'] ?? '')) === '') {
                $noExplain[] = $label;
            }
            $rule = trim(strip_tags((string) ($block['rule'] ?? '')));
            if ($rule === '' || SaybackJudge::isGibberish($rule) || ! SaybackJudge::coversRule($rule, $rule)) {
                $noRule[] = $label;
            }
            $items = $this->answerableItems($block['practiceItems'] ?? []);
            if (count($items) < LessonLoopTemplate::REMEDIATION_CYCLES) {
                $thinItems[] = "{$label}: ".count($items);
            }
        }

        if ($broken !== []) {
            $this->gap('lesson.answerable', implode('; ', $broken).'.');
        }
        if ($noBlank !== []) {
            $this->gap('lesson.blank', 'No ___ in '.implode('; ', $noBlank).' — the answer box is drawn after the sentence.');
        }
        if ($noExplain !== []) {
            $this->gap('lesson.explain', 'No `explain` on '.implode(', ', $noExplain).'.');
        }
        if ($noRule !== []) {
            $this->gap('reteach.rule', 'No usable `rule` on '.implode(', ', $noRule).'.');
        }
        if ($thinItems !== []) {
            $this->gap('reteach.items', 'Answerable practiceItems below '.LessonLoopTemplate::REMEDIATION_CYCLES.' on '.implode('; ', $thinItems).'.');
        }

        $proofItems = collect($blocks)->flatMap(fn ($block): array => is_array($block) ? $this->answerableItems($block['practiceItems'] ?? []) : [])
            ->unique('prompt');
        $this->stats['proof_items'] = $proofItems->count();
        if ($proofItems->count() < ReteachWalk::PROOF_MAX_WORDS) {
            $this->gap('reteach.proof', "Only {$proofItems->count()} answerable practice item(s) across the lesson; the typed proof can ask up to ".ReteachWalk::PROOF_MAX_WORDS.'.');
        }

        $rules = collect($blocks)->pluck('rule')->filter(fn ($rule): bool => is_string($rule) && trim($rule) !== '')
            ->map(fn (string $rule): string => trim(strip_tags($rule)))->unique()->values()->all();
        $this->stats['rules'] = count($rules);
        $hinted = $bank->filter(fn (PracticeQuestion $q): bool => trim(strip_tags((string) $q->hint)) !== '');
        if ($rules === [] && $hinted->count() < $bank->whereIn('difficulty', [1, 3])->count()) {
            $this->gap('clue.available', 'No lesson rule, and '.($bank->whereIn('difficulty', [1, 3])->count() - $hinted->count()).' Easy/Medium question(s) have no hint: a miss gets no clue.');
        }
        if ($rules === []) {
            $this->gap('note.tip', 'No lesson rule for the grown-up note\'s two-minute tip.');
        }

        if ($rules !== []) {
            $lowRungs = $bank->whereIn('difficulty', [1, 3])->filter(fn (PracticeQuestion $q): bool => trim(strip_tags((string) $q->hint)) === '');
            $fits = $lowRungs->filter(fn (PracticeQuestion $q): bool => $this->ruleOverlap($rules, $q) > 0)->count();
            $this->stats['clue_fit_share'] = $lowRungs->isEmpty() ? 100 : (int) round($fits / $lowRungs->count() * 100);
            if ($lowRungs->isNotEmpty() && $fits / $lowRungs->count() < 0.5) {
                $this->gap('clue.fits', "Only {$this->stats['clue_fit_share']}% of Easy/Medium questions share a word with any lesson rule — the clue may not fit the question.");
            }
        }
    }

    /** Why an interactive block can't be answered, or null when it can. */
    private function unanswerable(array $block): ?string
    {
        return match ($block['type']) {
            'check' => ! is_array($block['options'] ?? null) || count($block['options']) < 2
                ? 'fewer than two options'
                : (! array_key_exists((int) ($block['answer'] ?? -1), array_values($block['options'])) ? 'answer is not one of the options' : null),
            'fillblank' => (! AnswerMatcher::matches((string) ($block['answer'] ?? ''), (string) ($block['answer'] ?? ''), (string) ($block['prompt'] ?? ''), array_map('strval', (array) ($block['accept'] ?? [])))
                    || trim((string) ($block['answer'] ?? '')) === '' ? 'answer is empty or its own matcher rejects it' : null),
            'markwords' => LessonWalk::markWordTargets((string) ($block['text'] ?? '')) === [] ? 'no *target* words' : null,
            'matchpairs' => count(array_filter((array) ($block['pairs'] ?? []), fn ($pair): bool => is_array($pair) && ($pair['left'] ?? '') !== '' && ($pair['right'] ?? '') !== '')) < 2 ? 'fewer than two complete pairs' : null,
            'ordersteps' => count((array) ($block['items'] ?? [])) < 2 ? 'fewer than two steps' : null,
            default => null,
        };
    }

    /**
     * practiceItems a child can actually be marked right on.
     *
     * @return list<array{prompt:string, answer:string}>
     */
    private function answerableItems(mixed $items): array
    {
        return collect(is_array($items) ? array_values($items) : [])
            ->filter(fn ($item): bool => is_array($item) && trim((string) ($item['prompt'] ?? '')) !== '' && trim((string) ($item['answer'] ?? '')) !== ''
                && AnswerMatcher::matches((string) $item['answer'], (string) $item['answer'], (string) $item['prompt'], array_map('strval', (array) ($item['accept'] ?? []))))
            ->map(fn (array $item): array => ['prompt' => (string) $item['prompt'], 'answer' => (string) $item['answer']])
            ->values()
            ->all();
    }

    /** @param  list<string>  $rules */
    private function ruleOverlap(array $rules, PracticeQuestion $question): int
    {
        $text = strip_tags((string) $question->prompt).' '.implode(' ', array_map('strval', $question->options ?? []));
        $best = PracticeWalk::bestRuleFor($rules, $text);
        $words = fn (string $value): array => array_unique(array_filter(preg_split('/[^\p{L}\p{N}]+/u', mb_strtolower($value)) ?: [], fn (string $word): bool => mb_strlen($word) > 3));

        return count(array_intersect($words((string) $best), $words($text)));
    }

    // ------------------------------------------------------------------ the simulated children

    /** Ace: tests out, passes the day-2 re-check, then the two-week reviews. */
    private function simulateAce(SyllabusModule $module): void
    {
        $journey = 'Ace — tests out, then keeps it';
        $student = $this->child('ace', $module);
        $this->startClock();

        $served = $this->check->serve($student->id, $module->id);
        $counts = $this->difficultyCounts($served);
        $need = CompetencyCheck::QUESTIONS_PER_DIFFICULTY;
        $fullCheck = $served->count() === count(CompetencyCheck::DIFFICULTIES) * $need;
        $this->step($journey, $fullCheck, "Quick check served {$served->count()} of ".(count(CompetencyCheck::DIFFICULTIES) * $need)." ({$this->rungList($counts)}).");
        if (! $fullCheck) {
            $this->gap('check.questions', "The quick check could serve only {$this->rungList($counts)} — it needs {$need} at each rung, so nobody can test out.");

            return;
        }

        $passed = $this->check->grade($student->id, $module->id, $served, $this->rightAnswers($served));
        $this->step($journey, $passed, $passed ? 'All six right: tested out — Learned.' : 'All six right but the test-out did not pass.');
        if (! $passed) {
            return;
        }

        $this->advanceDays(StudentProgress::RECHECK_DAYS);
        $fresh = $this->takeRecheck($student, $module, allRight: true);
        $this->step($journey, $fresh >= CompetencyCheck::MAINTENANCE_QUESTIONS, "Day-2 re-check: {$fresh} fresh Tricky question(s) of ".CompetencyCheck::MAINTENANCE_QUESTIONS.'; passed — Mastered.');
        if ($fresh < CompetencyCheck::MAINTENANCE_QUESTIONS) {
            $this->gap('recheck.fresh', "After testing out, the day-2 re-check had only {$fresh} unseen Tricky question(s); it repeated ones she had just answered.");
        }

        $freshReviews = 0;
        for ($review = 1; $review <= LessonLoopTemplate::FRESH_REVIEWS + 1; $review++) {
            $this->advanceDays(StudentProgress::MAINTENANCE_DAYS);
            $fresh = $this->takeRecheck($student, $module, allRight: true);
            $allFresh = $fresh >= CompetencyCheck::MAINTENANCE_QUESTIONS;
            $freshReviews += $allFresh && $freshReviews === $review - 1 ? 1 : 0;
            $this->step($journey, $allFresh, "Two-week review {$review}: {$fresh} fresh Tricky question(s).");
        }
        $this->stats['fresh_reviews'] = $freshReviews;
        if ($freshReviews < LessonLoopTemplate::FRESH_REVIEWS) {
            $this->gap('review.fresh', "The Tricky bank gives {$freshReviews} fully fresh two-week review(s) after the re-check (".LessonLoopTemplate::FRESH_REVIEWS.' wanted); after that, reviews repeat questions.');
        }

        $mixLeft = $this->unseen($student, $module, [3, 5]);
        $this->stats['mix_supply_after_ace'] = $mixLeft;
        $this->step($journey, $mixLeft > 0, "{$mixLeft} Medium/Tricky question(s) left for the exam mix.");
        if ($mixLeft === 0) {
            $this->gap('mix.supply', 'Once mastered, no unseen Medium/Tricky question is left for the daily exam mix.');
        }
    }

    /** Learner: misses the check, learns it, misses the re-check, tops up, and re-checks. */
    private function simulateLearner(SyllabusModule $module, ?Lesson $lesson): void
    {
        $journey = 'Learner — lesson, examples, practice, a missed re-check';
        $student = $this->child('learner', $module);
        $this->startClock();

        $served = $this->check->serve($student->id, $module->id);
        $answers = $served->mapWithKeys(fn (PracticeQuestion $q): array => [$q->id => $q->difficulty === 1 ? $q->correct_index : $this->wrong($q)])->all();
        $this->check->grade($student->id, $module->id, $served, $answers);
        $this->gate->markCompleted($student->id, $module->id, ModuleStageCompletion::STAGE_CHECK);
        $this->step($journey, true, "Quick check: missed the Medium and Tricky ones ({$served->count()} served) — on to the lesson.");

        $this->step($journey, $lesson !== null, $lesson !== null ? 'Lesson: '.($this->stats['interactive_blocks'] ?? 0).' interactive block(s) answered.' : 'No lesson to walk.');
        if ($lesson !== null) {
            $this->gate->markCompleted($student->id, $module->id, ModuleStageCompletion::STAGE_LESSON);
        }

        $this->walkExamples($journey, $student, $module, first: true);
        $this->gate->markCompleted($student->id, $module->id, ModuleStageCompletion::STAGE_TUTORIAL);

        // Mostly right, with a recovered miss every fourth question — a typical climb.
        $climb = $this->climb($student, $module, fn (int $n): string => $n % 4 === 3 ? 'miss-right' : 'right');
        if (! $this->reportClimb($journey, $climb, 'practice')) {
            return;
        }

        $this->advanceDays(StudentProgress::RECHECK_DAYS);
        $fresh = $this->takeRecheck($student, $module, allRight: false);
        $progress = $this->progress($student, $module);
        $toppingUp = (bool) $progress?->isToppingUp();
        $open = $this->gate->practiceUnlocked($student->id, $module->id);
        $this->step($journey, $fresh >= CompetencyCheck::MAINTENANCE_QUESTIONS && $toppingUp && $open,
            "Day-2 re-check ({$fresh} fresh Tricky): missed one — topping up on Medium, star kept, practice open.");
        if ($fresh < CompetencyCheck::MAINTENANCE_QUESTIONS) {
            $this->gap('recheck.fresh', "After the climb, the day-2 re-check had only {$fresh} unseen Tricky question(s) — it repeated questions from her Tricky streak.");
        }

        $climb = $this->climb($student, $module, fn (int $n): string => $n % 4 === 3 ? 'miss-right' : 'right');
        if (! $this->reportClimb($journey, $climb, 'topup')) {
            return;
        }

        $this->advanceDays(StudentProgress::RECHECK_DAYS);
        $fresh = $this->takeRecheck($student, $module, allRight: true);
        $this->step($journey, $fresh >= CompetencyCheck::MAINTENANCE_QUESTIONS, "Second re-check: {$fresh} fresh Tricky question(s); passed — Mastered.");
        if ($fresh < CompetencyCheck::MAINTENANCE_QUESTIONS) {
            $this->gap('recheck.fresh', "After a top-up, the next re-check had only {$fresh} unseen Tricky question(s) — it repeated questions she has answered.");
        }
    }

    /** Struggler: stuck on Medium → re-teach → rest → warm-up → examples → wheel-spin → note home. */
    private function simulateStruggler(SyllabusModule $module, ?Lesson $lesson): void
    {
        $journey = 'Struggler — stuck, re-taught, rested, a note home';
        $student = $this->child('struggler', $module);
        $this->startClock();

        $served = $this->check->serve($student->id, $module->id);
        $this->check->grade($student->id, $module->id, $served, $served->mapWithKeys(fn (PracticeQuestion $q): array => [$q->id => $this->wrong($q)])->all());
        foreach ([ModuleStageCompletion::STAGE_CHECK, ModuleStageCompletion::STAGE_LESSON] as $stage) {
            $this->gate->markCompleted($student->id, $module->id, $stage);
        }
        $this->walkExamples($journey, $student, $module, first: true);
        $this->gate->markCompleted($student->id, $module->id, ModuleStageCompletion::STAGE_TUTORIAL);

        // Easy goes fine; on Medium every answer is wrong twice — a hard-miss run.
        $climb = $this->climb($student, $module, fn (int $n, int $rung): string => $rung === 1 ? 'right' : 'miss-miss');
        if (($climb['stuck'] ?? null) === null) {
            $this->reportClimb($journey, $climb, 'struggle');

            return;
        }
        $outcome = $this->ladder->onStuck($student->id, $module->id, $climb['stuck']);
        $session = $this->remediation->activeSession($student->id, $module->id);
        $this->step($journey, $outcome === 'reteach' && $session !== null, "Stuck on {$this->rungName($climb['rung'])} after {$climb['answers']} answers ({$climb['stuck']}) — re-teach with Smooth.");

        $rulesOk = ! $this->hasGap('reteach.rule') && $lesson !== null;
        $this->step($journey, $rulesOk, $rulesOk ? 'Re-teach: every interactive block has a rule to explain and say back.' : 'Re-teach: some blocks have no rule — Smooth has nothing to explain.');
        $proof = (int) ($this->stats['proof_items'] ?? 0);
        $this->step($journey, $proof >= ReteachWalk::PROOF_MAX_WORDS, "Typed proof: {$proof} practice item(s) available (up to ".ReteachWalk::PROOF_MAX_WORDS.' needed).');

        if ($session !== null) {
            $outcome = $this->ladder->reteachDidNotLand($session);
            $this->step($journey, $outcome === 'parked', 'The re-teach did not land — the level rests until tomorrow.');
        }

        $this->advanceDays(1);
        $reopen = $this->ladder->pendingReopenStep($student->id, $module->id);
        $prereq = (int) ($this->stats['prerequisite_questions'] ?? 0);
        $this->step($journey, $reopen === StuckLadder::REOPEN_WARMUP && $prereq >= WarmupWalk::QUESTIONS,
            $prereq >= WarmupWalk::QUESTIONS ? 'Next day: warm-up on the skill underneath ('.WarmupWalk::QUESTIONS." of {$prereq} prerequisite questions)."
                : 'Next day: warm-up falls back to this level\'s own Easy questions — no prerequisite to come at it a new way.');
        $this->ladder->finishReopenStep($student->id, $module->id, StuckLadder::REOPEN_WARMUP);
        $this->walkExamples($journey, $student, $module, first: false);
        $this->ladder->finishReopenStep($student->id, $module->id, StuckLadder::REOPEN_EXAMPLES);

        // Back on Medium: right, right, then a hard miss — never three in a row, never two misses running.
        $climb = $this->climb($student, $module, fn (int $n): string => $n % 3 === 2 ? 'miss-miss' : 'right');
        if (($climb['stuck'] ?? null) === null) {
            $this->reportClimb($journey, $climb, 'struggle');

            return;
        }
        $this->step($journey, $climb['stuck'] === 'wheelspin', "Back on {$this->rungName($climb['rung'])}: {$climb['answers']} answers without clearing it — the ".StuckLadder::WHEELSPIN_ANSWERS.'-answer cap fires.');
        $outcome = $this->ladder->onStuck($student->id, $module->id, $climb['stuck']);
        $tip = (int) ($this->stats['rules'] ?? 0) > 0;
        $this->step($journey, $outcome === 'parked' && $tip, $tip ? 'Rests again; her grown-up gets a note with a two-minute tip from the lesson rule.' : 'Rests again; the grown-up note has no lesson rule for its tip.');
    }

    /** Three worked examples, as TutorialWalk picks them (D1, unseen first, recycled when the pool runs out). */
    private function walkExamples(string $journey, User $student, SyllabusModule $module, bool $first): void
    {
        $pool = $this->questions->forModule($module->id)->where('difficulty', 1)->values();
        $seenBefore = $this->exposure->seenHashes($student->id);
        $used = [];
        $fresh = 0;
        $thin = [];
        for ($i = 0; $i < TutorialWalk::EXAMPLE_COUNT; $i++) {
            $candidates = $pool->reject(fn (PracticeQuestion $q): bool => in_array($q->id, $used, true))->values();
            $question = $this->exposure->pickUnseen($student->id, $candidates->isNotEmpty() ? $candidates : $pool, allowRecycle: true);
            if ($question === null) {
                break;
            }
            $used[] = $question->id;
            $fresh += in_array($question->content_hash, $seenBefore, true) ? 0 : 1;
            $this->exposure->record($student->id, $question->content_hash, 'tutorial');

            $answer = (string) (($question->options ?? [])[$question->correct_index] ?? '');
            $sentences = collect(preg_split('/(?<=[.!?])\s+/', trim(html_entity_decode(strip_tags((string) $question->explanation)))) ?: [])->filter()->values()->all();
            $steps = TutorialWalk::holdBackAnswer([...$sentences, "The answer is {$answer}."], $answer, (string) $question->prompt);
            if ($sentences === [] || count($steps) < 2) {
                $thin[] = $question->id;
            }
        }

        $label = $first ? 'Worked examples' : 'Worked examples (again)';
        $this->step($journey, count($used) === TutorialWalk::EXAMPLE_COUNT && ($fresh === count($used) || ! $first) && $thin === [],
            "{$label}: ".count($used).' example(s), '.$fresh.' fresh'.($thin !== [] ? ', '.count($thin).' with no steps before her guess' : '').'.');

        if ($first && $fresh < TutorialWalk::EXAMPLE_COUNT) {
            $this->gap('examples.fresh', "Only {$fresh} of ".TutorialWalk::EXAMPLE_COUNT.' worked examples were questions she had not just met in the quick check.');
        }
        if ($thin !== []) {
            $this->gap('examples.steps', 'Worked-example question(s) '.implode(', ', $thin).' have no explanation steps before her guess (with no AI, Smooth has only "Let\'s look at this one together").');
        }
    }

    /**
     * Climb practice the way PracticeWalk serves it, answering by $pattern ('right', 'miss-right', 'miss-miss').
     * Stops when the level is learned, she is stuck (re-teach trigger or wheel-spin), or a rung runs dry.
     *
     * @param  callable(int, int): string  $pattern
     * @return array{learned:bool, stuck:?string, dry:?int, rung:int, answers:int, served:array<int,int>, noClue:int, noExplanation:int}
     */
    private function climb(User $student, SyllabusModule $module, callable $pattern): array
    {
        $served = [1 => 0, 3 => 0, 5 => 0];
        $noClue = 0;
        $noExplanation = 0;
        $rules = collect(Lesson::where('module_id', $module->id)->where('is_published', true)->value('blocks') ?? [])
            ->pluck('rule')->filter(fn ($rule): bool => is_string($rule) && trim($rule) !== '')->isNotEmpty();

        for ($n = 0; $n < self::MAX_ANSWERS; $n++) {
            $progress = $this->progress($student, $module);
            if ($progress?->status === 'mastered') {
                return ['learned' => true, 'stuck' => null, 'dry' => null, 'rung' => 5, 'answers' => $n, 'served' => $served, 'noClue' => $noClue, 'noExplanation' => $noExplanation];
            }

            $rung = $progress->current_rung ?? 1;
            $question = $this->questions->nextForPractice($student->id, $module->id, $rung, $progress->streak_question_ids ?? []);
            if ($question === null) {
                return ['learned' => false, 'stuck' => null, 'dry' => $rung, 'rung' => $rung, 'answers' => $n, 'served' => $served, 'noClue' => $noClue, 'noExplanation' => $noExplanation];
            }

            Carbon::setTestNow(now()->addSeconds(30));   // a child takes time to answer; "since her last help" needs a moving clock
            $this->exposure->record($student->id, $question->content_hash, 'practice');
            $served[$rung] = ($served[$rung] ?? 0) + 1;
            $kind = $pattern($n, $rung);
            $wasCorrect = $kind === 'right';

            if ($wasCorrect) {
                $after = $this->record->handle($student->id, $question->id, $question->correct_index, 1);
            } else {
                $this->record->handle($student->id, $question->id, $this->wrong($question), 1);
                if ($rung < 5 && ! $rules && trim(strip_tags((string) $question->hint)) === '') {
                    $noClue++;
                }
                $clued = $rung === 1 && ($rules || trim(strip_tags((string) $question->hint)) !== '');
                $wasCorrect = $kind === 'miss-right';
                $after = $this->record->handle($student->id, $question->id, $wasCorrect ? $question->correct_index : $this->wrong($question), 2, clued: $clued);
                if (! $wasCorrect && trim(strip_tags((string) $question->explanation)) === '') {
                    $noExplanation++;
                }
            }

            // As PracticeWalk: a resolved answer on an unchanged rung can trigger the stuck ladder.
            if ($after->status !== 'mastered' && $after->current_rung === $rung) {
                $trigger = $wasCorrect ? null : $this->remediation->triggerFor($student->id, $module->id);
                if ($trigger === null && $this->ladder->wheelSpinning($student->id, $module->id, $rung)) {
                    $trigger = 'wheelspin';
                }
                if ($trigger !== null) {
                    return ['learned' => false, 'stuck' => $trigger, 'dry' => null, 'rung' => $rung, 'answers' => $n + 1, 'served' => $served, 'noClue' => $noClue, 'noExplanation' => $noExplanation];
                }
            }
        }

        return ['learned' => false, 'stuck' => null, 'dry' => null, 'rung' => $progress->current_rung ?? 1, 'answers' => self::MAX_ANSWERS, 'served' => $served, 'noClue' => $noClue, 'noExplanation' => $noExplanation];
    }

    /**
     * Turn a climb into journey steps and gaps. Returns whether she learned the level.
     *
     * @param  array{learned:bool, stuck:?string, dry:?int, rung:int, answers:int, served:array<int,int>, noClue:int, noExplanation:int}  $climb
     */
    private function reportClimb(string $journey, array $climb, string $phase): bool
    {
        $servedText = 'Easy '.$climb['served'][1].', Medium '.$climb['served'][3].', Tricky '.$climb['served'][5];
        $label = match ($phase) {
            'topup' => 'Top-up climb',
            'struggle' => 'Practice while struggling',
            default => 'Practice climb',
        };

        if ($climb['noClue'] > 0) {
            $this->gap('clue.available', "{$climb['noClue']} simulated miss(es) on Easy/Medium had no clue to offer (no hint, no lesson rule).");
        }

        if ($climb['dry'] !== null) {
            $rungName = $this->rungName($climb['dry']);
            $this->step($journey, false, "{$label}: {$rungName} ran out after {$climb['answers']} answers ({$servedText}) — she would see \"More practice for this one is coming soon\".");
            $key = match (true) {
                $phase === 'topup' => 'topup.fresh',
                $climb['dry'] === 1 => 'practice.easy',
                $climb['dry'] === 3 => 'practice.medium',
                default => 'practice.tricky',
            };
            $this->gap($key, match ($phase) {
                'topup' => "During the top-up after a missed re-check, {$rungName} ran dry ({$servedText}).",
                'struggle' => "A struggling child runs out of {$rungName} questions after {$climb['answers']} answers ({$servedText}), before the ".StuckLadder::WHEELSPIN_ANSWERS.'-answer cap can step in.',
                default => "A typical climb runs out of {$rungName} questions ({$servedText}).",
            });

            return false;
        }

        if ($climb['learned']) {
            $this->step($journey, true, "{$label}: learned it in {$climb['answers']} answers ({$servedText}).");

            return true;
        }

        $this->step($journey, $phase === 'struggle', "{$label}: ".($climb['stuck'] !== null ? "stuck ({$climb['stuck']}) on {$this->rungName($climb['rung'])}" : 'did not finish').' after '.$climb['answers']." answers ({$servedText}).");

        return false;
    }

    /** Serve and take a re-check; returns how many served Tricky questions were fresh to her. */
    private function takeRecheck(User $student, SyllabusModule $module, bool $allRight): int
    {
        $seenBefore = $this->exposure->seenHashes($student->id);
        $served = $this->check->serveMaintenance($student->id, $module->id);
        $fresh = $served->reject(fn (PracticeQuestion $q): bool => in_array($q->content_hash, $seenBefore, true))->count();

        $answers = $this->rightAnswers($served);
        if (! $allRight && $served->isNotEmpty()) {
            $answers[$served->first()->id] = $this->wrong($served->first());
        }
        $this->check->gradeMaintenance($student->id, $module->id, $served, $answers);

        return $fresh;
    }

    // ------------------------------------------------------------------ helpers

    private function child(string $persona, SyllabusModule $module): User
    {
        return User::create([
            'name' => 'Loop audit '.Str::title($persona),
            'email' => "loop-audit-{$persona}-{$module->id}-".Str::random(6).'@audit.invalid',
            'password' => Str::random(24),
            'role' => 'student',
            'is_test' => true,
            'onboarding_completed_at' => now(),
        ]);
    }

    private function startClock(): void
    {
        Carbon::setTestNow(Carbon::create(2030, 1, 7, 9));
    }

    private function advanceDays(int $days): void
    {
        Carbon::setTestNow(now()->addDays($days)->addHour());
    }

    private function progress(User $student, SyllabusModule $module): ?StudentProgress
    {
        return StudentProgress::where('student_id', $student->id)->where('module_id', $module->id)->first();
    }

    /** @param  list<int>  $rungs */
    private function unseen(User $student, SyllabusModule $module, array $rungs): int
    {
        $seen = array_flip($this->exposure->seenHashes($student->id));

        return $this->questions->forModule($module->id)->whereIn('difficulty', $rungs)
            ->reject(fn (PracticeQuestion $q): bool => isset($seen[$q->content_hash]))->count();
    }

    private function wrong(PracticeQuestion $question): int
    {
        return ((int) $question->correct_index + 1) % max(2, count($question->options ?? []));
    }

    /**
     * @param  Collection<int, PracticeQuestion>  $served
     * @return array<int, int>
     */
    private function rightAnswers(Collection $served): array
    {
        return $served->mapWithKeys(fn (PracticeQuestion $q): array => [$q->id => (int) $q->correct_index])->all();
    }

    /**
     * @param  Collection<int, PracticeQuestion>  $served
     * @return array<int, int>
     */
    private function difficultyCounts(Collection $served): array
    {
        return [1 => $served->where('difficulty', 1)->count(), 3 => $served->where('difficulty', 3)->count(), 5 => $served->where('difficulty', 5)->count()];
    }

    /** @param  array<int, int>  $counts */
    private function rungList(array $counts): string
    {
        return collect($counts)->map(fn (int $count, int $rung): string => $this->rungName($rung).' '.$count)->implode(', ');
    }

    private function rungName(int $rung): string
    {
        return match ($rung) {
            1 => 'Easy',
            3 => 'Medium',
            5 => 'Tricky',
            default => "D{$rung}",
        };
    }

    /** @param  Collection<int, PracticeQuestion>  $questions */
    private function ids(Collection $questions): string
    {
        $ids = $questions->pluck('id');

        return $ids->take(12)->implode(', ').($ids->count() > 12 ? ', …' : '');
    }

    private function step(string $journey, bool $ok, string $text): void
    {
        $this->journeys[$journey][] = ['ok' => $ok, 'text' => $text];
    }

    private function hasGap(string $key): bool
    {
        return collect($this->gaps)->contains('key', $key);
    }

    private function gap(string $key, string $detail): void
    {
        $requirement = LessonLoopTemplate::requirement($key);
        $this->gaps[] = [
            'key' => $key,
            'severity' => $requirement['severity'],
            'stage' => $requirement['stage'],
            'detail' => $detail,
            'fix' => $requirement['fix'],
        ];
    }
}

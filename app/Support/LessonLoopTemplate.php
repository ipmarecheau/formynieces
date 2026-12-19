<?php

declare(strict_types=1);

namespace App\Support;

use App\Livewire\ReteachWalk;
use App\Livewire\TutorialWalk;
use App\Livewire\WarmupWalk;
use App\Models\ReteachSession;
use App\Services\Practice\CompetencyCheck;
use App\Services\Practice\DailyMission;
use App\Services\Practice\StuckLadder;

/**
 * LessonLoopTemplate — what a level's content must hold for learning loop v2 to run without a dead end.
 *
 * One entry per thing the loop draws on, in the order a child meets it: the quick check, the lesson,
 * the worked examples, practice on each rung, clues, the re-teach and its typed proof, the warm-up after a
 * rest, the grown-up note, the day-2 re-check and two-week reviews, and the exam mix. Where the loop has
 * a constant for it, the number comes from that constant, so the template can't drift from the code.
 *
 * `blocker` — a child on this level reaches a screen with nothing to do, or is marked wrong when right.
 * `gap`     — the loop runs, but a step is weaker than designed (e.g. a recycled question, no clue).
 * `polish`  — below the authoring standard (lesson-authoring skill), not yet felt by a child.
 *
 * The lesson loop audit (`php artisan lessons:loop-audit`) checks each level against this by simulating
 * children through the real loop services — no AI — and writes one report per lesson.
 */
final class LessonLoopTemplate
{
    /** lesson-authoring skill §4: questions per difficulty a level should carry. */
    public const QUESTIONS_PER_RUNG = 15;

    /** lesson-authoring skill §2: same-rule practice items per interactive block. */
    public const PRACTICE_ITEMS_PER_BLOCK = 4;

    /** The re-teach re-asks a block this many times before leaving it in progress (LessonWalk). */
    public const REMEDIATION_CYCLES = 3;

    /** How many two-week reviews the Tricky bank should serve fresh, after the day-2 re-check. */
    public const FRESH_REVIEWS = 2;

    /** At least this share of a rung's questions should carry a misconception tag on a distractor (LL-09). */
    public const MISCONCEPTION_SHARE = 0.5;

    /** Interactive lesson block types (LessonWalk::INTERACTIVE_TYPES). */
    public const INTERACTIVE_TYPES = ['check', 'fillblank', 'markwords', 'matchpairs', 'ordersteps'];

    /**
     * The requirements, in loop order.
     *
     * @return list<array{key:string, stage:string, need:string, severity:string, fix:string}>
     */
    public static function requirements(): array
    {
        $check = CompetencyCheck::QUESTIONS_PER_DIFFICULTY;
        $recheck = CompetencyCheck::MAINTENANCE_QUESTIONS;
        $examples = TutorialWalk::EXAMPLE_COUNT;
        $warmup = WarmupWalk::QUESTIONS;
        $proofMax = ReteachWalk::PROOF_MAX_WORDS;
        $proofTarget = ReteachSession::PROOF_TARGET;
        $wheelspin = StuckLadder::WHEELSPIN_ANSWERS;
        $mix = DailyMission::MIX_SIZE;
        $perRung = self::QUESTIONS_PER_RUNG;
        $items = self::PRACTICE_ITEMS_PER_BLOCK;
        $cycles = self::REMEDIATION_CYCLES;
        $reviews = self::FRESH_REVIEWS;

        return [
            ['key' => 'check.questions', 'stage' => 'Quick check', 'severity' => 'blocker',
                'need' => "{$check} unseen questions at each of Easy, Medium and Tricky, so the six-question test-out can run.",
                'fix' => 'Add Easy (D1), Medium (D3) and Tricky (D5) questions to the bank.'],
            ['key' => 'lesson.published', 'stage' => 'Lesson', 'severity' => 'blocker',
                'need' => 'A published lesson, so the lesson → worked examples → practice gate has a first step.',
                'fix' => 'Author and publish the lesson (lesson-authoring skill).'],
            ['key' => 'lesson.answerable', 'stage' => 'Lesson', 'severity' => 'blocker',
                'need' => 'Every interactive block can be answered: a check has options and an answer inside them; a blank has ___ and an answer its own matcher accepts; mark-words has *targets*; match-pairs and order-steps have at least two items.',
                'fix' => 'Repair the named blocks.'],
            ['key' => 'lesson.blank', 'stage' => 'Lesson', 'severity' => 'gap',
                'need' => 'Every fill-in prompt marks its blank with ___ (three underscores), so the answer box sits inside the sentence.',
                'fix' => 'Replace the gap in the named prompts with ___ (e.g. "ach___ve", not "ach__ve").'],
            ['key' => 'lesson.interactive', 'stage' => 'Lesson', 'severity' => 'gap',
                'need' => 'At least two interactive blocks, so the lesson checks understanding and a re-teach has something to re-ask.',
                'fix' => 'Add check / fill-in / mark-words / match / order blocks.'],
            ['key' => 'lesson.explain', 'stage' => 'Lesson', 'severity' => 'polish',
                'need' => 'An `explain` on every check and blank, shown after a second miss with the answer.',
                'fix' => 'Add `explain` (one or two sentences) to the named blocks.'],
            ['key' => 'examples.fresh', 'stage' => 'Worked examples', 'severity' => 'gap',
                'need' => "{$examples} Easy questions for the worked examples, not already used by the quick check, so she meets {$examples} different examples.",
                'fix' => 'Add Easy (D1) questions.'],
            ['key' => 'examples.steps', 'stage' => 'Worked examples', 'severity' => 'gap',
                'need' => 'Each worked-example question has an explanation with steps (with no AI the steps come from the explanation), and at least one step before her guess.',
                'fix' => 'Write explanations as two or more short sentences ending with the answer.'],
            ['key' => 'practice.easy', 'stage' => 'Practice: Easy', 'severity' => 'blocker',
                'need' => 'Enough unseen Easy questions for a child to clear Easy (three in a row, with misses) without the rung running dry.',
                'fix' => "Add Easy (D1) questions — the standard is {$perRung}."],
            ['key' => 'practice.medium', 'stage' => 'Practice: Medium', 'severity' => 'blocker',
                'need' => "Enough unseen Medium questions to clear Medium, to reach the {$wheelspin}-answer wheel-spin cap while struggling, and to top up after a missed re-check.",
                'fix' => "Add Medium (D3) questions — the standard is {$perRung}."],
            ['key' => 'practice.tricky', 'stage' => 'Practice: Tricky', 'severity' => 'blocker',
                'need' => 'Enough unseen Tricky questions to clear Tricky (three first-try right in a row), and again after a top-up.',
                'fix' => "Add Tricky (D5) questions — the standard is {$perRung}."],
            ['key' => 'practice.standard', 'stage' => 'Practice', 'severity' => 'polish',
                'need' => "{$perRung} active questions on each rung (lesson-authoring skill §4).",
                'fix' => 'Top the bank up to the standard.'],
            ['key' => 'practice.explanations', 'stage' => 'Practice', 'severity' => 'gap',
                'need' => 'Every question has an explanation — it is all she sees after a second miss.',
                'fix' => 'Add explanations to the named questions.'],
            ['key' => 'practice.misconceptions', 'stage' => 'Practice', 'severity' => 'polish',
                'need' => 'At least half the questions tag a distractor with a misconception, so a miss gets a targeted correction (LL-09) and the grown-up note can name it.',
                'fix' => 'Tag distractors in distractor_notes.misconceptions with this level\'s misconception keys.'],
            ['key' => 'clue.available', 'stage' => 'Clues', 'severity' => 'gap',
                'need' => 'A clue for Easy and Medium misses: the question\'s own hint, or a lesson `rule` (LL-64/65).',
                'fix' => 'Add a `rule` to the lesson\'s interactive blocks (or hints to questions).'],
            ['key' => 'clue.fits', 'stage' => 'Clues', 'severity' => 'polish',
                'need' => 'The lesson rule picked as the clue shares words with the question — a clue that fits.',
                'fix' => 'Give each interactive block its own specific `rule`, using the words the questions use.'],
            ['key' => 'reteach.rule', 'stage' => 'Re-teach', 'severity' => 'gap',
                'need' => 'Every interactive block has a `rule` of three or more real words, which Smooth explains and the child says back (the no-AI judge needs its key words).',
                'fix' => 'Add a one-sentence `rule` to the named blocks.'],
            ['key' => 'reteach.items', 'stage' => 'Re-teach', 'severity' => 'gap',
                'need' => "At least {$cycles} same-rule `practiceItems` per interactive block (the re-teach re-asks up to {$cycles} times; the standard is {$items}).",
                'fix' => 'Add same-rule {prompt, answer} practiceItems to the named blocks.'],
            ['key' => 'reteach.proof', 'stage' => 'Re-teach', 'severity' => 'gap',
                'need' => "At least {$proofMax} answerable practice items across the lesson, so the typed proof ({$proofTarget} right, up to {$proofMax} words) never repeats a word — with none, the re-teach ends with no proof at all.",
                'fix' => 'Add practiceItems with a prompt and an answer the matcher accepts.'],
            ['key' => 'warmup.prerequisite', 'stage' => 'Warm-up after a rest', 'severity' => 'gap',
                'need' => "A prerequisite level with at least {$warmup} Easy/Medium questions, so the warm-up is a different way in, not this level's own Easy questions again.",
                'fix' => 'Link the level(s) this one builds on as prerequisites.'],
            ['key' => 'note.tip', 'stage' => 'Grown-up note', 'severity' => 'gap',
                'need' => 'A lesson rule for the two-minute tip in the stuck note to the grown-up.',
                'fix' => 'Add `rule`s to the lesson.'],
            ['key' => 'recheck.fresh', 'stage' => 'Day-2 re-check', 'severity' => 'gap',
                'need' => "{$recheck} Tricky questions she has not seen, left after the climb (and after a top-up), for each no-help re-check — a repeated question is not an unaided test.",
                'fix' => 'Add Tricky (D5) questions.'],
            ['key' => 'review.fresh', 'stage' => 'Two-week reviews', 'severity' => 'gap',
                'need' => "Fresh Tricky questions for at least {$reviews} two-week reviews after the re-check (otherwise reviews repeat questions she has answered).",
                'fix' => 'Add Tricky (D5) questions.'],
            ['key' => 'topup.fresh', 'stage' => 'Top-up after a missed re-check', 'severity' => 'blocker',
                'need' => 'Unseen Medium and Tricky questions left for the top-up climb and the next re-check.',
                'fix' => 'Add Medium (D3) and Tricky (D5) questions.'],
            ['key' => 'mix.supply', 'stage' => 'Exam mix', 'severity' => 'polish',
                'need' => "Unseen Medium/Tricky questions left after mastery, so the level can feed the daily exam mix ({$mix} a day across levels).",
                'fix' => 'Add Medium and Tricky questions.'],
        ];
    }

    /** @return array{key:string, stage:string, need:string, severity:string, fix:string} */
    public static function requirement(string $key): array
    {
        foreach (self::requirements() as $requirement) {
            if ($requirement['key'] === $key) {
                return $requirement;
            }
        }

        throw new \InvalidArgumentException("Unknown lesson loop requirement [{$key}].");
    }
}

<?php

declare(strict_types=1);

namespace App\Services\PastPapers;

use App\Models\PastPaperQuestionVersion;
use App\Services\LlmBudget;
use App\Services\LlmService;

/**
 * PB-17..19 — "Show me how": a step-by-step walk through one exact version of a real SEA question.
 *
 * The steps are written by the LLM from the question's own stored logic — the repo's render()
 * source, this version's numbers, its stored answer and worked solution — and are only kept if the
 * final answer they reach passes the same marker that marks the child (PB-18). The LLM explains;
 * it never decides the answer. Verified steps are stored on the version, so each version is
 * generated at most once. Anything unverifiable falls back to the stored worked solution.
 */
class SeaGuidedSolution
{
    public const MAX_STEPS = 6;

    /** Answer types a step walk can be verified for. */
    private const VERIFIABLE = ['number', 'mixed_number', 'text', 'unordered_pair', 'multi_field'];

    /** Tries at writing a walk that checks out, before falling back to the worked solution. */
    private const ATTEMPTS = 2;

    /** The render source is long for some diagram questions; the logic sits near the end. */
    private const SOURCE_LIMIT = 7000;

    public function __construct(
        private LlmService $llm,
        private LlmBudget $budget,
        private SeaAnswerMarker $marker,
    ) {}

    /**
     * @return array{mode: string, steps?: list<array<string, string>>, solution_html: string, answer: string}
     */
    public function stepsFor(PastPaperQuestionVersion $version, int $studentId): array
    {
        $question = $version->question;
        $base = [
            'solution_html' => $version->solution_html,
            'answer' => $this->marker->display($question->answer_type, $version->answer, $version->sample_text, $question->answer_meta ?? []),
        ];

        if ($version->steps_status === PastPaperQuestionVersion::STEPS_VERIFIED && $version->solution_steps) {
            return ['mode' => 'steps', 'steps' => $version->solution_steps] + $base;
        }
        if ($version->steps_status === PastPaperQuestionVersion::STEPS_FAILED
            || ! in_array($question->answer_type, self::VERIFIABLE, true)
            || ! $this->budget->canSpend($studentId)) {
            return ['mode' => 'solution'] + $base;
        }

        $steps = $this->generate($version, $studentId);
        $version->update($steps === null
            ? ['steps_status' => PastPaperQuestionVersion::STEPS_FAILED]
            : ['solution_steps' => $steps, 'steps_status' => PastPaperQuestionVersion::STEPS_VERIFIED]);

        return $steps === null ? ['mode' => 'solution'] + $base : ['mode' => 'steps', 'steps' => $steps] + $base;
    }

    /**
     * PB-19: her answer to one step. A right answer is confirmed without the LLM; a wrong one gets a
     * short Socratic nudge about THIS step only, while her AI allowance lasts — then just the hint.
     *
     * @return array{correct: bool, reply: string, ai: bool}
     */
    public function reply(PastPaperQuestionVersion $version, int $stepIndex, string $message, int $studentId): array
    {
        $steps = $version->steps_status === PastPaperQuestionVersion::STEPS_VERIFIED ? ($version->solution_steps ?? []) : [];
        $step = $steps[$stepIndex] ?? null;
        abort_if($step === null, 404);

        if ($this->stepMatches($message, (string) $step['value'])) {
            return ['correct' => true, 'reply' => 'Yes! '.$step['working'], 'ai' => false];
        }
        if (! $this->budget->canSpend($studentId)) {
            return ['correct' => false, 'reply' => 'Hint: '.$step['hint'], 'ai' => false];
        }

        $reply = trim($this->llm->chat([
            ['role' => 'system', 'content' => "You are Smooth, a kind sea-turtle maths tutor for an 11-year-old in Trinidad and Tobago preparing for the SEA exam.\n"
                ."You are helping with ONE step of a worked solution. Never give the step's answer and never mention any later step.\n"
                ."Reply in at most two short, warm sentences that help her find her own mistake.\n"
                ."Step: {$step['title']}\nQuestion asked: {$step['ask']}\nCorrect working (secret): {$step['working']}\nCorrect value (secret): {$step['value']}"],
            ['role' => 'user', 'content' => "My answer: {$message}"],
        ], 160, $studentId));

        if ($reply === '' || str_starts_with($reply, "I'm unable to generate")) {
            $reply = 'Hint: '.$step['hint'];
        }

        return ['correct' => false, 'reply' => $reply, 'ai' => true];
    }

    /** @return list<array<string, string>>|null verified steps, or null when they don't check out */
    private function generate(PastPaperQuestionVersion $version, int $studentId): ?array
    {
        $question = $version->question;
        $answer = $this->marker->display($question->answer_type, $version->answer, $version->sample_text, $question->answer_meta ?? []);
        $source = (string) $question->render_source;
        if (mb_strlen($source) > self::SOURCE_LIMIT) {
            $source = '…'.mb_substr($source, -self::SOURCE_LIMIT);
        }

        $system = "You turn a verified SEA (Trinidad and Tobago) maths solution into a short step-by-step walk for an 11-year-old.\n"
            .'The correct answer is given and is final: never change it. Use the program code only to understand how the answer is worked out.'
            .' Follow the method of the worked solution, the plain school method a teacher would show: no estimating or rounding tricks unless the question asks for them.'
            .' Write 2 to '.self::MAX_STEPS.' small steps. Each step asks her one question whose answer is a single number or short word.'
            .' Every calculation in "working" must be exactly right. The LAST step\'s value must be the final answer itself.'
            ."\nReturn JSON: {\"steps\":[{\"title\":\"...\",\"ask\":\"...\",\"hint\":\"...\",\"working\":\"...\",\"value\":\"...\"}],\"final_answer\":ANSWER}"
            ."\nANSWER shape: ".$this->answerShape($question->answer_type, $question->answer_meta ?? []);
        $user = 'Question: '.$this->plain($version->prompt_html.' '.$this->diagramText($version->diagram_html))
            ."\nThis version's numbers (the program's input): ".json_encode($version->params)
            ."\nProgram that draws the question and computes the answer:\n".$source
            ."\nCorrect answer: {$answer}"
            ."\nWorked solution: ".$this->plain($version->solution_html);

        for ($try = 1; $try <= self::ATTEMPTS; $try++) {
            $steps = $this->verified($this->llm->completeJson($system, $user, 1400, $studentId), $version);
            if ($steps !== null) {
                return $steps;
            }
        }

        return null;
    }

    /** @param array<string, mixed> $json */
    private function verified(array $json, PastPaperQuestionVersion $version): ?array
    {
        $question = $version->question;
        $steps = $json['steps'] ?? null;
        if (! is_array($steps) || count($steps) < 1 || count($steps) > self::MAX_STEPS || ! array_key_exists('final_answer', $json)) {
            return null;
        }

        $clean = [];
        foreach ($steps as $step) {
            if (! is_array($step) || ! isset($step['title'], $step['ask'], $step['working'], $step['value'])) {
                return null;
            }
            if (! $this->arithmeticHolds((string) $step['working'])) {
                return null;
            }
            $clean[] = [
                'title' => $this->plain((string) $step['title']),
                'ask' => $this->plain((string) $step['ask']),
                'hint' => $this->plain((string) ($step['hint'] ?? $step['working'])),
                'working' => $this->plain((string) $step['working']),
                'value' => $this->plain(is_scalar($step['value']) ? (string) $step['value'] : json_encode($step['value'])),
            ];
        }

        $final = $json['final_answer'];
        $type = $question->answer_type;
        $meta = $question->answer_meta ?? [];
        if ($this->marker->isCorrect($type, is_scalar($final) ? (string) $final : $final, $version->answer, $meta) !== true) {
            return null;
        }
        // A sound walk that stops one step short of the answer gets a closing step, not a rejection:
        // the final answer itself has just passed the marker.
        if (in_array($type, ['number', 'mixed_number', 'text'], true)
            && $this->marker->isCorrect($type, end($clean)['value'], $version->answer, $meta) !== true) {
            if (count($clean) >= self::MAX_STEPS) {
                return null;
            }
            $answer = $this->marker->display($type, $version->answer, $version->sample_text, $meta);
            $clean[] = [
                'title' => 'Put it together',
                'ask' => 'So what is the answer to the question?',
                'hint' => 'Use what you worked out in the steps above.',
                'working' => "The answer is {$answer}.",
                'value' => is_scalar($final) ? (string) $final : $answer,
            ];
        }

        return $clean;
    }

    /**
     * Every whole-number or decimal sum written in a step's working ("420 - 390 = 30", "7 × 6 = 42")
     * must be right: a walk with a wrong calculation in it is thrown away, even if it ends on the
     * right answer. Sums that touch a fraction or mixed number ("2 3/4 - 1 1/2 = 1 1/4") are skipped.
     */
    private function arithmeticHolds(string $working): bool
    {
        $text = str_replace(['−', '–', '×', '÷', ','], ['-', '-', '*', '/', ''], $this->plain($working));
        $text = (string) preg_replace('/(?<=\d) (?=\d{3}\b)/', '', $text);
        preg_match_all('~(?<![\d.])(?<![-+*/x])(?<![-+*/x] )(?<!\d )(\d+(?:\.\d+)?)\s*([-+*/x])\s*(\d+(?:\.\d+)?)(?!\s*(?:\d+\s*)?/)\s*=\s*(\d+(?:\.\d+)?)(?!\s*[-+*/x]\s*\d)(?!\s*(?:\d+\s*)?/)~i', $text, $sums, PREG_SET_ORDER);

        foreach ($sums as [, $a, $op, $b, $c]) {
            $result = match (strtolower($op)) {
                '+' => $a + $b,
                '-' => $a - $b,
                '*', 'x' => $a * $b,
                '/' => (float) $b === 0.0 ? null : $a / $b,
            };
            if ($result !== null && abs($result - (float) $c) > 1e-6) {
                return false;
            }
        }

        return true;
    }

    private function stepMatches(string $given, string $value): bool
    {
        $a = SeaAnswerMarker::parseMixed($given);
        $b = SeaAnswerMarker::parseMixed($value);
        if ($a !== null && $b !== null) {
            return abs($a - $b) < 1e-3;
        }

        $norm = fn (string $s): string => trim((string) preg_replace('/[^a-z0-9.\/ ]/', '', mb_strtolower($s)));

        return $norm($given) !== '' && $norm($given) === $norm($value);
    }

    /** @param array<string, mixed> $meta */
    private function answerShape(string $type, array $meta): string
    {
        return match ($type) {
            'number' => 'a number',
            'mixed_number' => 'a string like "7 4/5" or "3/5"',
            'text' => 'a short string',
            'unordered_pair' => 'a JSON array of the two answers, e.g. ["A","C"]',
            'multi_field' => 'a JSON object with keys '.implode(', ', array_map(fn ($f) => '"'.$f['key'].'"', $meta['fields'] ?? [])).' — numbers as numbers, fractions as strings, an open explanation as any short string',
            default => 'the answer',
        };
    }

    /** Labels and numbers inside a diagram, so the LLM can "see" it. */
    private function diagramText(string $svg): string
    {
        preg_match_all('~<text\b[^>]*>(.*?)</text>~s', $svg, $m);

        return $m[1] === [] ? '' : 'Diagram labels: '.implode(', ', array_map(fn ($t) => $this->plain($t), array_slice($m[1], 0, 40)));
    }

    private function plain(string $html): string
    {
        $text = html_entity_decode(strip_tags(str_replace(['</p>', '<br>', '<br/>', '</li>'], ' ', $html)), ENT_QUOTES | ENT_HTML5);

        return trim((string) preg_replace('/\s+/u', ' ', $text));
    }
}

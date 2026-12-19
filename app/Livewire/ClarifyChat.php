<?php

namespace App\Livewire;

use App\Models\Lesson;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Services\LearningProfile;
use App\Services\LlmBudget;
use App\Services\LlmService;
use App\Services\Practice\Remediation;
use App\Services\Safety\ChildSafetyModerator;
use App\Support\AnswerMatcher;
use App\Support\FeelingsCheck;
use App\Support\SaybackJudge;
use Livewire\Attributes\Locked;
use Livewire\Attributes\On;
use Livewire\Component;

/**
 * ClarifyChat (LE-04) — the Socratic tutor beside the lesson, and the driver of a re-teach's
 * structured remediation (LL-15).
 *
 * Outside a re-teach it answers questions about THIS lesson only, grounded + profile-tailored +
 * child-safety screened, never handing over answers. Inside a re-teach it is STRUCTURED: when the
 * lesson pauses on a miss it asks one same-rule word, explains the rule and asks her to say it back,
 * then hands the baton back. Learning loop audit: the end-of-lesson chat review was dropped — the
 * typed proof that follows tests the same items (LL-33). History is ephemeral (component state).
 */
class ClarifyChat extends Component
{
    #[Locked]
    public int $moduleId;

    public string $topic = '';

    public string $subject = '';

    /** @var array<int,array{role:string,content:string}> */
    public array $messages = [];

    public string $draft = '';

    public bool $thinking = false;

    /** True while this lesson is the relearn stage of a re-teach — the chat is structured, not free. */
    public bool $reteach = false;

    /** Which structured flow is driving: 'dormant' | 'remediation'. */
    public string $reteachMode = 'dormant';

    /** Remediation step: 'check' (type the same-rule word) | 'sayback' (say the rule in her own words). */
    public string $remStep = 'check';

    /** The rule this remediation is about (from the failed lesson block — LL-24). */
    public string $remRule = '';

    /** @var array{prompt:string,answer:string} The same-rule word she is asked to type this cycle. */
    public array $remItem = [];

    /** How many unclear "say it back" tries so far — after a few, Smooth accepts so she is never stuck. */
    public int $remSaybackTries = 0;

    private const UNSAFE_INPUT_REPLY = "Let's keep our chat about the lesson 🐢 — which part can I help explain?";

    private const UNSAFE_OUTPUT_REPLY = 'Hmm, let me put that a better way — try asking me about a specific step in the lesson!';

    private const OVER_BUDGET_REPLY = "Smooth's chat is taking a little rest for now — keep going with the lesson and practice, you've got this! 🌊";

    /** Tappable starter prompts shown before she's asked anything (non-re-teach only). */
    public const STARTERS = ['Explain this simply', 'Give me an example', 'Quiz me on this'];

    public function mount(int $moduleId): void
    {
        $module = SyllabusModule::findOrFail($moduleId);
        $this->moduleId = $module->id;
        $this->topic = $module->topic;
        $this->subject = (string) $module->subject;
        $this->reteach = app(Remediation::class)->activeSession(auth()->id(), $module->id) !== null;
    }

    /** A tapped starter chip — fill the draft and send it. */
    public function ask(string $prompt): void
    {
        $this->draft = $prompt;
        $this->send();
    }

    /** Triggered from the lesson (e.g. "ask for more worked examples") via a Livewire event. */
    #[On('ask-smooth')]
    public function askSmooth(string $prompt): void
    {
        $this->ask($prompt);
    }

    // -------------------------------------------------------- re-teach: structured remediation (C)

    /**
     * The lesson paused on a miss and handed us the baton with the failed block's RULE + a same-rule word
     * (LL-24). We test that word; on a miss we explain the rule and ask her to say it back (LL-25).
     *
     * @param  array{prompt?:string, answer?:string}  $item
     */
    #[On('reteach-miss')]
    public function startRemediation(string $rule, array $item, string $reveal = ''): void
    {
        $this->remRule = $rule;
        $this->remItem = ['prompt' => (string) ($item['prompt'] ?? ''), 'answer' => (string) ($item['answer'] ?? '')];
        $this->remStep = 'check';
        $this->remSaybackTries = 0;
        $this->reteachMode = 'remediation';
        $this->reply($reveal !== ''
            ? "The answer was “{$reveal}”. Let's try another one together 🐢"
            : "Let's work this one out together 🐢");
    }

    /** Grade her typed same-rule answer (LL-24): right → back to the lesson; wrong → explain + say-it-back (LL-25). */
    private function handleRemediationInput(string $typed): void
    {
        if ($this->remStep === 'check') {
            // LL-34: marked fairly — "6,000" = "6000", "2 x 6" for "2 x ___", stray full stops ignored.
            if (AnswerMatcher::matches($typed, (string) ($this->remItem['answer'] ?? ''), (string) ($this->remItem['prompt'] ?? ''))) {
                $this->reply("Yes! 🎉 That's it.");
                $this->finishRemediation();

                return;
            }
            // With no authored rule to teach, don't promise one or ask her to
            // restate nothing — reveal the answer kindly and return to the lesson.
            if (trim($this->remRule) === '') {
                $answer = (string) ($this->remItem['answer'] ?? '');
                $this->reply($answer !== ''
                    ? "Not quite — the answer is “{$answer}”. Let's keep going 🐢"
                    : "Not quite — let's keep going and we'll come back to it 🐢");
                $this->finishRemediation();

                return;
            }

            $this->reply('Not quite — here\'s the rule 🐢');
            $this->reply($this->remRule);
            $this->remStep = 'sayback';
            $this->reply('Now say that rule back to me in your own words. 🐢');

            return;
        }

        // 'sayback' — she restates the rule. Key-mashing, one word or "idk" never pass and never reach
        // the AI (LL-51); a fair answer is judged by the AI when it can be, else by its key words (LL-50).
        $studentId = auth()->id();
        $flagged = false;
        if (! SaybackJudge::isGibberish($typed)) {
            $safety = app(ChildSafetyModerator::class)->moderate($typed, $studentId);
            // A real "unsafe" verdict is withheld as always. "Blocked" only means the checker couldn't
            // be reached (e.g. no budget): her words go no further than the local key-word check, so
            // carry on rather than loop her on "keep our chat about the lesson" (LL-50).
            $flagged = ! $safety->safe && ! $safety->unavailable();
            if ($flagged) {
                // #17: a withheld reply still counts as a try, so flagged input can never loop her.
                $this->reply(self::UNSAFE_INPUT_REPLY);
            } elseif ($this->saybackIsCloseEnough($typed, $this->remRule, aiAllowed: $safety->safe)) {
                $this->reply("That's it — you've got the rule! 🎉");
                $this->finishRemediation();

                return;
            }
        }

        $this->remSaybackTries++;
        if ($this->remSaybackTries >= 3) {
            $this->reply("No worries — the rule is: {$this->remRule} Let's try the question again. 🐢");
            $this->recordUnconfirmedSayback();
            $this->finishRemediation();

            return;
        }
        if ($flagged) {
            return;
        }
        // LL-43: never praise an answer that isn't close — give her a start to build on instead.
        $this->reply("Let's try once more — here's a start: “{$this->ruleOpening()}…” Finish it in your own words. 🌱");
    }

    /**
     * F7: three say-backs that never showed the rule ("idk", key-mashing) let her carry on, but it is
     * recorded as accepted without understanding on the re-teach, and counts as a help round — so if she
     * gets stuck again the stuck ladder moves on (a rest and a different way in), not round in a circle.
     */
    private function recordUnconfirmedSayback(): void
    {
        $studentId = (int) auth()->id();
        app(Remediation::class)->activeSession($studentId, $this->moduleId)?->increment('sayback_unconfirmed');

        StudentProgress::where('student_id', $studentId)->where('module_id', $this->moduleId)->increment('help_rounds');
    }

    /** The first few words of the rule, as a sentence starter for say-it-back (LL-43). */
    private function ruleOpening(): string
    {
        $words = preg_split('/\s+/', trim($this->remRule)) ?: [];

        return implode(' ', array_slice($words, 0, max(3, min(6, intdiv(count($words), 2)))));
    }

    /** Remediation step done — hand the lesson back to re-ask the SAME block (LL-15/26). */
    private function finishRemediation(): void
    {
        $this->reteachMode = 'dormant';
        $this->remStep = 'check';
        $this->remRule = '';
        $this->remItem = [];
        $this->remSaybackTries = 0;
        $this->dispatch('remediation-return');
    }

    /**
     * Whether her restated rule captures the main idea. The AI judges when budget allows and it answers;
     * otherwise her answer must reuse enough of the rule's key words (LL-50) — never a blind pass.
     */
    private function saybackIsCloseEnough(string $said, string $rule, bool $aiAllowed = true): bool
    {
        $studentId = auth()->id();
        if (! $aiAllowed || ! app(LlmBudget::class)->canSpend($studentId, false)) {
            return SaybackJudge::coversRule($said, $rule);
        }

        // LL-43: the judge is told the real subject — it used to call every rule "a spelling rule".
        $subject = $this->subject !== '' ? $this->subject : 'school';
        $result = app(LlmService::class)->completeJson(
            "You judge whether a 10-year-old restated a {$subject} rule closely enough. An answer like \"dunno\", \"idk\" or one unrelated to the rule is NOT a match. Respond ONLY as JSON: {\"match\": true} or {\"match\": false}.",
            "The rule: \"{$rule}\"\nThe child said: \"{$said}\"\nDoes the child's answer capture the rule's main idea (different wording and small mistakes are fine)?",
            maxTokens: 40,
            studentId: $studentId,
            essential: false,
        );

        if (! array_key_exists('match', $result)) {
            return SaybackJudge::coversRule($said, $rule);   // no verdict (unreachable): judge locally
        }

        return $result['match'] === true;
    }

    // ---------------------------------------------------------------------- free chat (LE-04)

    public function send(): void
    {
        $question = trim($this->draft);
        if ($question === '') {
            return;
        }

        $studentId = auth()->id();
        $this->messages[] = ['role' => 'user', 'content' => $question];
        $this->draft = '';

        // F11: a child who says she is sad, scared or hurt gets the feeling answered first — never a
        // steer back to maths, and never dependent on AI budget. It doesn't use up a say-back try.
        if (FeelingsCheck::soundsUpset($question)) {
            $this->reply(FeelingsCheck::REPLY);

            return;
        }

        // In a re-teach, typing IS the remediation input while a step waits for her answer (LL-15/24/25);
        // otherwise she can ask Smooth about the lesson like anywhere else (LL-53).
        if ($this->reteachMode === 'remediation') {
            $this->handleRemediationInput($question);

            return;
        }
        // Discretionary + budget-gated (AG-02): no budget → a kind rest message, no calls.
        if (! app(LlmBudget::class)->canSpend($studentId, false)) {
            $this->reply(self::OVER_BUDGET_REPLY);

            return;
        }

        $moderator = app(ChildSafetyModerator::class);

        // AG-12: screen the child's message BEFORE it reaches the tutor.
        if (! $moderator->moderate($question, $studentId)->safe) {
            $this->reply(self::UNSAFE_INPUT_REPLY);

            return;
        }

        $answer = app(LlmService::class)->chat(
            $this->conversation($question),
            maxTokens: 400,
            studentId: $studentId,
            essential: false,
        );

        // AG-13: screen the tutor's reply BEFORE it is shown.
        if (! $moderator->moderate($answer, $studentId)->safe) {
            $this->reply(self::UNSAFE_OUTPUT_REPLY);

            return;
        }

        $this->reply($answer);
    }

    private function reply(string $content): void
    {
        // Never emit an empty bubble (e.g. a lesson block with no authored rule).
        if (trim($content) === '') {
            return;
        }

        $this->messages[] = ['role' => 'assistant', 'content' => $content];

        // Nudge the UI to glow so she notices Smooth spoke and replies.
        $this->dispatch('smooth-spoke');
    }

    /**
     * The grounded, Socratic, profile-tailored prompt + the running history.
     *
     * @return array<int,array{role:string,content:string}>
     */
    private function conversation(string $question): array
    {
        $lesson = Lesson::where('module_id', $this->moduleId)->where('is_published', true)->first();
        $lessonText = collect($lesson?->blocks ?? [])
            ->pluck('content')
            ->filter()
            ->implode("\n");

        $profile = app(LearningProfile::class)->promptContext(auth()->user());

        $system = 'You are Smooth, a warm sea-turtle tutor helping a 10-to-11-year-old with the '
            ."Trinidad & Tobago SEA exam. You are helping ONLY with this lesson:\n"
            ."Topic: {$this->topic}\nLesson:\n{$lessonText}\n\n"
            .'Teach Socratically: give a small hint or a guiding question first to make her think, '
            .'then confirm once she is close. Keep every reply to 1–2 SHORT sentences, very simple '
            .'words a 10-year-old knows, warm, with one emoji. NEVER give away the answer to a '
            .'practice question. If she says she feels sad, scared, worried, lonely or hurt, or that someone is '
            .'hurting her, do NOT steer back to the lesson: answer the feeling warmly first, tell her to talk to a '
            .'grown-up she trusts (a parent, guardian or teacher), and say the lesson will wait for her. '
            .'If she asks about anything else outside this lesson, gently steer back to it. '
            .($profile !== '' ? "About her: {$profile}" : '');

        $history = [['role' => 'system', 'content' => $system]];
        foreach ($this->messages as $message) {
            $history[] = $message;
        }

        return $history;
    }

    public function render()
    {
        return view('livewire.clarify-chat');
    }
}

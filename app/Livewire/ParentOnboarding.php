<?php

namespace App\Livewire;

use App\Models\GuardianProfile;
use App\Models\User;
use App\Services\Guardian\ChildIntake;
use App\Services\Onboarding\ChildSignup;
use App\Services\Onboarding\GuardianChildCreator;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Attributes\Url;
use Livewire\Component;

/**
 * PW-02..09 — the parent onboarding wizard: Smooth asks one question per screen, and every answer is
 * saved as it is given, so a parent can stop and pick up where they left off.
 *
 * A brand-new parent: who they are, their children (first name + Standard each — the login is made
 * there and then), then optional goals, worries, study rhythm and how to stay in the loop; Smooth
 * sums up the plan and the child's login comes last. A parent who had a child before the wizard
 * existed gets a short catch-up instead (who they are, goals, updates), never forced. Strand weak
 * areas are never asked here — they come later, only from the placement check's reconciliation.
 */
#[Layout('components.layouts.parent-setup')]
class ParentOnboarding extends Component
{
    /** The screens nobody can skip. Everything else has a "Skip" link. */
    public const REQUIRED = ['name', 'who', 'count', 'child'];

    public const MAX_CHILDREN = 3;

    /** @var array<string, string> */
    public const GOALS = [
        'sea_result' => 'A strong SEA result / school of choice',
        'maths' => 'Catch up in Maths',
        'reading_writing' => 'Reading & writing',
        'confidence' => 'Confidence & less exam stress',
        'habit' => 'A steady daily habit',
        'holidays' => 'Keep sharp over holidays',
    ];

    /** @var array<string, string> */
    public const WORRIES = [
        'sea_anxiety' => 'Worries about the SEA exam',
        'maths' => 'Finds Maths a struggle',
        'english' => 'Finds English or writing a struggle',
        'focus' => 'Finds it hard to sit and study',
        'screens' => 'Spends a lot of time on screens',
    ];

    /** @var array<string, string> */
    public const WORRY_ANSWERS = ['yes' => 'Yes', 'sometimes' => 'Sometimes', 'no' => 'No'];

    /** @var array<string, array{label: string, reminder: ?string}> */
    public const STUDY_WINDOWS = [
        'after_school' => ['label' => 'After school', 'reminder' => '15:30'],
        'evening' => ['label' => 'In the evening', 'reminder' => '18:30'],
        'weekend_mornings' => ['label' => 'Weekend mornings', 'reminder' => '09:00'],
        'varies' => ['label' => 'It varies', 'reminder' => null],
    ];

    public const STUDY_MINUTES = [15, 20, 30, 45];

    /** @var array<string, string> */
    public const DEVICES = [
        'own' => 'Their own phone or tablet',
        'shared' => 'A shared family phone or tablet',
        'computer' => 'A computer',
    ];

    /** @var array<string, string> */
    public const PRONOUNS = ['she' => 'She', 'he' => 'He', 'name' => 'Just their name'];

    #[Url(as: 'step', history: true)]
    public string $stage = 'name';

    #[Locked]
    public string $furthest = 'name';

    /** The short catch-up for a parent who had a child before the wizard. */
    #[Locked]
    public bool $catchUp = false;

    public string $parentName = '';

    public string $salutation = '';

    public ?string $relationship = null;

    public string $relationshipOther = '';

    /** H1: set only by chooseCount on the server — never by the client. */
    #[Locked]
    public int $childCount = 1;

    public string $childName = '';

    public ?int $childStandard = null;

    public ?string $childPronoun = null;

    /** @var array<int, string> */
    public array $goals = [];

    /** @var array<string, string> */
    public array $worries = [];

    public ?string $studyWindow = 'after_school';

    public int $studyMinutes = 20;

    public ?string $device = null;

    /** @var array<int, string> */
    public array $channels = ['email'];

    public string $phone = '';

    public string $frequency = GuardianProfile::DIGEST_DEFAULT;

    public string $quietStart = '';

    public string $quietEnd = '';

    /** Smooth's reaction to the last answer, shown on the next screen. */
    public string $reaction = '';

    public function mount()
    {
        $guardian = auth()->user();

        if (! $guardian->isGuardian()) {
            return redirect()->route('dashboard');
        }

        if ($guardian->needsPhoneVerification()) {
            return redirect()->route('verification.notice');
        }

        $profile = $guardian->guardianProfile;

        // A parent with a child but no profile (or one opened by the catch-up) gets the short version.
        $this->catchUp = ($profile === null && $guardian->students()->exists())
            || ($profile !== null && $profile->hasAnswered('catchup'));

        if ($profile === null) {
            $profile = $guardian->guardianProfile()->create([
                'answered' => $this->catchUp ? ['catchup'] : [],
                // Catch-up parents are already set up — the catch-up never holds them.
                'onboarded_at' => $this->catchUp ? now() : null,
            ]);
            $guardian->setRelation('guardianProfile', $profile);
        }

        $this->parentName = $guardian->hasPlaceholderName() ? '' : explode(' ', trim((string) $guardian->name))[0];
        $this->salutation = (string) $profile->salutation;
        $this->relationship = $profile->relationship;
        $this->relationshipOther = (string) $profile->relationship_other;
        $this->childCount = min(self::MAX_CHILDREN, max(1, (int) ($profile->children_planned ?? 1), $this->children()->count()));
        $this->channels = array_values(array_intersect(GuardianProfile::currentChannels($guardian), array_keys(GuardianProfile::offeredChannels())));
        $this->frequency = $profile->frequency();
        $this->phone = (string) $guardian->phone;
        // H2: an existing parent's quiet hours are shown as they are (blank = none); a new parent is
        // offered 21:00–07:00, which they see before saving.
        $this->quietStart = (string) ($guardian->quiet_hours_start ?? ($this->catchUp ? '' : '21:00'));
        $this->quietEnd = (string) ($guardian->quiet_hours_end ?? ($this->catchUp ? '' : '07:00'));

        $stages = $this->stages();
        $this->furthest = in_array($profile->onboarding_furthest, $stages, true) ? $profile->onboarding_furthest : $stages[0];

        // Resume where they left off, unless the address names a step they have reached.
        if (request()->query('step') === null) {
            $this->stage = $this->furthest;
        }

        $this->clampStage();
        $this->loadStage();
    }

    /** @return array<int, string> */
    public function stages(): array
    {
        $children = $this->catchUp ? max(1, $this->children()->count()) : max(1, min(self::MAX_CHILDREN, $this->childCount));

        if ($this->catchUp) {
            $stages = ['who'];
            for ($i = 0; $i < $children; $i++) {
                $stages[] = "goals-{$i}";
            }

            return [...$stages, 'updates'];
        }

        $stages = ['name', 'who', 'count'];
        for ($i = 0; $i < $children; $i++) {
            array_push($stages, "child-{$i}", "goals-{$i}", "worries-{$i}");
        }

        return [...$stages, 'rhythm', 'updates', 'plan', 'login'];
    }

    /** "goals-1" → "goals"; "name" → "name". */
    public function kind(?string $stage = null): string
    {
        return explode('-', $stage ?? $this->stage)[0];
    }

    /** The child a per-child screen is about (0-based), else null. */
    public function childIndex(?string $stage = null): ?int
    {
        $parts = explode('-', $stage ?? $this->stage);

        return isset($parts[1]) ? (int) $parts[1] : null;
    }

    public function isSkippable(): bool
    {
        return ! in_array($this->kind(), self::REQUIRED, true) && ! in_array($this->stage, ['plan', 'login'], true);
    }

    /** How far along the progress boat has sailed (0–100). */
    public function progress(): int
    {
        $stages = $this->stages();
        $at = (int) array_search($this->stage, $stages, true);

        return (int) round($at / max(1, count($stages) - 1) * 100);
    }

    /** The children this guardian has, oldest account first — the order of the wizard's child screens. */
    public function children()
    {
        return auth()->user()->students()->orderBy('id')->get();
    }

    public function child(?int $index = null): ?User
    {
        return $this->children()->values()->get($index ?? (int) $this->childIndex());
    }

    /** The child's first name for a sentence. */
    public function childFirst(?int $index = null): string
    {
        $child = $this->child($index);

        return $child ? explode(' ', trim((string) $child->name))[0] : 'your child';
    }

    public function saveName(): void
    {
        if (! $this->at('name')) {
            return;
        }

        $this->parentName = trim($this->parentName);
        $this->salutation = trim($this->salutation);
        $this->validate([
            'parentName' => ['required', 'string', 'max:60'],
            'salutation' => ['nullable', 'string', 'max:60'],
        ], ['parentName.required' => 'What should we call you?'], ['parentName' => 'name']);

        $guardian = auth()->user();
        $words = preg_split('/\s+/', trim((string) $guardian->name), -1, PREG_SPLIT_NO_EMPTY) ?: [];
        if ($guardian->hasPlaceholderName() || $words === []) {
            $guardian->forceFill(['name' => $this->parentName])->save();
        } elseif (! str_contains($this->parentName, ' ') && $words[0] !== $this->parentName) {
            // L3: a new first name keeps the surname ("Maria Thomas" → "Mia Thomas").
            $words[0] = $this->parentName;
            $guardian->forceFill(['name' => implode(' ', $words)])->save();
        } elseif (str_contains($this->parentName, ' ') && implode(' ', $words) !== $this->parentName) {
            $guardian->forceFill(['name' => $this->parentName])->save();
        }

        $this->profile()->update(['salutation' => $this->salutation !== '' ? $this->salutation : null]);
        $this->advance("Lovely to meet you, {$this->displayName()}!");
    }

    public function chooseRelationship(string $relationship): void
    {
        if (array_key_exists($relationship, GuardianProfile::RELATIONSHIPS)) {
            $this->relationship = $relationship;
        }
    }

    public function saveRelationship(): void
    {
        if (! $this->at('who')) {
            return;
        }

        $this->relationshipOther = trim($this->relationshipOther);
        $this->validate([
            'relationship' => ['required', Rule::in(array_keys(GuardianProfile::RELATIONSHIPS))],
            'relationshipOther' => [Rule::requiredIf($this->relationship === 'other'), 'nullable', 'string', 'max:60'],
        ], [
            'relationship.required' => 'Pick the one that fits best.',
            'relationshipOther.required' => 'Tell us in a word or two.',
        ]);

        $profile = $this->profile();
        $profile->relationship = $this->relationship;
        $profile->relationship_other = $this->relationship === 'other' ? $this->relationshipOther : null;
        $profile->markAnswered('who');
        $profile->save();

        $this->advance('Thank you — that helps me write to you the right way.');
    }

    public function chooseCount(int $count): void
    {
        if (! $this->at('count') || $count < 1 || $count > self::MAX_CHILDREN) {
            return;
        }

        // Children already added stay; the count can only grow past them.
        $this->childCount = min(self::MAX_CHILDREN, max($count, $this->children()->count()));
        $this->profile()->update(['children_planned' => $this->childCount]);
        $this->advance($this->childCount === 1 ? 'One sailor — let us get them ready.' : "{$this->childCount} sailors — we will set each one up in turn.");
    }

    public function chooseStandard(int $standard): void
    {
        if (array_key_exists($standard, VoyageOnboarding::CLASSES)) {
            $this->childStandard = $standard;
        }
    }

    public function choosePronoun(string $pronoun): void
    {
        if (array_key_exists($pronoun, self::PRONOUNS)) {
            $this->childPronoun = $this->childPronoun === $pronoun ? null : $pronoun;
        }
    }

    /** The SEA year a Standard means, for the confirmation under the chips. */
    public function seaYear(): ?int
    {
        return $this->childStandard !== null ? ChildSignup::seaYearFor($this->childStandard) : null;
    }

    public function saveChild(GuardianChildCreator $creator, ChildIntake $intake): void
    {
        if ($this->kind() !== 'child') {
            return;
        }

        $this->childName = trim($this->childName);
        $this->validate([
            'childName' => ['required', 'string', 'max:60'],
            'childStandard' => ['required', 'integer', Rule::in([3, 4, 5])],
            'childPronoun' => ['nullable', Rule::in(array_keys(self::PRONOUNS))],
        ], [
            'childName.required' => "What is your child's first name?",
            'childStandard.required' => 'Pick the class they are in.',
        ], ['childName' => 'first name', 'childStandard' => 'class']);

        $year = ChildSignup::seaYearFor((int) $this->childStandard);
        $child = $this->child();

        if ($child === null) {
            // H1: a hard server-side cap — the wizard never makes more than MAX_CHILDREN logins.
            if ($this->children()->count() >= self::MAX_CHILDREN || (int) $this->childIndex() >= self::MAX_CHILDREN) {
                $this->addError('childName', 'You can add more children from Family.');

                return;
            }
            $child = $creator->create(auth()->user(), $this->childName, $year)['student'];
        } else {
            $child->forceFill(['name' => $this->childName, 'target_sea_year' => $year])->save();
        }

        $intake->merge($child, ['pronoun' => $this->childPronoun, 'standard' => $this->childStandard]);

        $index = (int) $this->childIndex();
        // The required screens are done once every child the parent planned has a name and a class.
        if ($index >= $this->childCount - 1) {
            $this->profile()->update(['onboarded_at' => $this->profile()->onboarded_at ?? now()]);
        }

        $first = explode(' ', $this->childName)[0];
        $this->advance("{$first} sits SEA in {$year}. Their login is ready — you'll get it at the end.");
    }

    public function toggleGoal(string $goal): void
    {
        if (! array_key_exists($goal, self::GOALS)) {
            return;
        }

        if (in_array($goal, $this->goals, true)) {
            $this->goals = array_values(array_diff($this->goals, [$goal]));
        } elseif (count($this->goals) < 3) {
            $this->goals[] = $goal;
        }
    }

    public function saveGoals(ChildIntake $intake): void
    {
        if ($this->kind() !== 'goals' || ($child = $this->child()) === null) {
            return;
        }

        $goals = array_values(array_intersect($this->goals, array_keys(self::GOALS)));
        $intake->merge($child, ['goals' => array_slice($goals, 0, 3)]);
        $this->advance($goals === [] ? '' : "Got it. I'll keep ".$this->childFirst()."'s goals in mind in every note I write you.");
    }

    public function answerWorry(string $worry, string $answer): void
    {
        if (array_key_exists($worry, self::WORRIES) && array_key_exists($answer, self::WORRY_ANSWERS)) {
            $this->worries[$worry] = $answer;
        }
    }

    public function saveWorries(ChildIntake $intake): void
    {
        if ($this->kind() !== 'worries' || ($child = $this->child()) === null) {
            return;
        }

        $worries = array_intersect_key($this->worries, self::WORRIES);
        $worries = array_filter($worries, fn ($a): bool => array_key_exists($a, self::WORRY_ANSWERS));
        $intake->merge($child, ['worries' => $worries]);

        $this->advance(in_array('yes', $worries, true)
            ? "Thank you for telling me. We'll go gently and keep things encouraging."
            : 'Thanks — that helps us pitch things right.');
    }

    public function chooseWindow(string $window): void
    {
        if (array_key_exists($window, self::STUDY_WINDOWS)) {
            $this->studyWindow = $window;
        }
    }

    public function chooseMinutes(int $minutes): void
    {
        if (in_array($minutes, self::STUDY_MINUTES, true)) {
            $this->studyMinutes = $minutes;
        }
    }

    public function chooseDevice(string $device): void
    {
        if (array_key_exists($device, self::DEVICES)) {
            $this->device = $device;
        }
    }

    public function saveRhythm(ChildIntake $intake): void
    {
        if (! $this->at('rhythm')) {
            return;
        }

        $this->validate([
            'studyWindow' => ['required', Rule::in(array_keys(self::STUDY_WINDOWS))],
            'studyMinutes' => ['required', 'integer', Rule::in(self::STUDY_MINUTES)],
            'device' => ['nullable', Rule::in(array_keys(self::DEVICES))],
        ]);

        foreach ($this->children() as $child) {
            $intake->applyRhythm($child, $this->studyWindow, $this->studyMinutes, $this->device, auth()->user());
        }

        $profile = $this->profile();
        $profile->markAnswered('rhythm');
        $profile->save();

        $this->advance("{$this->studyMinutes} minutes ".mb_strtolower(self::STUDY_WINDOWS[$this->studyWindow]['label']).' — a steady habit beats a long cram.');
    }

    public function toggleChannel(string $channel): void
    {
        if (! array_key_exists($channel, GuardianProfile::offeredChannels())) {
            return;
        }

        $this->channels = in_array($channel, $this->channels, true)
            ? array_values(array_diff($this->channels, [$channel]))
            : [...$this->channels, $channel];
    }

    public function chooseFrequency(string $frequency): void
    {
        if (array_key_exists($frequency, GuardianProfile::DIGEST_FREQUENCIES)) {
            $this->frequency = $frequency;
        }
    }

    public function saveUpdates(): mixed
    {
        if (! $this->at('updates')) {
            return null;
        }

        $this->phone = (string) preg_replace('/[\s\-().]/', '', $this->phone);
        $this->validate([
            'channels' => ['array', 'min:1'],
            'channels.*' => [Rule::in(array_keys(GuardianProfile::offeredChannels()))],
            'phone' => [Rule::requiredIf(in_array('whatsapp', $this->channels, true)), 'nullable', 'string', 'regex:/^\+[1-9]\d{7,14}$/'],
            'frequency' => ['required', Rule::in(array_keys(GuardianProfile::DIGEST_FREQUENCIES))],
            'quietStart' => ['nullable', 'required_with:quietEnd', 'date_format:H:i'],
            'quietEnd' => ['nullable', 'required_with:quietStart', 'date_format:H:i'],
        ], [
            'channels.min' => 'Pick at least one way to hear from us.',
            'phone.required' => 'Add your WhatsApp number, or untick WhatsApp.',
            'phone.regex' => 'Enter your number in full international format, e.g. +18685551234.',
        ]);

        $guardian = auth()->user();
        $guardian->forceFill([
            'phone' => $this->phone !== '' ? $this->phone : $guardian->phone,
            'quiet_hours_start' => $this->quietStart !== '' ? $this->quietStart : null,
            'quiet_hours_end' => $this->quietEnd !== '' ? $this->quietEnd : null,
            'push_opt_out' => ! in_array('push', $this->channels, true),
        ])->save();

        $profile = $this->profile();
        $profile->update_channels = array_values($this->channels);
        $profile->digest_frequency = $this->frequency;
        $profile->markAnswered('updates');
        $profile->save();

        if ($this->catchUp) {
            return $this->finish();
        }

        $this->advance('All set. I will keep you in the loop — and stay quiet at night.');

        return null;
    }

    /** Skip an optional screen: nothing is saved, and "Finish setup" on Home remembers it. */
    public function skip(): mixed
    {
        if (! $this->isSkippable()) {
            return null;
        }

        if ($this->catchUp && $this->stage === 'updates') {
            return $this->finish();
        }

        $this->advance('');

        return null;
    }

    /** From the plan to the login hand-off. */
    public function next(): void
    {
        if ($this->at('plan')) {
            $this->advance('');
        }
    }

    /** Done: off to Home. The wizard never holds a parent whose required screens are answered. */
    public function finish(): mixed
    {
        $profile = $this->profile();

        if ($profile->onboarded_at === null && ! $this->catchUp) {
            // Required screens unanswered — back to the first one that is missing.
            return null;
        }

        $profile->update(['onboarding_step' => 'done']);

        return $this->redirect(route('guardian.dashboard'));
    }

    public function back(): void
    {
        $stages = $this->stages();
        $at = (int) array_search($this->stage, $stages, true);

        if ($at > 0 && $this->stage !== 'login') {
            $this->stage = $stages[$at - 1];
            $this->reaction = '';
            $this->loadStage();
        }
    }

    public function updatedStage(): void
    {
        $this->clampStage();
        $this->reaction = '';
        $this->loadStage();
    }

    /** The name Smooth uses: the greeting the parent chose, else their first name. */
    public function displayName(): string
    {
        return $this->salutation !== '' ? $this->salutation : $this->parentName;
    }

    /**
     * The plan Smooth sums up on the last screen: per child, the class, SEA year, what we'll focus on.
     *
     * @return array<int, array{name: string, standard: ?int, sea_year: ?int, focus: ?string, device: ?string}>
     */
    public function planSummary(): array
    {
        return $this->children()->map(function (User $child): array {
            $intake = $child->guardian_intake ?? [];
            $goals = $intake['goals'] ?? [];

            return [
                'name' => explode(' ', trim((string) $child->name))[0],
                'standard' => $intake['standard'] ?? null,
                'sea_year' => $child->target_sea_year,
                'focus' => $goals !== [] ? implode(', ', array_map(fn (string $g): string => self::GOALS[$g] ?? $g, $goals)) : null,
                'device' => $intake['device'] ?? null,
            ];
        })->values()->all();
    }

    private function profile(): GuardianProfile
    {
        return auth()->user()->guardianProfile()->firstOrCreate([]);
    }

    /** Fill the per-screen fields from what is already saved, so Back and resume show the answers. */
    private function loadStage(): void
    {
        $this->resetValidation();
        $child = $this->childIndex() !== null ? $this->child() : null;
        $intake = $child?->guardian_intake ?? [];

        switch ($this->kind()) {
            case 'child':
                $this->childName = $child ? (string) $child->name : '';
                $this->childStandard = $intake['standard'] ?? null;
                $this->childPronoun = $intake['pronoun'] ?? null;
                break;
            case 'goals':
                $this->goals = $intake['goals'] ?? [];
                break;
            case 'worries':
                $this->worries = $intake['worries'] ?? [];
                break;
            case 'rhythm':
                $first = $this->children()->first()?->guardian_intake ?? [];
                $this->studyWindow = $first['study_window'] ?? 'after_school';
                $this->studyMinutes = (int) ($first['study_minutes'] ?? 20);
                $this->device = $first['device'] ?? null;
                break;
        }
    }

    /** Keep the step to one the parent has reached; per-child screens need that child to exist. */
    private function clampStage(): void
    {
        $stages = $this->stages();
        $at = array_search($this->stage, $stages, true);
        $furthest = (int) array_search($this->furthest, $stages, true);

        if ($at === false || $at > $furthest) {
            $this->stage = $stages[$furthest];
        }

        // A goals/worries screen for a child who doesn't exist yet falls back to that child's basics.
        $index = $this->childIndex();
        if ($index !== null && $this->kind() !== 'child' && $this->child($index) === null) {
            $this->stage = $this->catchUp ? 'who' : "child-{$index}";
        }
    }

    /** One screen at a time: an action only counts on its own screen. */
    private function at(string $stage): bool
    {
        return $this->stage === $stage;
    }

    private function advance(string $reaction): void
    {
        $stages = $this->stages();
        $at = (int) array_search($this->stage, $stages, true);
        $this->stage = $stages[min($at + 1, count($stages) - 1)];

        if (array_search($this->stage, $stages, true) > (int) array_search($this->furthest, $stages, true)) {
            $this->furthest = $this->stage;
        }

        $this->profile()->update(['onboarding_step' => $this->stage, 'onboarding_furthest' => $this->furthest]);
        $this->reaction = $reaction;
        $this->loadStage();
    }

    public function render()
    {
        return view('livewire.parent-onboarding', [
            'stages' => $this->stages(),
        ]);
    }
}

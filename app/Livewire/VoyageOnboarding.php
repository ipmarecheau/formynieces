<?php

namespace App\Livewire;

use App\Services\LearningProfile;
use App\Services\Onboarding\ChildSignup;
use App\Support\VoyageChart;
use Illuminate\Support\Facades\Auth;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Locked;
use Livewire\Attributes\Url;
use Livewire\Component;

/**
 * OV-01..03 + CS-01 — Smooth's onboarding wizard, one fun screen at a time.
 *
 * A brand-new child ("I'm a student" on /start, or "I'm new" on /go) gives their name, class, boat, a PIN and
 * their grown-up's email; nothing is saved until the last of those, when the pending account is
 * created and their login shown on a boarding pass. A child whose parent made their login gets
 * the same wizard without the sign-up steps, and each answer is saved as they go.
 */
#[Layout('components.layouts.diagnostic')]
class VoyageOnboarding extends Component
{
    /**
     * The wizard's screens for a brand-new child: only what changes day one. What they like and how
     * maths feels are asked by Smooth from day 2 (CS-15).
     */
    public const NEW_CHILD_STAGES = ['name', 'class', 'boat', 'pin', 'email', 'pass', 'chart'];

    /** The wizard's screens for a child whose parent made their login. */
    public const EXISTING_CHILD_STAGES = ['name', 'boat', 'likes', 'feel', 'chart'];

    /** CS-22: the step lives in the address, so the phone's back button steps back through the wizard. */
    #[Url(as: 'step', history: true)]
    public string $stage = 'name';

    /** CS-22: the furthest step reached; the address can never jump ahead of it. */
    #[Locked]
    public string $furthest = 'name';

    public string $preferredName = '';

    public ?int $standard = null;

    public string $boatName = '';

    public string $boatColour = 'sunny';

    public ?string $likes = null;

    public ?string $mathsFeel = null;

    public string $pin = '';

    public string $guardianEmail = '';

    /** The login shown on the boarding pass once the account exists. */
    public string $username = '';

    /** Smooth's reaction to the last answer, shown on the next screen. */
    public string $reaction = '';

    /** @var array<int, array{label: string, reaction: string}> */
    public const CLASSES = [
        3 => ['label' => 'Std 3', 'reaction' => 'An early sailor! Lots of time to explore and have fun.'],
        4 => ['label' => 'Std 4', 'reaction' => 'Great timing! A whole year to get ship-shape before Std 5.'],
        5 => ['label' => 'Std 5', 'reaction' => 'SEA year! We will get you ready, one island at a time.'],
    ];

    /** @var array<string, array{label: string, tag: string, reaction: string}> */
    public const LIKES = [
        'maths' => ['label' => 'Maths 🔢', 'tag' => 'likes Maths most', 'reaction' => 'A numbers fan! We will have fun with numbers.'],
        'reading' => ['label' => 'Reading 📖', 'tag' => 'likes Reading most', 'reaction' => 'A reader! The stories on your Voyage are going to be your kind of thing.'],
        'writing' => ['label' => 'Writing ✏️', 'tag' => 'likes Writing most', 'reaction' => "A writer! Wait until you see your Writer's Log."],
        'all' => ['label' => 'All of it! 🌈', 'tag' => 'likes every subject', 'reaction' => 'All of it? Then every island is waiting for you!'],
    ];

    /** @var array<string, array{label: string, tag: string, reaction: string}> */
    public const MATHS_FEELS = [
        'easy' => ['label' => 'Easy breezy 😎', 'tag' => 'maths feels easy', 'reaction' => 'Brilliant! We will find you some fun challenges.'],
        'okay' => ['label' => 'Mostly okay 🙂', 'tag' => 'maths feels okay', 'reaction' => 'Good to know. We will build on what you already know.'],
        'tricky' => ['label' => 'A bit tricky 😬', 'tag' => 'maths feels tricky', 'reaction' => 'That is okay! We will take it one small step at a time, together.'],
    ];

    public function mount()
    {
        $user = auth()->user();

        if ($user !== null && ! $user->isStudent()) {
            return redirect()->route('dashboard');
        }

        $this->clampStage();

        if ($user !== null) {
            $this->preferredName = $user->displayName();
            $this->boatName = (string) ($user->boat_name ?? '');
            $this->boatColour = $user->boat_colour ?? 'sunny';
        }
    }

    /** @return array<int, string> */
    public function stages(): array
    {
        return $this->isNewChild() ? self::NEW_CHILD_STAGES : self::EXISTING_CHILD_STAGES;
    }

    /** A brand-new child has no account until the email step. */
    public function isNewChild(): bool
    {
        return auth()->guest() || $this->username !== '';
    }

    /** How far along the voyage the progress boat has sailed (0–100). */
    public function progress(): int
    {
        $stages = $this->stages();
        $at = array_search($this->stage, $stages, true);

        return (int) round(((int) $at) / max(1, count($stages) - 1) * 100);
    }

    public function saveName(): void
    {
        if (! $this->at('name')) {
            return;
        }

        $this->preferredName = trim($this->preferredName);
        $this->validate(['preferredName' => ['required', 'string', 'max:40']], [], ['preferredName' => 'name']);

        auth()->user()?->forceFill(['preferred_name' => $this->preferredName])->save();
        $this->advance("Nice to meet you, {$this->preferredName}!");
    }

    public function chooseClass(int $standard): void
    {
        if (! $this->at('class')) {
            return;
        }

        if (array_key_exists($standard, self::CLASSES)) {
            $this->standard = $standard;
            $this->advance(self::CLASSES[$standard]['reaction']);
        }
    }

    public function chooseColour(string $colour): void
    {
        if (array_key_exists($colour, VoyageChart::BOAT_COLOURS)) {
            $this->boatColour = $colour;
        }
    }

    public function saveBoat(): void
    {
        if (! $this->at('boat')) {
            return;
        }

        $this->boatName = trim($this->boatName);
        $this->validate([
            'boatName' => ['required', 'string', 'max:40'],
            'boatColour' => ['required', 'in:'.implode(',', array_keys(VoyageChart::BOAT_COLOURS))],
        ], [], ['boatName' => 'boat name']);

        auth()->user()?->forceFill(['boat_name' => $this->boatName, 'boat_colour' => $this->boatColour])->save();
        $this->advance("The {$this->boatName} looks ship-shape!");
    }

    public function answerLikes(string $choice): void
    {
        if (! $this->at('likes')) {
            return;
        }

        if (array_key_exists($choice, self::LIKES)) {
            $this->likes = $choice;
            $this->remember(self::LIKES[$choice]['tag']);
            $this->advance(self::LIKES[$choice]['reaction']);
        }
    }

    public function answerMathsFeel(string $choice): void
    {
        if (! $this->at('feel')) {
            return;
        }

        if (array_key_exists($choice, self::MATHS_FEELS)) {
            $this->mathsFeel = $choice;
            $this->remember(self::MATHS_FEELS[$choice]['tag']);
            $this->advance(self::MATHS_FEELS[$choice]['reaction']);
        }
    }

    /** CS-01: the PIN, typed twice on the keypad (the match is checked on the device). */
    public function savePin(string $pin): void
    {
        if (! $this->at('pin')) {
            return;
        }

        $this->pin = $pin;
        $this->validate(['pin' => ['required', 'digits:4']], ['pin.digits' => 'Your secret code must be 4 numbers.']);
        $this->advance('Shh, that is our secret! Only you need to know it.');
    }

    /** CS-01: the grown-up's email — the account is created now, and only now. */
    public function saveEmail(ChildSignup $signup): void
    {
        if (! $this->at('email')) {
            return;
        }

        $this->guardianEmail = trim($this->guardianEmail);
        $this->validate(['guardianEmail' => ['required', 'email', 'max:255']], [
            'guardianEmail.email' => "That doesn't look like an email address. Ask your grown-up to check it.",
        ], ['guardianEmail' => 'email']);

        $this->createAccount($signup, $this->guardianEmail, 'All aboard! I have sent your grown-up a message.');
    }

    /** CS-19: "I'll add it later" — the account is created without the grown-up's email. */
    public function skipEmail(ChildSignup $signup): void
    {
        if (! $this->at('email')) {
            return;
        }

        $this->guardianEmail = '';
        $this->resetValidation();
        $this->createAccount($signup, null, "All aboard! Remember to add your grown-up's email soon.");
    }

    private function createAccount(ChildSignup $signup, ?string $guardianEmail, string $reaction): void
    {
        if ($this->standard === null || strlen($this->pin) !== 4 || auth()->check()) {
            $this->stage = 'name';
            $this->furthest = 'name';

            return;
        }

        $signup->guardLimits($guardianEmail, request()->ip(), 'guardianEmail');

        $child = $signup->create([
            'name' => $this->preferredName,
            'standard' => $this->standard,
            'pin' => $this->pin,
            'guardian_email' => $guardianEmail,
        ]);
        $child->forceFill([
            'preferred_name' => $this->preferredName,
            'boat_name' => $this->boatName,
            'boat_colour' => $this->boatColour,
        ])->save();

        $profile = app(LearningProfile::class);
        foreach ([self::LIKES[$this->likes]['tag'] ?? null, self::MATHS_FEELS[$this->mathsFeel]['tag'] ?? null] as $tag) {
            if ($tag !== null) {
                $profile->remember($child, $tag);
            }
        }

        Auth::login($child, remember: true);
        session()->regenerate();

        // The PIN stays on the boarding pass until the child closes it, then it's a secret.
        $this->username = ChildSignup::usernameOf($child);
        $this->advance($reaction);
    }

    /** Leave the boarding pass: from here on the PIN is a secret, never shown again. */
    public function next(): void
    {
        if ($this->at('pass')) {
            $this->pin = '';
        }
        $this->advance('');
    }

    public function back(): void
    {
        $stages = $this->stages();
        $at = (int) array_search($this->stage, $stages, true);

        // Once the account exists, the sign-up steps are behind the child for good.
        if ($at > 0 && ! ($this->username !== '' && $this->stage === 'pass')) {
            $this->stage = $stages[$at - 1];
            $this->reaction = '';
        }
    }

    /** CS-22: the phone's back (or forward) button changed the step in the address. */
    public function updatedStage(): void
    {
        $this->clampStage();
        $this->reaction = '';
    }

    /**
     * CS-22: keep the step to one the child has reached; once the account exists the sign-up steps
     * are behind them for good.
     */
    private function clampStage(): void
    {
        $stages = $this->stages();
        $at = array_search($this->stage, $stages, true);
        $furthest = (int) array_search($this->furthest, $stages, true);

        // A brand-new child has nothing saved until the email step, so they can't skip ahead; a child
        // whose parent made their login saves each answer as they go.
        if ($at === false || ($this->isNewChild() && $at > $furthest)) {
            $this->stage = $stages[$furthest];
        }

        if ($this->username !== '' && array_search($this->stage, $stages, true) < array_search('pass', $stages, true)) {
            $this->stage = 'pass';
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
        $this->reaction = $reaction;
    }

    private function remember(string $tag): void
    {
        if (auth()->check()) {
            app(LearningProfile::class)->remember(auth()->user(), $tag);
        }
    }

    public function render()
    {
        return view('livewire.voyage-onboarding');
    }
}

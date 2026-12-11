<?php

namespace App\Livewire;

use App\Services\LearningProfile;
use App\Support\VoyageChart;
use Illuminate\Support\Str;
use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * OV-01..03 — a new child's first screens, led by Smooth: confirm the name Smooth will use,
 * name and colour their boat, then two quick questions (one per screen) that feed the
 * learning profile. Hands off to the placement quiz, which draws their sea chart.
 */
#[Layout('components.layouts.diagnostic')]
class VoyageOnboarding extends Component
{
    /** 0 = hello + name, 1 = boat, 2 = likes, 3 = maths feeling, 4 = chart your map. */
    public int $step = 0;

    public string $preferredName = '';

    public string $boatName = '';

    public string $boatColour = 'sunny';

    /** Smooth's reaction to the last answer, shown on the next screen. */
    public string $reaction = '';

    /** @var array<string, array{label: string, tag: string, reaction: string}> */
    public const LIKES = [
        'maths' => ['label' => 'Maths 🔢', 'tag' => 'likes Maths most', 'reaction' => 'A numbers fan! We will have fun on Number Isle.'],
        'reading' => ['label' => 'Reading 📖', 'tag' => 'likes Reading most', 'reaction' => 'A reader! Story Cove is going to be your kind of place.'],
        'writing' => ['label' => 'Writing ✏️', 'tag' => 'likes Writing most', 'reaction' => "A writer! Wait until you see Writer's Bay."],
        'all' => ['label' => 'All of it! 🌈', 'tag' => 'likes every subject', 'reaction' => 'All of it? Then every island is waiting for you!'],
    ];

    /** @var array<string, array{label: string, tag: string, reaction: string}> */
    public const MATHS_FEELS = [
        'easy' => ['label' => 'Easy breezy 😎', 'tag' => 'maths feels easy', 'reaction' => 'Brilliant! We will find you some fun challenges.'],
        'okay' => ['label' => 'Mostly okay 🙂', 'tag' => 'maths feels okay', 'reaction' => 'Good to know. We will build on what you already know.'],
        'tricky' => ['label' => 'A bit tricky 😬', 'tag' => 'maths feels tricky', 'reaction' => 'That is okay! We will take it one small step at a time, together.'],
    ];

    public function mount(): void
    {
        $user = auth()->user();
        $this->preferredName = $user->preferred_name ?? Str::before(trim($user->name), ' ');
        $this->boatName = (string) ($user->boat_name ?? '');
        $this->boatColour = $user->boat_colour ?? 'sunny';
    }

    public function confirmName(): void
    {
        $this->preferredName = trim($this->preferredName);
        $this->validate(['preferredName' => ['required', 'string', 'max:40']], [], ['preferredName' => 'name']);

        auth()->user()->forceFill(['preferred_name' => $this->preferredName])->save();
        $this->reaction = '';
        $this->step = 1;
    }

    public function chooseColour(string $colour): void
    {
        if (array_key_exists($colour, VoyageChart::BOAT_COLOURS)) {
            $this->boatColour = $colour;
        }
    }

    public function saveBoat(): void
    {
        $this->boatName = trim($this->boatName);
        $this->validate([
            'boatName' => ['required', 'string', 'max:40'],
            'boatColour' => ['required', 'in:'.implode(',', array_keys(VoyageChart::BOAT_COLOURS))],
        ], [], ['boatName' => 'boat name']);

        auth()->user()->forceFill(['boat_name' => $this->boatName, 'boat_colour' => $this->boatColour])->save();
        $this->reaction = "The {$this->boatName} looks ship-shape!";
        $this->step = 2;
    }

    public function answerLikes(string $choice): void
    {
        $this->answer(self::LIKES, $choice, 3);
    }

    public function answerMathsFeel(string $choice): void
    {
        $this->answer(self::MATHS_FEELS, $choice, 4);
    }

    /**
     * Save one answer as a learning-profile tag and show Smooth's reaction next.
     *
     * @param  array<string, array{label: string, tag: string, reaction: string}>  $choices
     */
    private function answer(array $choices, string $choice, int $nextStep): void
    {
        if (! array_key_exists($choice, $choices)) {
            return;
        }

        app(LearningProfile::class)->remember(auth()->user(), $choices[$choice]['tag']);
        $this->reaction = $choices[$choice]['reaction'];
        $this->step = $nextStep;
    }

    public function render()
    {
        return view('livewire.voyage-onboarding');
    }
}

<?php

namespace App\Livewire;

use App\Models\XpEvent;
use App\Services\Crews\XpLedger;
use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * OV-06/08/09 — after the placement quiz: the world reveal (plays once), the finished,
 * named sea chart with their boat, the daily reminder time (picked BEFORE the phone is
 * asked for notification permission), and the day-one treasure chest (+50 XP, once).
 */
#[Layout('components.layouts.diagnostic')]
class WorldReveal extends Component
{
    /** 0 = reveal, 1 = named map, 2 = reminder time, 3 = treasure chest. */
    public int $step = 0;

    public bool $chestOpened = false;

    /** @var array<string, string> The reminder times on offer ("HH:MM" => label). */
    public const REMINDER_TIMES = [
        '16:00' => '4:00 pm',
        '17:00' => '5:00 pm',
        '18:00' => '6:00 pm',
        '19:00' => '7:00 pm',
    ];

    public function mount(): void
    {
        $user = auth()->user();
        $this->chestOpened = XpEvent::where('student_id', $user->id)->where('source', 'welcome')->exists();

        // Journey audit: once the reveal and its chest are done, /world is just her Voyage.
        if ($user->world_revealed_at !== null && ($this->chestOpened || $user->welcomed_at !== null)) {
            $this->redirectRoute('student.voyage');

            return;
        }

        // The reveal plays once: a later visit opens straight onto the finished map.
        if ($user->world_revealed_at !== null) {
            $this->step = 1;
        } else {
            $user->forceFill(['world_revealed_at' => now()])->save();
        }
    }

    public function showMap(): void
    {
        $this->step = 1;
    }

    public function toReminder(): void
    {
        $this->step = 2;
    }

    /** Save the reminder time, then (in the app only) ask the phone for permission. */
    public function chooseReminder(string $time): void
    {
        if (! array_key_exists($time, self::REMINDER_TIMES)) {
            return;
        }

        auth()->user()->forceFill(['reminder_time' => $time])->save();
        $this->dispatch('ss-ask-push');
        $this->step = 3;
    }

    public function skipReminder(): void
    {
        $this->step = 3;
    }

    public function openChest(): void
    {
        app(XpLedger::class)->award(auth()->id(), 'welcome', 'onboarding');
        // This chest is the day-one treasure itself, so it never pops again on the map (TC-01).
        XpEvent::where('student_id', auth()->id())->where('source', 'welcome')->whereNull('celebrated_at')->update(['celebrated_at' => now()]);
        $this->chestOpened = true;
    }

    public function displayName(): string
    {
        return auth()->user()->displayName();
    }

    public function render()
    {
        return view('livewire.world-reveal');
    }
}

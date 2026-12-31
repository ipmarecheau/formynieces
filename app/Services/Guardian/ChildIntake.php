<?php

declare(strict_types=1);

namespace App\Services\Guardian;

use App\Livewire\ParentOnboarding;
use App\Models\GuardianProfile;
use App\Models\User;
use App\Services\Pacing\PaceCalculator;

/**
 * PW-04 / PU-08 — what a grown-up told the parent wizard about a child (users.guardian_intake), and
 * what the parent app does with it: the order of Home's rows, a softer tone, the study time and
 * reminder, and the tags Smooth's weekly note is written with. Guardian-layer only — the child
 * never sees any of it.
 */
class ChildIntake
{
    /** @param  array<string, mixed>  $data */
    public function merge(User $child, array $data): void
    {
        $intake = $child->guardian_intake ?? [];
        $child->forceFill(['guardian_intake' => array_merge($intake, $data, ['answered_at' => now()->toIso8601String()])])->save();
    }

    /**
     * PW-07: when and how long the child studies. The study minutes become the plan's planned daily
     * minutes (never past the guided-time cap) — now if the plan exists, else when it is made; the
     * time of day becomes the child's daily reminder.
     */
    public function applyRhythm(User $child, ?string $window, int $minutes, ?string $device, ?User $actor = null): void
    {
        $this->merge($child, ['study_window' => $window, 'study_minutes' => $minutes, 'device' => $device]);

        $reminder = ParentOnboarding::STUDY_WINDOWS[$window]['reminder'] ?? null;
        if ($reminder !== null) {
            $child->forceFill(['reminder_time' => $reminder])->save();
        }

        if ($child->studentJourney !== null) {
            app(PaceCalculator::class)->setDailyMinutes($child, $minutes, $actor);
        }
    }

    /** The planned daily minutes a new plan should start with, or null for the pacing default. */
    public function plannedMinutes(User $child): ?int
    {
        $minutes = $child->guardian_intake['study_minutes'] ?? null;

        if ($minutes === null) {
            return null;
        }

        return max(15, min((int) $minutes, app(PaceCalculator::class)->guidedCapMinutes()));
    }

    /** @return array<int, string> */
    public function goals(User $child): array
    {
        return array_values((array) ($child->guardian_intake['goals'] ?? []));
    }

    public function hasGoal(User $child, string $goal): bool
    {
        return in_array($goal, $this->goals($child), true);
    }

    /** "yes" / "sometimes" / "no" / null. */
    public function worry(User $child, string $worry): ?string
    {
        return $child->guardian_intake['worries'][$worry] ?? null;
    }

    /**
     * PU-08: a confidence goal or a "yes" to SEA worries means a softer tone on Home and no exam
     * percentages there.
     */
    public function wantsSoftTone(User $child): bool
    {
        return $this->hasGoal($child, 'confidence') || $this->worry($child, 'sea_anxiety') === 'yes';
    }

    /** PU-08: the subject Home leads with — Maths for a Maths goal or worry, else null (syllabus order). */
    public function leadSubject(User $child): ?string
    {
        if ($this->hasGoal($child, 'maths') || $this->worry($child, 'maths') === 'yes') {
            return 'Maths';
        }

        if ($this->hasGoal($child, 'reading_writing') || $this->worry($child, 'english') === 'yes') {
            return 'English';
        }

        return null;
    }

    /** PU-08: writing is promoted on Home for a reading & writing goal or an English worry. */
    public function promotesWriting(User $child): bool
    {
        return $this->hasGoal($child, 'reading_writing') || $this->worry($child, 'english') === 'yes';
    }

    /**
     * PU-09: short parent-profile tags for Smooth's weekly note — the family's goals and worries, in
     * plain words. Never strand-level, never shown to the child.
     *
     * @return array<int, string>
     */
    public function tags(User $child, ?GuardianProfile $profile = null): array
    {
        $tags = array_map(fn (string $g): string => 'parent goal: '.mb_strtolower(ParentOnboarding::GOALS[$g] ?? $g), $this->goals($child));

        foreach ((array) ($child->guardian_intake['worries'] ?? []) as $worry => $answer) {
            if (in_array($answer, ['yes', 'sometimes'], true) && isset(ParentOnboarding::WORRIES[$worry])) {
                $tags[] = 'parent worry ('.$answer.'): '.mb_strtolower(ParentOnboarding::WORRIES[$worry]);
            }
        }

        // L2: only the fixed vocabulary reaches the AI — never the parent's free text for "other".
        $noun = GuardianProfile::RELATIONSHIP_NOUNS[$profile?->relationship ?? ''] ?? null;
        if ($noun !== null) {
            $tags[] = 'written for the child\'s '.$noun;
        }

        return $tags;
    }

    /**
     * PU-08: one sentence tied to the family's first goal, to lead Smooth's note. Null without goals.
     * Polish pass: "Maths shows first here" only when a Maths topic really is among the topics Home
     * shows; otherwise a promise that stays true.
     *
     * @param  array<int, array{subject: string}>  $shownTopics  the topics Home shows, in order
     */
    public function goalSentence(User $child, string $firstName, array $shownTopics = []): ?string
    {
        $lead = $this->leadSubject($child);
        $leadShown = $lead !== null && in_array($lead, array_column($shownTopics, 'subject'), true);

        return match ($this->goals($child)[0] ?? null) {
            'sea_result' => "You told us a strong SEA result matters most — every topic {$firstName} masters counts toward it.",
            'maths' => $leadShown && $lead === 'Maths'
                ? 'You asked for help with Maths, so Maths shows first here.'
                : "You asked for help with Maths — we'll lean into Maths next.",
            'reading_writing' => "You asked about reading and writing — {$firstName}'s marked essays are the best sign of how that is going.",
            'confidence' => "You want {$firstName} to feel confident and calm about SEA — small wins every day build that.",
            'habit' => "You want a steady daily habit — the days {$firstName} turns up matter more than long sessions.",
            'holidays' => "You want {$firstName} to keep sharp over the holidays — a few short sessions a week will do it.",
            default => null,
        };
    }
}

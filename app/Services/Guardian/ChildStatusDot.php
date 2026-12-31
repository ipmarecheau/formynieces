<?php

declare(strict_types=1);

namespace App\Services\Guardian;

use App\Models\User;

/**
 * PU-01 / P1 — one reading of "how is this child?" for the chip dot, the hero pill and Needs you:
 * grey when resting (paused, exam passed), amber when the child needs the grown-up (new, or any
 * Needs-you item about the child) or has done nothing for a week, green when on course, amber "Behind the plan" otherwise. Built from
 * the same ChildProgressReport + GuardianActionList as Home, so the dot never contradicts the hero —
 * and with the tailored-cap switch off nothing reads the stored pace note.
 */
class ChildStatusDot
{
    public function __construct(
        private readonly ChildProgressReport $reports,
        private readonly GuardianActionList $actions,
        private readonly ChildIntake $intake,
    ) {}

    /** @return array{tone: string, label: string} */
    public function for(User $child): array
    {
        if ($child->isPaused()) {
            return ['tone' => 'rest', 'label' => 'Paused'];
        }

        $report = $this->reports->for($child);
        $guardian = $child->parent ?? $child;

        return self::fromReading($report, $this->actions->for($guardian, $child, $report), $this->intake->wantsSoftTone($child));
    }

    /**
     * @param  array<string, mixed>  $report
     * @param  array<int, array<string, mixed>>  $needs
     * @return array{tone: string, label: string}
     */
    public static function fromReading(array $report, array $needs, bool $soft = false): array
    {
        $stage = $report['stage'];

        return match (true) {
            $stage === 'paused' => ['tone' => 'rest', 'label' => 'Paused'],
            $stage === 'exam_passed' => ['tone' => 'rest', 'label' => 'SEA date passed'],
            in_array($stage, ['not_signed_in', 'getting_started'], true) => ['tone' => 'needs', 'label' => 'Ready to start'],
            // The parent's own setup row is about the parent, not the child.
            collect($needs)->where('kind', '!=', 'setup')->isNotEmpty() => ['tone' => 'needs', 'label' => 'Needs you'],
            // Polish pass: no praise for a week with nothing done — a nudge instead.
            $stage === 'on_track' && ($report['quiet'] ?? null) !== null => ['tone' => 'needs', 'label' => $report['quiet'] === 'new' ? 'Ready to start' : 'No practice this week'],
            $stage === 'on_track' => ['tone' => 'good', 'label' => 'On course'],
            default => ['tone' => 'needs', 'label' => $soft ? 'Finding their stride' : 'Behind the plan'],
        };
    }
}

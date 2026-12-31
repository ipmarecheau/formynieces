<?php

declare(strict_types=1);

namespace App\Services\Guardian;

use App\Models\ClassAttendance;
use App\Models\ClassSession;
use App\Models\GuardianProfile;
use App\Models\HomeworkSubmission;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Diagnostic\DiagnosticReconciliation;

/**
 * PU-02 — "Needs you": the short list of things only the grown-up can do for the child on screen, in
 * urgency order, at most three. Each row is one line and one action. Empty → Home hides the card.
 */
class GuardianActionList
{
    public const MAX = 3;

    /** The Finish-setup checklist, in the order the wizard asks it. */
    public const SETUP_ITEMS = ['who', 'goals', 'worries', 'rhythm', 'updates'];

    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly DiagnosticReconciliation $reconciliation,
    ) {}

    /**
     * @param  array<string, mixed>  $report  ChildProgressReport::for($child)
     * @return array<int, array{key: string, icon: string, title: string, action: string, kind: string, detail?: array<string, mixed>}>
     */
    public function for(User $guardian, User $child, array $report): array
    {
        $name = $report['first_name'];
        $items = [];

        if (($class = $this->liveClassNotJoined($child)) !== null) {
            $items[] = ['key' => 'class_live', 'icon' => 'class', 'title' => "Class is on now · {$name} hasn't joined yet", 'action' => 'Open class', 'kind' => 'link', 'url' => route('guardian.class')];
        }

        $tailored = $report['tailored'] ?? null;
        if ($tailored !== null && $tailored['gap'] && $tailored['show_gap'] && in_array($report['stage'], ['behind', 'on_track', 'slightly_behind'], true)) {
            $items[] = ['key' => 'pace', 'icon' => 'target', 'title' => 'Choose a pace for '.$name, 'action' => 'Choose', 'kind' => 'pace'];
        }

        if ($this->reconciliation->isPending($child)) {
            $items[] = ['key' => 'placement', 'icon' => 'compass', 'title' => "Check {$name}'s focus areas", 'action' => 'Decide', 'kind' => 'placement', 'detail' => ['strands' => $this->reconciliation->clearedStrands($child)]];
        }

        $missing = $this->missingHomework($child);
        if ($missing > 0) {
            $items[] = ['key' => 'homework', 'icon' => 'pen', 'title' => $missing.' homework '.($missing === 1 ? 'piece' : 'pieces').' missing', 'action' => 'See', 'kind' => 'link', 'url' => route('guardian.homework', ['student' => $child->id])];
        }

        if ($report['stage'] === 'not_signed_in') {
            $items[] = ['key' => 'login', 'icon' => 'key', 'title' => "Help {$name} sign in", 'action' => 'Login', 'kind' => 'login'];
        }

        if (($setup = $this->setup($guardian)) !== null) {
            $items[] = $setup;
        }

        return array_slice($items, 0, self::MAX);
    }

    /**
     * PW-08/PW-09: "Finish setup · 3 of 5" while wizard answers are missing (snoozable 14 days), or the
     * one-time catch-up for a parent who joined before the wizard existed.
     *
     * @return array{key: string, icon: string, title: string, action: string, kind: string, url: string}|null
     */
    public function setup(User $guardian): ?array
    {
        $profile = $guardian->guardianProfile;

        if ($profile !== null && $profile->isSnoozed()) {
            return null;
        }

        if ($profile === null) {
            return $guardian->students()->exists()
                ? ['key' => 'catchup', 'icon' => 'user', 'title' => 'Tell us about you · 1 min', 'action' => 'Start', 'kind' => 'setup', 'url' => route('parent.onboard')]
                : null;
        }

        $done = $this->setupDone($guardian, $profile);
        $total = count(self::SETUP_ITEMS);

        if ($done >= $total) {
            return null;
        }

        return ['key' => 'setup', 'icon' => 'check', 'title' => "Finish setup · {$done} of {$total}", 'action' => 'Finish', 'kind' => 'setup', 'url' => route('parent.onboard')];
    }

    /** How many of the five setup answers are in. Goals and worries count once every child has them. */
    public function setupDone(User $guardian, GuardianProfile $profile): int
    {
        $children = $guardian->students()->get(['id', 'guardian_intake']);
        $perChild = fn (string $key): bool => $children->isNotEmpty()
            && $children->every(fn (User $c): bool => array_key_exists($key, $c->guardian_intake ?? []));

        return count(array_filter([
            $profile->hasRelationship(),
            $perChild('goals'),
            // The catch-up never asks worries — it is not a gap for those parents.
            $perChild('worries') || $profile->hasAnswered('catchup'),
            $profile->hasAnswered('rhythm') || $profile->hasAnswered('catchup'),
            $profile->hasAnswered('updates'),
        ]));
    }

    /** "Not now" on the setup row: away for 14 days. */
    public function snoozeSetup(User $guardian): void
    {
        $profile = $guardian->guardianProfile;

        if ($profile === null) {
            // A pre-wizard parent dismissing the catch-up: they're already set up, just not asked.
            $guardian->guardianProfile()->create(['answered' => ['catchup'], 'onboarded_at' => now(), 'reminded_at' => now()]);

            return;
        }

        $profile->update(['reminded_at' => now()]);
    }

    private function liveClassNotJoined(User $child): ?ClassSession
    {
        $group = $this->timetable->groupFor($child);
        if ($group === null) {
            return null;
        }

        $today = $this->timetable->sessionOn($group);

        if ($today === null || ! $this->timetable->isJoinable($group) || ! now()->lessThan($today->ends_at)) {
            return null;
        }

        return ClassAttendance::where('class_session_id', $today->id)->where('student_id', $child->id)->exists() ? null : $today;
    }

    public function missingHomework(User $child): int
    {
        return HomeworkSubmission::where('student_id', $child->id)->with('assignment')->get()
            ->filter(fn (HomeworkSubmission $s): bool => $s->status() === HomeworkSubmission::STATUS_MISSING)->count();
    }
}

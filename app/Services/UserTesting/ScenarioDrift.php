<?php

namespace App\Services\UserTesting;

use App\Models\ScenarioSnapshot;
use App\Models\VerificationRun;
use Illuminate\Support\Carbon;

/**
 * Keeps the test-drive honest as the product moves. Compares the live specs with what the tool
 * last recorded and reports every kind of drift that needs a human:
 *
 *  - new scenarios (nobody has tested them yet),
 *  - scenarios whose Gherkin changed (earlier verdicts describe an older version),
 *  - scenarios that left the specs or were retired (their verdicts are now history),
 *  - features with no FeatureMap entry (they fall back to guessed screens),
 *  - hand-written PlainSteps that no longer match their spec,
 *  - verdicts whose implementation files changed since they were given.
 */
class ScenarioDrift
{
    /** How long a scenario counts as "new" or "changed" in the chooser. */
    public const RECENT_DAYS = 14;

    /**
     * Bring scenario_snapshots in line with the live specs.
     *
     * @return array{new: array<int, string>, changed: array<int, string>, removed: array<int, string>}
     */
    public function record(?Carbon $now = null): array
    {
        $now ??= now();
        $live = GherkinScenarios::live();
        $known = ScenarioSnapshot::all()->keyBy('scenario_id');
        $report = ['new' => [], 'changed' => [], 'removed' => []];

        foreach ($live as $id => $spec) {
            $snapshot = $known[$id] ?? null;

            if ($snapshot === null) {
                ScenarioSnapshot::create([
                    'scenario_id' => $id, 'feature' => $spec['prefix'], 'title' => mb_substr($spec['title'], 0, 250),
                    'spec_hash' => $spec['spec_hash'], 'first_seen_at' => $now,
                ]);
                $report['new'][] = $id;

                continue;
            }

            $changes = ['title' => mb_substr($spec['title'], 0, 250), 'removed_at' => null];
            if ($snapshot->spec_hash !== $spec['spec_hash']) {
                $changes += ['spec_hash' => $spec['spec_hash'], 'spec_changed_at' => $now];
                $report['changed'][] = $id;
            }
            $snapshot->fill($changes)->save();
        }

        foreach ($known as $id => $snapshot) {
            if (! isset($live[$id]) && $snapshot->removed_at === null) {
                $snapshot->update(['removed_at' => $now]);
                $report['removed'][] = $id;
            }
        }

        return $report;
    }

    /**
     * Everything drifting right now, for the command and the chooser.
     *
     * @return array{new: array<int, string>, changed: array<int, string>, removed: array<int, string>, unmapped: array<int, string>, plain_outdated: array<int, string>, stale_verdicts: int, orphan_verdicts: int, unrecorded: int}
     */
    public function report(): array
    {
        $since = now()->subDays(self::RECENT_DAYS);
        $live = GherkinScenarios::live();
        $snapshots = ScenarioSnapshot::all();
        $baseline = $this->baseline();
        $fingerprint = app(ScenarioFingerprint::class);

        $stale = 0;
        $orphans = 0;
        foreach (VerificationRun::whereIn('result', [VerificationRun::RESULT_WORKED, VerificationRun::RESULT_ISSUE])->get() as $run) {
            if (! isset($live[$run->scenario_id])) {
                $orphans++;

                continue;
            }
            $implNow = $fingerprint->implHash(TestingCatalog::sources($run->scenario_id));
            if (($run->spec_hash !== null && $run->spec_hash !== $live[$run->scenario_id]['spec_hash'])
                || ($run->impl_hash !== null && $implNow !== null && $run->impl_hash !== $implNow)) {
                $stale++;
            }
        }

        return [
            'new' => $snapshots->filter(fn ($s) => $s->removed_at === null && $s->first_seen_at >= $since && $this->isAfterBaseline($s->first_seen_at, $baseline))->pluck('scenario_id')->values()->all(),
            'changed' => $snapshots->filter(fn ($s) => $s->removed_at === null && $s->spec_changed_at !== null && $s->spec_changed_at >= $since)->pluck('scenario_id')->values()->all(),
            'removed' => $snapshots->filter(fn ($s) => $s->removed_at !== null && $s->removed_at >= $since)->pluck('scenario_id')->values()->all(),
            'unmapped' => collect(TestingCatalog::features())->reject(fn ($f) => $f['mapped'])->keys()->values()->all(),
            'plain_outdated' => PlainSteps::outdated(),
            'stale_verdicts' => $stale,
            'orphan_verdicts' => $orphans,
            'unrecorded' => count(array_diff_key($live, $snapshots->keyBy('scenario_id')->all())),
        ];
    }

    /**
     * Drift badges for the chooser, keyed by scenario id: "new" or "changed" (recent only).
     *
     * @return array<string, string>
     */
    public function badges(): array
    {
        $since = now()->subDays(self::RECENT_DAYS);
        $baseline = $this->baseline();
        $badges = [];

        foreach (ScenarioSnapshot::whereNull('removed_at')->get() as $s) {
            if ($s->spec_changed_at !== null && $s->spec_changed_at >= $since) {
                $badges[$s->scenario_id] = 'changed';
            } elseif ($s->first_seen_at >= $since && $this->isAfterBaseline($s->first_seen_at, $baseline)) {
                $badges[$s->scenario_id] = 'new';
            }
        }

        return $badges;
    }

    /** The first ever recording: everything in it is the baseline, not "new". */
    private function baseline(): ?Carbon
    {
        $first = ScenarioSnapshot::min('first_seen_at');

        return $first === null ? null : Carbon::parse($first);
    }

    private function isAfterBaseline(Carbon $seen, ?Carbon $baseline): bool
    {
        return $baseline === null || $seen->gt($baseline->copy()->addMinute());
    }
}

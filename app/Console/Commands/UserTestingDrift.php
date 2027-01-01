<?php

namespace App\Console\Commands;

use App\Services\UserTesting\ScenarioDrift;
use Illuminate\Console\Command;

/**
 * UT-12: report (and with --record, remember) how the specs and code have drifted from what the
 * test-drive knows: new, changed and removed scenarios, unmapped features, outdated hand-written
 * steps and verdicts that need a re-test. Exits 1 when a feature is unmapped, so CI can catch it.
 */
class UserTestingDrift extends Command
{
    protected $signature = 'user-testing:drift {--record : Save today\'s specs as the new snapshot}';

    protected $description = 'Report how the specs have drifted from the guided test-drive';

    public function handle(ScenarioDrift $drift): int
    {
        if ($this->option('record')) {
            $today = $drift->record();
            $this->info(sprintf('Recorded: %d new, %d changed, %d removed.', count($today['new']), count($today['changed']), count($today['removed'])));
        }

        $report = $drift->report();

        $this->table(['Drift (last '.ScenarioDrift::RECENT_DAYS.' days)', 'Count', 'Scenarios / features'], [
            ['New scenarios', count($report['new']), $this->list($report['new'])],
            ['Spec changed', count($report['changed']), $this->list($report['changed'])],
            ['Removed or retired', count($report['removed']), $this->list($report['removed'])],
            ['Features with no FeatureMap entry', count($report['unmapped']), $this->list($report['unmapped'])],
            ['Hand-written steps now outdated', count($report['plain_outdated']), $this->list($report['plain_outdated'])],
            ['Verdicts needing a re-test', $report['stale_verdicts'], ''],
            ['Verdicts on scenarios no longer live', $report['orphan_verdicts'], ''],
            ['Live scenarios not yet recorded', $report['unrecorded'], $report['unrecorded'] ? 'run with --record' : ''],
        ]);

        return $report['unmapped'] === [] ? self::SUCCESS : self::FAILURE;
    }

    /**
     * @param  array<int, string>  $ids
     */
    private function list(array $ids): string
    {
        return count($ids) > 12 ? implode(', ', array_slice($ids, 0, 12)).' …' : implode(', ', $ids);
    }
}

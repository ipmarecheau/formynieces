<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Services\UserTesting\ScenarioFixtures;
use App\Services\UserTesting\TestingCatalog;
use Illuminate\Console\Command;
use Illuminate\Database\Eloquent\Builder;

/**
 * UT-14/15: manage the test-drive's demo families. --build=PB-05 (or --build=all) creates them
 * ahead of time, --reset=PB-05 rebuilds one from nothing, --purge deletes every family nobody has
 * opened for `user_testing.purge_after_days`, --purge --all deletes them all. Only ever touches
 * is_test accounts on the demo domain.
 */
class UserTestingDemoAccounts extends Command
{
    protected $signature = 'user-testing:demo-accounts
        {--build= : Scenario id to build, or "all"}
        {--reset= : Scenario id to rebuild from nothing}
        {--purge : Delete demo families unused for the configured number of days}
        {--all : With --purge, delete every demo family}
        {--scenarios : Print every scenario\'s persona, state and start screen as JSON (for the harness)}';

    protected $description = 'Build, reset or purge the test-drive demo accounts (PB-05-usr / PB-05-pwd)';

    public function handle(ScenarioFixtures $fixtures): int
    {
        if ($this->option('scenarios')) {
            $this->line(json_encode(array_values(array_map(fn (array $s): array => [
                'id' => $s['id'], 'persona' => $s['persona'], 'state' => $s['state'], 'start' => $s['start'], 'kind' => $s['kind'],
            ], TestingCatalog::allScenarios()))));

            return self::SUCCESS;
        }

        if (! config('user_testing.demo_accounts')) {
            $this->error('Demo accounts are switched off here (USER_TESTING_DEMO_ACCOUNTS).');

            return self::FAILURE;
        }

        if ($this->option('purge')) {
            return $this->purge($fixtures);
        }

        $id = $this->option('reset') ?: $this->option('build');

        if (! $id) {
            $count = $this->demoAccounts()->count();
            $this->info("{$count} demo accounts on @".config('user_testing.email_domain').'.');

            return self::SUCCESS;
        }

        $ids = strtolower((string) $id) === 'all' ? array_keys(TestingCatalog::allScenarios()) : [strtoupper((string) $id)];
        $bar = count($ids) > 1 ? $this->output->createProgressBar(count($ids)) : null;

        foreach ($ids as $scenarioId) {
            $scenario = TestingCatalog::scenario($scenarioId);

            if ($scenario === null) {
                $this->error("No live scenario {$scenarioId}.");

                return self::FAILURE;
            }

            $fixtures->prepare($scenarioId, $scenario['persona'], $scenario['state'], (bool) $this->option('reset'));
            $bar?->advance();

            if ($bar === null) {
                foreach ($fixtures->loginsFor($scenarioId, $scenario['persona']) as $login) {
                    $this->line(sprintf('%-16s %-18s %s', $login['label'], $login['username'], $login['password']));
                }
            }
        }

        $bar?->finish();
        $this->newLine();

        return self::SUCCESS;
    }

    private function purge(ScenarioFixtures $fixtures): int
    {
        $cutoff = now()->subDays((int) config('user_testing.purge_after_days'));
        $scenarios = $this->demoAccounts()
            ->when(! $this->option('all'), fn ($q) => $q->where('updated_at', '<', $cutoff))
            ->pluck('email')
            ->map(fn (string $email): string => strtoupper((string) preg_replace('/-(kid-|par-)?usr@.*$/i', '', $email)))
            ->unique();

        // A family goes only when none of its accounts was used since the cutoff.
        $deleted = 0;
        foreach ($scenarios as $scenarioId) {
            $recent = ! $this->option('all') && $this->demoAccounts()
                ->where('email', 'like', strtolower($scenarioId).'-%')
                ->where('updated_at', '>=', $cutoff)
                ->exists();

            if (! $recent) {
                $deleted += $fixtures->reset($scenarioId);
            }
        }

        $this->info("Deleted {$deleted} demo accounts.");

        return self::SUCCESS;
    }

    /**
     * @return Builder<User>
     */
    private function demoAccounts()
    {
        return User::where('is_test', true)->where('email', 'like', '%@'.config('user_testing.email_domain'));
    }
}

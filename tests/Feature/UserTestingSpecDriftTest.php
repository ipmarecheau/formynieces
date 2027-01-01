<?php

use App\Models\ScenarioSnapshot;
use App\Services\UserTesting\FeatureMap;
use App\Services\UserTesting\GherkinScenarios;
use App\Services\UserTesting\PlainSteps;
use App\Services\UserTesting\ScenarioDrift;
use App\Services\UserTesting\ScenarioFingerprint;
use App\Services\UserTesting\ScenarioSources;
use App\Services\UserTesting\TestingCatalog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Route;

/*
 * UT-11 / UT-12: the test-drive is built from the specs themselves and notices when they move.
 * The fixture tests point the tool at a scratch features folder; the "real specs" tests guard
 * the live catalog (every feature mapped, every start screen a real route).
 */

function specFolder(): string
{
    return storage_path('framework/testing/ut-specs-'.getmypid());
}

function writeSpec(string $file, string $gherkin): void
{
    File::ensureDirectoryExists(specFolder());
    file_put_contents(specFolder().'/'.$file, $gherkin);
    TestingCatalog::flush();
}

function useSpecFolder(): void
{
    File::deleteDirectory(specFolder());
    File::ensureDirectoryExists(specFolder());
    config()->set('user_testing.features_path', specFolder());
    config()->set('user_testing.ledger_path', specFolder().'/verifications.yml');
    TestingCatalog::flush();
}

const PB_SPEC = <<<'GHERKIN'
@student
Feature: SEA past paper simulator — real papers and drills
  Background:
    Given the papers are imported

  Rule: The exam simulator conditions the child

    @scenario:PB-05
    Scenario: The child sees every past paper
      Given the student has sat the 2018 paper once
      When she opens Past papers
      Then she sees all 20 papers
      And the 2018 paper shows her best score

    @scenario:PB-06 @retired
    Scenario: An old way of doing it
      When she does the old thing
      Then nothing

    @scenario:PB-24
    Scenario: The guardian sees the results
      When the guardian opens the past papers page
      Then the scores are shown
GHERKIN;

afterEach(function () {
    File::deleteDirectory(specFolder());
    TestingCatalog::flush();
});

it('offers every live scenario straight from the specs, with its own steps', function () {
    useSpecFolder();
    writeSpec('sea.feature', PB_SPEC);

    $pb = TestingCatalog::feature('PB');

    expect(collect($pb['scenarios'])->pluck('id')->all())->toBe(['PB-05', 'PB-24']); // PB-06 is retired
    expect($pb['name'])->toBe('SEA past paper simulator');

    $pb05 = TestingCatalog::scenario('PB-05');
    expect($pb05['setup'])->toBe(['the papers are imported', 'the student has sat the 2018 paper once']);
    expect($pb05['steps'])->toBe(['she opens Past papers']);
    expect($pb05['expects'])->toBe(['she sees all 20 papers', 'the 2018 paper shows her best score']);
    expect($pb05['goal'])->toBe('Rule: The exam simulator conditions the child');
    expect($pb05['persona'])->toBe('child');
    expect(TestingCatalog::scenario('PB-24')['persona'])->toBe('parent'); // "the guardian opens…"
})->group('scenario:UT-11');

it('picks up a scenario added to a .feature file with nothing else edited', function () {
    useSpecFolder();
    writeSpec('sea.feature', PB_SPEC);
    expect(TestingCatalog::scenario('PB-07'))->toBeNull();

    writeSpec('sea.feature', PB_SPEC."\n\n    @scenario:PB-07\n    Scenario: A brand new check\n      When she opens Past papers\n      Then something new shows\n");

    expect(TestingCatalog::scenario('PB-07'))->not->toBeNull()
        ->and(TestingCatalog::scenario('PB-07')['title'])->toBe('A brand new check');
})->group('scenario:UT-11');

it('shows each scenario against the verification ledger', function () {
    useSpecFolder();
    writeSpec('sea.feature', PB_SPEC);
    $hash = GherkinScenarios::find('PB-05')['spec_hash'];

    file_put_contents(specFolder().'/verifications.yml', "- scenario: PB-05\n  verified_at: 2026-12-31\n  commit: abc1234\n  spec_hash: {$hash}\n- scenario: PB-24\n  verified_at: 2026-12-01\n  commit: abc1234\n  spec_hash: 000000000000\n");
    TestingCatalog::flush();

    expect(TestingCatalog::scenario('PB-05')['ledger']['state'])->toBe('verified');
    expect(TestingCatalog::scenario('PB-24')['ledger']['state'])->toBe('changed');
})->group('scenario:UT-11');

it('hashes a scenario exactly as specs:trace does, so the ledger and the tool agree', function () {
    // The real specs: every ledger row whose spec is untouched matches the tool's hash.
    $ledger = TestingCatalog::ledger();
    $matches = collect($ledger)->filter(fn ($row, $id) => (GherkinScenarios::find($id)['spec_hash'] ?? null) === ($row['spec_hash'] ?? null));

    expect(ScenarioFingerprint::hashText("Scenario: A\n  When x\n"))->toBe(substr(sha1('Scenario: A When x'), 0, 12));
    expect($matches)->not->toBeEmpty();
})->group('scenario:UT-11');

it('offers every live scenario of the real specs except the tool itself', function () {
    $live = collect(GherkinScenarios::live())->reject(fn ($s) => in_array($s['prefix'], FeatureMap::EXCLUDED, true));

    expect(count(TestingCatalog::allScenarios()))->toBe($live->count());
    expect(TestingCatalog::feature('UT'))->toBeNull();
})->group('scenario:UT-11');

it('records new, changed and removed scenarios and shows them as drift', function () {
    useSpecFolder();
    writeSpec('sea.feature', PB_SPEC);
    $drift = app(ScenarioDrift::class);

    $this->travelTo(now()->subDay());
    expect($drift->record()['new'])->toBe(['PB-05', 'PB-24']); // the baseline
    $this->travelBack();

    // Today: PB-05's steps change, PB-24 is retired, PB-08 is added.
    writeSpec('sea.feature', str_replace(
        ['Then she sees all 20 papers', "@scenario:PB-24\n"],
        ['Then she sees all 21 papers', "@scenario:PB-24 @retired\n"],
        PB_SPEC,
    )."\n\n    @scenario:PB-08\n    Scenario: Added today\n      When she opens Past papers\n      Then it is there\n");

    $today = $drift->record();
    expect($today)->toBe(['new' => ['PB-08'], 'changed' => ['PB-05'], 'removed' => ['PB-24']]);

    $report = $drift->report();
    expect($report['new'])->toBe(['PB-08'])
        ->and($report['changed'])->toBe(['PB-05'])
        ->and($report['removed'])->toBe(['PB-24']);
    expect($drift->badges())->toBe(['PB-05' => 'changed', 'PB-08' => 'new']);
    expect(ScenarioSnapshot::where('scenario_id', 'PB-24')->value('removed_at'))->not->toBeNull();
})->group('scenario:UT-12');

it('reports a feature with no screen mapping, and the drift command fails on it', function () {
    useSpecFolder();
    writeSpec('new.feature', "Feature: Something new\n\n  @scenario:ZZ-01\n  Scenario: It works\n    When the child opens it\n    Then it shows\n");

    expect(app(ScenarioDrift::class)->report()['unmapped'])->toBe(['ZZ']);
    expect(TestingCatalog::feature('ZZ')['group'])->toBe('Not yet mapped');

    $this->artisan('user-testing:drift')->assertExitCode(1);
})->group('scenario:UT-12');

it('drops hand-written steps as soon as their spec changes', function () {
    $entry = PlainSteps::all()['HC-01'];

    expect(PlainSteps::current('HC-01', $entry['written_for']))->not->toBeNull();
    expect(PlainSteps::current('HC-01', 'something-else'))->toBeNull();
    expect(PlainSteps::outdated())->toBe([]); // every hand-written version matches today's specs
})->group('scenario:UT-12');

it('finds each scenario\'s implementation files from the commits that name it', function () {
    $sources = ScenarioSources::for('PB-05');

    expect($sources)->toContain('app/Http/Controllers/SeaPastPaperController.php');
    expect($sources)->not->toContain('routes/web.php'); // shared by many features: ignored
})->group('scenario:UT-12');

it('maps every live feature and opens every scenario on a real screen', function () {
    expect(app(ScenarioDrift::class)->report()['unmapped'])->toBe([]);

    foreach (TestingCatalog::allScenarios() as $id => $scenario) {
        $path = strtr($scenario['start'], ['{child}' => '1', '{module}' => '1']);
        $route = rescue(fn () => Route::getRoutes()->match(Request::create($path)), null, false);

        expect($route)->not->toBeNull("{$id}: start screen {$path} is not a route");
    }
})->group('scenario:UT-12');

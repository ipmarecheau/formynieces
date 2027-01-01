<?php

namespace App\Services\UserTesting;

use Illuminate\Support\Str;
use Symfony\Component\Yaml\Yaml;

/**
 * Everything the test-drive can test: every live scenario in formynieces-spec/features, grouped
 * into features by ID prefix, each with who to sign in as, the screen to open and the demo state
 * that screen needs. Built on each request from three sources, so it keeps up with the product:
 *
 *  - GherkinScenarios: titles and steps, straight from the specs (never hand-copied);
 *  - FeatureMap: the one hand-kept layer — chooser group, start screens, demo states;
 *  - PlainSteps: optional friendlier wording, used only while its spec is unchanged.
 *
 * Scenario ids line up with the Gherkin, so a verdict maps to exactly one spec version.
 */
class TestingCatalog
{
    public const PERSONAS = ['child', 'parent', 'admin', 'guest'];

    /** Kinds: a screen to try; a behind-the-scenes rule (check its visible result); a device check. */
    public const KIND_SCREEN = 'screen';

    public const KIND_SYSTEM = 'system';

    public const KIND_DEVICE = 'device';

    /** @var array<string, array<string, mixed>>|null */
    private static ?array $features = null;

    /** @var array<string, array<string, mixed>>|null */
    private static ?array $ledger = null;

    /** The order groups appear in on the chooser. */
    public const GROUP_ORDER = FeatureMap::GROUPS;

    /**
     * @return array<string, array<string, array<string, mixed>>>
     */
    public static function byGroup(): array
    {
        $groups = [];

        foreach (static::features() as $code => $feature) {
            $groups[$feature['group']][$code] = $feature;
        }

        $ordered = [];
        foreach (static::GROUP_ORDER as $name) {
            if (isset($groups[$name])) {
                $ordered[$name] = $groups[$name];
                unset($groups[$name]);
            }
        }

        return $ordered + $groups;
    }

    /**
     * Every feature (by prefix) with its live scenarios, in spec order.
     *
     * @return array<string, array{code: string, group: string, name: string, blurb: string, file: string, mapped: bool, device?: array<string, mixed>, scenarios: array<int, array<string, mixed>>}>
     */
    public static function features(): array
    {
        if (self::$features !== null) {
            return self::$features;
        }

        $featureFiles = GherkinScenarios::features();
        $live = array_filter(GherkinScenarios::live(), fn (array $s): bool => ! in_array($s['prefix'], FeatureMap::EXCLUDED, true));
        $features = [];

        foreach ($live as $spec) {
            $prefix = $spec['prefix'];
            $map = FeatureMap::for($prefix) ?? [];

            if (! isset($features[$prefix])) {
                [$name, $blurb] = self::nameAndBlurb($spec['feature_title'], $featureFiles[$spec['file']]['narrative'] ?? '');
                $siblings = array_unique(array_map(
                    fn (array $s): string => $s['prefix'],
                    array_filter($live, fn (array $s): bool => $s['file'] === $spec['file']),
                ));

                $features[$prefix] = array_filter([
                    'code' => $prefix,
                    'group' => $map['group'] ?? 'Not yet mapped',
                    'name' => count($siblings) > 1 ? $name.' ('.$prefix.')' : $name,
                    'blurb' => $blurb,
                    'file' => $spec['file'],
                    'mapped' => $map !== [],
                    'device' => $map['device'] ?? null,
                    'scenarios' => [],
                ], fn ($v): bool => $v !== null);
            }

            $features[$prefix]['scenarios'][] = self::scenarioFrom($spec, $map);
        }

        return self::$features = $features;
    }

    /**
     * @return array<string, mixed>|null
     */
    public static function feature(string $code): ?array
    {
        return static::features()[strtoupper($code)] ?? null;
    }

    /**
     * One scenario by id, with its feature code.
     *
     * @return array<string, mixed>|null
     */
    public static function scenario(string $id): ?array
    {
        $id = strtoupper($id);
        $feature = static::feature(GherkinScenarios::prefix($id));

        foreach ($feature['scenarios'] ?? [] as $scenario) {
            if ($scenario['id'] === $id) {
                return $scenario + ['feature' => $feature['code']];
            }
        }

        return null;
    }

    /**
     * Every live scenario, flat, keyed by id.
     *
     * @return array<string, array<string, mixed>>
     */
    public static function allScenarios(): array
    {
        $all = [];

        foreach (static::features() as $feature) {
            foreach ($feature['scenarios'] as $scenario) {
                $all[$scenario['id']] = $scenario + ['feature' => $feature['code']];
            }
        }

        return $all;
    }

    /**
     * The files that implement a scenario (from git history + FeatureMap), for change tracking.
     *
     * @return array<int, string>
     */
    public static function sources(string $scenarioId): array
    {
        return ScenarioSources::for($scenarioId);
    }

    /**
     * @param  array<string, mixed>  $feature
     */
    public static function isDevice(array $feature): bool
    {
        return isset($feature['device']);
    }

    /**
     * @param  array<string, mixed>  $scenario
     */
    public static function isDelayed(array $scenario): bool
    {
        return isset($scenario['delayed']['at']);
    }

    /** Forget everything built this request (tests swap the specs folder). */
    public static function flush(): void
    {
        self::$features = null;
        self::$ledger = null;
        GherkinScenarios::flush();
        ScenarioSources::flush();
    }

    /**
     * Isaac's manual-verification ledger (formynieces-spec/verifications.yml), keyed by id.
     *
     * @return array<string, array<string, mixed>>
     */
    public static function ledger(): array
    {
        if (self::$ledger !== null) {
            return self::$ledger;
        }

        $path = (string) config('user_testing.ledger_path', base_path('formynieces-spec/verifications.yml'));
        $rows = is_file($path) ? (Yaml::parseFile($path) ?: []) : [];

        self::$ledger = [];
        foreach ($rows as $row) {
            if (isset($row['scenario'])) {
                self::$ledger[strtoupper((string) $row['scenario'])] = $row;
            }
        }

        return self::$ledger;
    }

    /**
     * Where the scenario stands in the verify ledger: never checked, checked and current, or
     * checked against an older version of the spec (re-check).
     *
     * @return array{state: string, label: string, verified_at: ?string}
     */
    public static function ledgerStatus(string $id, string $specHash): array
    {
        $row = static::ledger()[$id] ?? null;

        if ($row === null) {
            return ['state' => 'unverified', 'label' => 'Needs a first check', 'verified_at' => null];
        }

        $at = $row['verified_at'] ?? null;
        $at = is_int($at) ? date('Y-m-d', $at) : ($at === null ? null : (string) $at);

        return ($row['spec_hash'] ?? null) === $specHash
            ? ['state' => 'verified', 'label' => 'Verified '.$at, 'verified_at' => $at]
            : ['state' => 'changed', 'label' => 'Spec changed since verified '.$at, 'verified_at' => $at];
    }

    /**
     * @param  array<string, mixed>  $spec
     * @param  array<string, mixed>  $map
     * @return array<string, mixed>
     */
    private static function scenarioFrom(array $spec, array $map): array
    {
        $override = $map['scenarios'][$spec['id']] ?? [];
        $persona = $override['persona'] ?? self::inferPersona($spec, $map);
        $kind = isset($map['device']) ? self::KIND_DEVICE : (self::isBehindTheScenes($spec) ? self::KIND_SYSTEM : self::KIND_SCREEN);

        $start = $override['start']
            ?? ($map['start'][$persona] ?? null)
            ?? FeatureMap::HOME[$persona];

        $state = $override['state'] ?? ($map['state'][$persona] ?? ScenarioFixtures::DEFAULT_STATE);

        $plain = PlainSteps::current($spec['id'], $spec['spec_hash']);

        return array_filter([
            'id' => $spec['id'],
            'title' => $plain['title'] ?? Str::ucfirst($spec['title']),
            'goal' => $plain['goal'] ?? ($spec['rule'] ? 'Rule: '.$spec['rule'] : null),
            'persona' => $persona,
            'start' => $start,
            'state' => $state,
            'kind' => $kind,
            'setup' => array_merge($spec['background'], $spec['given']),
            'steps' => $plain['steps'] ?? ($spec['when'] !== [] ? $spec['when'] : ['Open the screen and look.']),
            'expects' => $plain !== null ? [$plain['expect']] : $spec['then'],
            'expect' => $plain['expect'] ?? implode('; ', $spec['then']),
            'note' => $plain['note'] ?? null,
            'plain' => $plain !== null,
            'delayed' => $override['delayed'] ?? self::featureDelay($map, $spec),
            'briefing' => ($override['briefing'] ?? $map['briefing'] ?? false) ?: null,
            'deferred' => $spec['deferred'] ?: null,
            'spec_hash' => $spec['spec_hash'],
            'gherkin' => $spec['text'],
            'ledger' => self::ledgerStatus($spec['id'], $spec['spec_hash']),
            'login' => ScenarioFixtures::credentials($spec['id']),
        ], fn ($v): bool => $v !== null);
    }

    /**
     * A feature-wide "this only happens at a set time" (e.g. class time), limited to the
     * scenarios whose wording matches the feature's `delayed_when` pattern.
     *
     * @param  array<string, mixed>  $map
     * @param  array<string, mixed>  $spec
     * @return array{at: string, label: string}|null
     */
    private static function featureDelay(array $map, array $spec): ?array
    {
        if (! isset($map['delayed'])) {
            return null;
        }

        return ! isset($map['delayed_when']) || preg_match($map['delayed_when'], $spec['text'])
            ? $map['delayed']
            : null;
    }

    /**
     * Who a scenario is about, from its own words: the actor in its When steps first, then its
     * title, then its Then/Given steps. Only personas the feature has a screen for count; the
     * feature's default persona is the fallback.
     *
     * @param  array<string, mixed>  $spec
     * @param  array<string, mixed>  $map
     */
    public static function inferPersona(array $spec, array $map): string
    {
        $available = array_keys($map['start'] ?? []);
        $fallback = $map['persona'] ?? 'child';

        foreach ([implode(' ', $spec['when']), $spec['title'], implode(' ', $spec['then']), implode(' ', $spec['given'])] as $text) {
            $actor = self::actorIn($text);

            if ($actor !== null && ($available === [] || in_array($actor, $available, true))) {
                return $actor;
            }
        }

        return $fallback;
    }

    /** The first actor named in a piece of text, by position. */
    private static function actorIn(string $text): ?string
    {
        $patterns = [
            'admin' => '/\b(admin|administrator|teacher|the team|filament)\b/i',
            'parent' => '/\b(guardian|parent|grown-up|mum|dad)\b/i',
            'guest' => '/\b(visitor|guest|signed[- ]out|not signed in|search engine|crawler|logged[- ]out)\b/i',
            // Pronouns (she/her/they) are left out on purpose: the specs use them for parents
            // and children alike, so they say nothing about who is acting.
            'child' => '/\b(student|child|children|kid|kids|learner|pupil)\b/i',
        ];

        $best = null;
        $bestAt = PHP_INT_MAX;

        foreach ($patterns as $persona => $pattern) {
            if (preg_match($pattern, $text, $m, PREG_OFFSET_CAPTURE) && $m[0][1] < $bestAt) {
                $best = $persona;
                $bestAt = $m[0][1];
            }
        }

        return $best;
    }

    /**
     * A scenario nobody performs on a screen — a job, a rule, a calculation — reads like
     * "When the nightly job runs" / "When her pace is calculated". The tester checks its
     * visible result on the feature's screen instead.
     *
     * @param  array<string, mixed>  $spec
     */
    private static function isBehindTheScenes(array $spec): bool
    {
        $when = implode(' ', $spec['when']);

        if ($when === '' || preg_match('/\b(job|runs|is run|scheduler|cron|rollover|is calculated|are calculated|is computed|is imported|is re-imported|recalculat\w*|sweep|nightly|is generated|fires|is sent|are sent|webhook)\b/i', $when)) {
            return true;
        }

        // Someone does something on a screen: an actor (even just "she"/"they") or a UI verb.
        return ! preg_match('/\b(she|he|they|you|her|his|their|student|child|kid|guardian|parent|grown-up|admin|teacher|visitor|opens?|taps?|clicks?|types?|chooses?|submits?|visits?|lands?|reads?|scrolls?|picks?|enters?|signs?|logs?|answers?|returns?|navigates?|presses?|drags?|uploads?|records?)\b/i', $when);
    }

    /**
     * A friendly name ("SEA past paper simulator") and blurb from the Feature line + narrative.
     *
     * @return array{0: string, 1: string}
     */
    private static function nameAndBlurb(string $title, string $narrative): array
    {
        $parts = preg_split('/\s+[—–-]\s+/u', $title, 2) ?: [$title];
        $name = trim($parts[0]);
        $blurb = trim($parts[1] ?? '');

        if ($blurb === '' && $narrative !== '') {
            $blurb = Str::limit($narrative, 160);
        }

        return [$name, Str::ucfirst($blurb)];
    }
}

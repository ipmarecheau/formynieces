<?php

namespace App\Services\UserTesting;

/**
 * Reads every scenario straight out of formynieces-spec/features/*.feature, so the test-drive is
 * always the specs as they stand today: a scenario added, edited or retired in a .feature file
 * shows up (or drops out) here on the next page load, with no catalog to keep in step by hand.
 *
 * Each scenario comes back with its feature, rule, tags, the feature's Background and its own
 * steps split into setup (Given), actions (When) and expected results (Then). The spec hash is
 * the same fingerprint specs:trace / specs:verify use, so a verdict and the ledger agree on
 * which version of a scenario was checked.
 */
class GherkinScenarios
{
    /** @var array<string, array<string, mixed>>|null */
    private static ?array $cache = null;

    /** @var array<string, array<string, mixed>>|null */
    private static ?array $featureCache = null;

    /**
     * Every scenario, live or retired, keyed by id (e.g. "PB-05").
     *
     * @return array<string, array{id: string, prefix: string, title: string, file: string, feature_title: string, feature_tags: array<int, string>, tags: array<int, string>, rule: ?string, background: array<int, array{keyword: string, text: string}>, given: array<int, string>, when: array<int, string>, then: array<int, string>, text: string, spec_hash: string, retired: bool, deferred: bool}>
     */
    public static function all(): array
    {
        if (self::$cache !== null) {
            return self::$cache;
        }

        self::$cache = [];
        self::$featureCache = [];

        foreach (self::featureFiles() as $file) {
            self::parseFile($file);
        }

        return self::$cache;
    }

    /**
     * Only the scenarios a person can still test: not @retired.
     *
     * @return array<string, array<string, mixed>>
     */
    public static function live(): array
    {
        return array_filter(self::all(), fn (array $s): bool => ! $s['retired']);
    }

    public static function find(string $id): ?array
    {
        return self::all()[strtoupper($id)] ?? null;
    }

    /**
     * Per .feature file: its title, narrative and tags.
     *
     * @return array<string, array{file: string, title: string, narrative: string, tags: array<int, string>, retired: bool}>
     */
    public static function features(): array
    {
        self::all();

        return self::$featureCache ?? [];
    }

    /** Forget the parsed specs (tests write their own .feature fixtures). */
    public static function flush(): void
    {
        self::$cache = null;
        self::$featureCache = null;
    }

    /** The specs folder; overridable in tests. */
    public static function directory(): string
    {
        return (string) config('user_testing.features_path', base_path('formynieces-spec/features'));
    }

    /**
     * @return array<int, string>
     */
    private static function featureFiles(): array
    {
        $files = glob(rtrim(self::directory(), '/').'/*.feature') ?: [];
        sort($files);

        return $files;
    }

    private static function parseFile(string $path): void
    {
        $lines = preg_split('/\R/', (string) file_get_contents($path)) ?: [];
        $count = count($lines);
        $file = basename($path);

        $featureTags = [];
        $featureTitle = '';
        $narrative = [];
        $background = [];
        $rule = null;
        $pendingTags = [];
        $section = 'preamble';

        for ($i = 0; $i < $count; $i++) {
            $line = trim($lines[$i]);

            if ($line === '' || str_starts_with($line, '#')) {
                continue;
            }

            if (str_starts_with($line, '@')) {
                $pendingTags = array_merge($pendingTags, self::tagsFrom($line));

                continue;
            }

            if (preg_match('/^Feature:\s*(.+)$/i', $line, $m)) {
                $featureTitle = trim($m[1]);
                $featureTags = $pendingTags;
                $pendingTags = [];
                $section = 'narrative';

                continue;
            }

            if (preg_match('/^Background:/i', $line)) {
                $section = 'background';
                $pendingTags = [];

                continue;
            }

            if (preg_match('/^Rule:\s*(.+)$/i', $line, $m)) {
                $rule = trim($m[1]);
                $section = 'rule';
                $pendingTags = [];

                continue;
            }

            if (preg_match('/^Scenario(?: Outline)?:\s*(.+)$/i', $line, $m)) {
                $tags = $pendingTags;
                $pendingTags = [];
                $id = self::scenarioId($tags);

                // Collect the body up to the next tag line, Scenario, Rule or end.
                $scenarioLine = $i;
                $steps = [];
                $last = 'given';
                for ($j = $i + 1; $j < $count; $j++) {
                    $next = trim($lines[$j]);
                    if (preg_match('/^(@|Scenario\b|Rule:|Background:)/i', $next)) {
                        break;
                    }
                    if (preg_match('/^(Given|When|Then|And|But|\*)\s+(.+)$/i', $next, $sm)) {
                        $keyword = strtolower($sm[1]);
                        $kind = in_array($keyword, ['given', 'when', 'then'], true) ? $keyword : $last;
                        $last = $kind;
                        $steps[$kind][] = trim($sm[2]);
                    }
                }
                $i = $j - 1;

                if ($id === null) {
                    continue; // an un-IDed scenario can't be tracked; specs:trace ignores it too
                }

                // The hashed block is exactly what specs:trace hashes: from the Scenario line up
                // to the next tag or Scenario line (comments and Rule lines included), so a
                // verdict's spec_hash and the verify ledger's spec_hash always agree.
                $block = [$lines[$scenarioLine]];
                for ($k = $scenarioLine + 1; $k < $count && ! preg_match('/^\s*(@|Scenario\b)/i', $lines[$k]); $k++) {
                    $block[] = $lines[$k];
                }
                $text = implode("\n", $block);
                $allTags = array_values(array_unique(array_merge($featureTags, $tags)));

                self::$cache[$id] = [
                    'id' => $id,
                    'prefix' => self::prefix($id),
                    'title' => trim($m[1]),
                    'file' => $file,
                    'feature_title' => $featureTitle,
                    'feature_tags' => $featureTags,
                    'tags' => $allTags,
                    'rule' => $rule,
                    'background' => $background,
                    'given' => $steps['given'] ?? [],
                    'when' => $steps['when'] ?? [],
                    'then' => $steps['then'] ?? [],
                    'text' => $text,
                    'spec_hash' => ScenarioFingerprint::hashText($text),
                    'retired' => in_array('retired', $allTags, true),
                    'deferred' => (bool) array_intersect(['roadmap', 'pending', 'wip'], $tags),
                ];

                continue;
            }

            if ($section === 'narrative') {
                $narrative[] = $line;
            } elseif ($section === 'background' && preg_match('/^(Given|When|Then|And|But|\*)\s+(.+)$/i', $line, $sm)) {
                $background[] = trim($sm[2]);
            }
        }

        self::$featureCache[$file] = [
            'file' => $file,
            'title' => $featureTitle,
            'narrative' => implode(' ', $narrative),
            'tags' => $featureTags,
            'retired' => in_array('retired', $featureTags, true),
        ];
    }

    /**
     * @param  array<int, string>  $tags
     */
    private static function scenarioId(array $tags): ?string
    {
        foreach ($tags as $tag) {
            if (preg_match('/^scenario:([A-Za-z0-9\-]+)$/i', $tag, $m)) {
                return strtoupper($m[1]);
            }
        }

        return null;
    }

    /**
     * @return array<int, string>
     */
    private static function tagsFrom(string $line): array
    {
        preg_match_all('/@([A-Za-z0-9_.:\-]+)/', $line, $m);

        return array_map('strtolower', $m[1]);
    }

    /** "PB-05" → "PB"; "BLOG-03" → "BLOG". */
    public static function prefix(string $id): string
    {
        return strtoupper((string) preg_replace('/-\d+[A-Z]?$/i', '', $id));
    }
}

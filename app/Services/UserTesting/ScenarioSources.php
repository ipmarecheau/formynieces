<?php

namespace App\Services\UserTesting;

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Process;

/**
 * Which files implement each scenario, worked out from version control instead of a hand list
 * that would rot: every commit that names a scenario ID (e.g. "PB-05") in its message maps the
 * code files it touched to that scenario; a scenario no commit names exactly falls back to every
 * commit naming its feature (e.g. "PB-"). Files that many features touch (routes/web.php, the
 * User model, layouts) are dropped, or every edit would ask for a re-test of half the app.
 *
 * The map is rebuilt once per commit (cached by HEAD) so new work is picked up automatically.
 * FeatureMap `sources` add paths by hand where history is thin.
 */
class ScenarioSources
{
    /** A file touched under more feature prefixes than this is "shared" and ignored. */
    public const SHARED_AFTER = 6;

    /** Only these paths are implementation; tests, specs and docs are not. */
    private const CODE_PATHS = ['app/', 'resources/views/', 'resources/js/', 'resources/css/', 'routes/', 'config/', 'database/migrations/'];

    /** @var array{scenario: array<string, array<int, string>>, prefix: array<string, array<int, string>>}|null */
    private static ?array $map = null;

    /**
     * Repo-relative implementation files for a scenario (existing files only).
     *
     * @return array<int, string>
     */
    public static function for(string $scenarioId): array
    {
        $id = strtoupper($scenarioId);
        $prefix = GherkinScenarios::prefix($id);
        $map = self::map();

        $files = ($map['scenario'][$id] ?? []) ?: ($map['prefix'][$prefix] ?? []);
        $files = array_merge($files, FeatureMap::for($prefix)['sources'] ?? []);
        $files = array_values(array_unique(array_filter($files, fn (string $f): bool => is_file(base_path($f)))));
        sort($files);

        return $files;
    }

    public static function flush(): void
    {
        self::$map = null;
    }

    /**
     * @return array{scenario: array<string, array<int, string>>, prefix: array<string, array<int, string>>}
     */
    private static function map(): array
    {
        if (self::$map !== null) {
            return self::$map;
        }

        $head = self::git(['rev-parse', 'HEAD']);
        $cache = storage_path('app/user-testing/sources-'.substr((string) $head, 0, 12).'.json');

        if ($head !== null && is_file($cache)) {
            return self::$map = json_decode((string) file_get_contents($cache), true);
        }

        self::$map = self::build();

        if ($head !== null) {
            File::ensureDirectoryExists(dirname($cache));
            foreach (glob(dirname($cache).'/sources-*.json') ?: [] as $old) {
                @unlink($old);
            }
            file_put_contents($cache, json_encode(self::$map));
        }

        return self::$map;
    }

    /**
     * @return array{scenario: array<string, array<int, string>>, prefix: array<string, array<int, string>>}
     */
    private static function build(): array
    {
        $log = self::git(['log', '--no-merges', '--pretty=format:@@COMMIT@@%s%n%b', '--name-only']);

        if ($log === null) {
            return ['scenario' => [], 'prefix' => []];
        }

        $known = [];
        foreach (GherkinScenarios::all() as $s) {
            $known[$s['prefix']] = true;
        }

        $byScenario = [];
        $byPrefix = [];
        $prefixesPerFile = [];

        foreach (explode('@@COMMIT@@', $log) as $commit) {
            if (trim($commit) === '') {
                continue;
            }

            $lines = preg_split('/\R/', $commit) ?: [];
            $bulletPrefixes = [];
            $files = array_values(array_filter($lines, fn (string $l): bool => self::isCode($l)));
            $message = implode("\n", array_diff($lines, $files));

            // Commit scopes are lower-case ("feat(ht-01..03,fq-07): …"): read them upper-cased too.
            if (preg_match('/^\w+\(([^)]*)\)/', $message, $scopeIds)) {
                $message .= "\n".strtoupper($scopeIds[1]);
            }

            // A bullet that opens with a feature code ("- IR island progress ring") names it.
            preg_match_all('/^\s*[-*]\s+([A-Z]{2,4})\b[^-]/m', $message, $bullets);
            foreach ($bullets[1] as $code) {
                if (isset($known[$code])) {
                    $bulletPrefixes[$code] = true;
                }
            }

            preg_match_all('/\b([A-Z]{2,4})-(\d{2})\b/', $message, $m, PREG_SET_ORDER);
            $ids = [];
            $prefixes = $bulletPrefixes;
            foreach ($m as $match) {
                if (isset($known[$match[1]])) {
                    $ids[$match[1].'-'.$match[2]] = true;
                    $prefixes[$match[1]] = true;
                }
            }

            // Ranges: "PB-05..19", "TD-01–18", "CL-01 to 11" name every scenario between.
            preg_match_all('/\b([A-Z]{2,4})-(\d{2})\s*(?:\.\.\.?|–|—|to)\s*(?:[A-Z]{2,4}-)?(\d{2})\b/u', $message, $r, PREG_SET_ORDER);
            foreach ($r as $range) {
                if (isset($known[$range[1]]) && (int) $range[3] > (int) $range[2] && (int) $range[3] - (int) $range[2] <= 80) {
                    for ($n = (int) $range[2]; $n <= (int) $range[3]; $n++) {
                        $ids[$range[1].'-'.sprintf('%02d', $n)] = true;
                    }
                    $prefixes[$range[1]] = true;
                }
            }

            // Conventional-commit scopes: "feat(pu): …", "fix(pc, ss): …" name whole features.
            if (preg_match('/^\w+\(([^)]*)\)/', $message, $scope)) {
                foreach (preg_split('/[\s,\/+]+/', strtoupper($scope[1])) ?: [] as $word) {
                    if (isset($known[$word])) {
                        $prefixes[$word] = true;
                    }
                }
            }

            foreach ($files as $file) {
                foreach (array_keys($ids) as $id) {
                    $byScenario[$id][$file] = true;
                }
                foreach (array_keys($prefixes) as $prefix) {
                    $byPrefix[$prefix][$file] = true;
                    $prefixesPerFile[$file][$prefix] = true;
                }
            }
        }

        $shared = array_keys(array_filter($prefixesPerFile, fn (array $p): bool => count($p) > self::SHARED_AFTER));
        $clean = function (array $files) use ($shared): array {
            $list = array_values(array_diff(array_keys($files), $shared));
            sort($list);

            return $list;
        };

        return [
            'scenario' => array_map($clean, $byScenario),
            'prefix' => array_map($clean, $byPrefix),
        ];
    }

    private static function isCode(string $line): bool
    {
        foreach (self::CODE_PATHS as $path) {
            if (str_starts_with($line, $path)) {
                return true;
            }
        }

        return false;
    }

    /**
     * @param  array<int, string>  $args
     */
    private static function git(array $args): ?string
    {
        $result = Process::path(base_path())->run(array_merge(ScenarioChangeLog::git(), $args));

        return $result->successful() ? trim($result->output()) : null;
    }
}

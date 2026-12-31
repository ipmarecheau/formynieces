<?php

declare(strict_types=1);

namespace App\Support;

use App\Models\Setting;

/**
 * AP-01 — the runtime pacing knobs: an admin override saved from Pacing Settings (a Setting row
 * "pacing.<key>") wins over config/pacing.php. Registered as a scoped singleton, so a request reads
 * the overrides once; put() writes one and refreshes the copy.
 */
class PacingConfig
{
    /**
     * The keys an admin may change at runtime, with their type.
     *
     * @var array<string, string>
     */
    public const KEYS = [
        'tailored_cap' => 'bool',
        'sprints_enabled' => 'bool',
        'gap_ratio' => 'float',
        'gap_snooze_weeks' => 'int',
        'velocity_weeks' => 'int',
        'min_weekly' => 'int',
        'minutes_per_level' => 'int',
        'study_days_per_week' => 'int',
        'default_daily_minutes' => 'int',
        'more_time_step_minutes' => 'int',
        'exam_window_weekly' => 'int',
        'exam_window_mix_size' => 'int',
        'buffer_weeks.standard' => 'int',
        'buffer_weeks.sprint_3m' => 'int',
        'buffer_weeks.sprint_1m' => 'int',
        'sprints.sprint_3m.topics' => 'int',
        'sprints.sprint_3m.weeks' => 'int',
        'sprints.sprint_3m.eligible_weeks' => 'int',
        'sprints.sprint_1m.topics' => 'int',
        'sprints.sprint_1m.weeks' => 'int',
        'sprints.sprint_1m.eligible_weeks' => 'int',
        'sprints.sprint_1m.max_weekly' => 'int',
        'paper_weights.Math' => 'int',
        'paper_weights.ELA' => 'int',
        'paper_weights.Writing' => 'int',
        'min_mapped_marks' => 'int',
        'share_display_min_marks' => 'int',
        'class_floor.accelerated' => 'int',
    ];

    /** @var array<string, string>|null */
    private ?array $overrides = null;

    public function get(string $key, mixed $default = null): mixed
    {
        $overrides = $this->overrides();

        if (array_key_exists($key, $overrides) && $overrides[$key] !== '') {
            return $this->cast($key, $overrides[$key]);
        }

        if (str_starts_with($key, 'class_floor.')) {
            return config('classes.groups.'.substr($key, strlen('class_floor.')).'.tailored_floor', $default);
        }

        return config("pacing.{$key}", $default);
    }

    public function int(string $key, int $default = 0): int
    {
        return (int) ($this->get($key, $default) ?? $default);
    }

    public function float(string $key, float $default = 0.0): float
    {
        return (float) ($this->get($key, $default) ?? $default);
    }

    public function bool(string $key, bool $default = false): bool
    {
        return (bool) ($this->get($key, $default) ?? $default);
    }

    /** Save an admin override (null clears it back to the config default). */
    public function put(string $key, mixed $value): void
    {
        if ($value === null || $value === '') {
            Setting::query()->where('key', "pacing.{$key}")->delete();
        } else {
            Setting::put("pacing.{$key}", is_bool($value) ? ($value ? '1' : '0') : (string) $value);
        }

        $this->overrides = null;
    }

    /** @return array<string, string> */
    private function overrides(): array
    {
        return $this->overrides ??= Setting::query()
            ->where('key', 'like', 'pacing.%')
            ->pluck('value', 'key')
            ->mapWithKeys(fn ($value, string $key): array => [substr($key, strlen('pacing.')) => (string) $value])
            ->all();
    }

    private function cast(string $key, string $value): mixed
    {
        return match (self::KEYS[$key] ?? 'string') {
            'bool' => in_array(strtolower($value), ['1', 'true', 'yes', 'on'], true),
            'int' => (int) $value,
            'float' => (float) $value,
            default => $value,
        };
    }
}

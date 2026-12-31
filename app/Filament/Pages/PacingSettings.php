<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Pages\Concerns\HasIconHeading;
use App\Models\Setting;
use App\Models\StudentJourney;
use App\Models\User;
use App\Services\Pacing\CapResolver;
use App\Support\PacingConfig;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Infolists\Components\TextEntry;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Actions;
use Filament\Schemas\Components\Form;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Illuminate\Validation\ValidationException;
use UnitEnum;

/**
 * AC-01 + AP-01 — the global weekly cap, and every runtime knob of the pace-tailored plan and the
 * SEA Sprint. Each pacing value is saved as a Setting override ("pacing.<key>") read through
 * PacingConfig; config/pacing.php stays the fallback.
 *
 * @property-read Schema $form
 */
class PacingSettings extends Page
{
    use HasIconHeading;

    protected ?string $subheading = 'Weekly caps, study time and sprints.';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::System;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedAdjustmentsHorizontal;

    protected static ?int $navigationSort = 1;

    protected string $view = 'filament.pages.pacing-settings';

    protected static ?string $navigationLabel = 'Pacing settings';

    protected static ?string $title = 'Pacing settings';

    /**
     * Every pacing field: label, min, max, help.
     *
     * @var array<string, array{0: string, 1: int|float|null, 2: int|float|null, 3: string|null}>
     */
    private const FIELDS = [
        'tailored_cap' => ['Pace-tailored weekly cap is ON', null, null, 'Off by default. Tap "Who would change?" at the top first to see whose cap moves. Sprint children always use the sprint-sized cap.'],
        'gap_ratio' => ['Tell the grown-up when needed pace exceeds actual pace ×', 1, 3, 'e.g. 1.3'],
        'velocity_weeks' => ['Actual pace: weeks looked back', 1, 8, null],
        'gap_snooze_weeks' => ['Weeks a pace note stays away after the grown-up answers', 1, 12, null],
        'min_weekly' => ['Fewest new levels a week (no class standard)', 1, 10, 'Her study time always wins if it fits fewer.'],
        'class_floor.accelerated' => ['Fewest new levels a week — Standard 5 accelerated class', 1, 10, null],
        'default_daily_minutes' => ['Planned study minutes a day (default)', 15, 120, 'Used for every child until a grown-up, admin or teacher changes it.'],
        'minutes_per_level' => ['Minutes one new level takes', 15, 240, null],
        'study_days_per_week' => ['Study days a week', 1, 7, null],
        'more_time_step_minutes' => ['"Add study time" adds (minutes a day)', 5, 60, null],
        'buffer_weeks.standard' => ['Review weeks before the exam — full syllabus', 0, 8, null],
        'buffer_weeks.sprint_3m' => ['Review weeks — 3-month sprint', 0, 8, null],
        'buffer_weeks.sprint_1m' => ['Review weeks — 1-month sprint', 0, 3, null],
        'sprints_enabled' => ['Sprints can be chosen', null, null, 'Off by default. While off, grown-ups, admins and teachers see no sprint options.'],
        'sprints.sprint_3m.topics' => ['3-month sprint: topics', 10, 90, null],
        'sprints.sprint_3m.weeks' => ['3-month sprint: weeks', 4, 26, null],
        'sprints.sprint_3m.eligible_weeks' => ['3-month sprint: can be chosen from (weeks before exam)', 1, 52, null],
        'sprints.sprint_1m.topics' => ['1-month sprint: topics', 5, 60, null],
        'sprints.sprint_1m.weeks' => ['1-month sprint: weeks', 1, 8, null],
        'sprints.sprint_1m.eligible_weeks' => ['1-month sprint: can be chosen from (weeks before exam)', 1, 26, null],
        'sprints.sprint_1m.max_weekly' => ['1-month sprint: most new levels a week', 1, 20, null],
        'exam_window_weekly' => ['Sprint review weeks: new levels a week', 0, 10, null],
        'exam_window_mix_size' => ['Sprint review weeks: exam-style questions in the daily mission', 2, 10, 'Everyone else keeps 2.'],
        'paper_weights.Math' => ['Paper weight — Maths (%)', 0, 100, 'The three weights must add up to 100.'],
        'paper_weights.ELA' => ['Paper weight — English (%)', 0, 100, null],
        'paper_weights.Writing' => ['Paper weight — Writing (%)', 0, 100, null],
        'min_mapped_marks' => ['Past-paper marks a subject needs before they drive exam yield', 0, 2000, null],
        'share_display_min_marks' => ['Mapped past-paper marks before the forecast shows "% of a paper"', 0, 5000, 'Below this the forecast never quotes a paper share.'],
    ];

    /** @var array<string, array<int, string>> the page's sections */
    private const SECTIONS = [
        'Pace-tailored weekly plan' => ['tailored_cap', 'gap_ratio', 'velocity_weeks', 'gap_snooze_weeks', 'min_weekly', 'class_floor.accelerated', 'default_daily_minutes', 'minutes_per_level', 'study_days_per_week', 'more_time_step_minutes'],
        'Review weeks' => ['buffer_weeks.standard', 'buffer_weeks.sprint_3m', 'buffer_weeks.sprint_1m'],
        'SEA Sprint' => ['sprints_enabled', 'sprints.sprint_3m.topics', 'sprints.sprint_3m.weeks', 'sprints.sprint_3m.eligible_weeks', 'sprints.sprint_1m.topics', 'sprints.sprint_1m.weeks', 'sprints.sprint_1m.eligible_weeks', 'sprints.sprint_1m.max_weekly', 'exam_window_weekly', 'exam_window_mix_size'],
        'Exam yield' => ['paper_weights.Math', 'paper_weights.ELA', 'paper_weights.Writing', 'min_mapped_marks', 'share_display_min_marks'],
    ];

    /**
     * @var array<string, mixed> | null
     */
    public ?array $data = [];

    public function mount(): void
    {
        $settings = app(PacingConfig::class);
        $state = ['weekly_module_cap' => Setting::get('weekly_module_cap', '5')];

        foreach (array_keys(self::FIELDS) as $key) {
            $state[self::field($key)] = $settings->get($key);
        }

        $this->form->fill($state);
    }

    /** TD-14 — the cap report in plain words, one tap away (the same comparison as pacing:cap-report). */
    protected function getHeaderActions(): array
    {
        return [
            Action::make('capPreview')
                ->label('Who would change?')
                ->icon(Heroicon::OutlinedUsers)
                ->color('gray')
                ->modalHeading('If the pace-tailored cap were on')
                ->modalDescription('Each child\'s weekly cap now, and what it would become. Nothing changes until you switch it on.')
                ->modalSubmitAction(false)
                ->modalCancelActionLabel('Close')
                ->schema([
                    TextEntry::make('changes')
                        ->hiddenLabel()
                        ->state(fn (): array => $this->capChanges() ?: ['Nobody\'s weekly cap would change.'])
                        ->listWithLineBreaks()
                        ->bulleted(),
                ]),
        ];
    }

    /**
     * Children whose weekly cap would move if the pace-tailored cap were switched on.
     *
     * @return list<string> e.g. "Ada Ali: 5 → 3 levels a week"
     */
    public function capChanges(): array
    {
        $caps = app(CapResolver::class);

        return User::whereIn('id', StudentJourney::query()->select('student_id'))
            ->where('role', 'student')
            ->real()
            ->orderBy('name')
            ->get()
            ->map(fn (User $student): ?string => ($now = $caps->resolveAs($student, false)) === ($on = $caps->resolveAs($student, true))
                ? null
                : "{$student->name}: {$now} → {$on} levels a week")
            ->filter()
            ->values()
            ->all();
    }

    public function form(Schema $schema): Schema
    {
        $sections = [
            Section::make('Weekly cap')->schema([
                TextInput::make('weekly_module_cap')
                    ->label('Global weekly module cap')
                    ->numeric()
                    ->minValue(1)
                    ->maxValue(20)
                    ->required(),
            ]),
        ];

        foreach (self::SECTIONS as $title => $keys) {
            $sections[] = Section::make($title)
                ->schema(array_map(fn (string $key) => $this->component($key), $keys))
                ->columns(['default' => 1, 'md' => 2])
                ->collapsible();
        }

        return $schema
            ->components([
                Form::make($sections)
                    ->livewireSubmitHandler('save')
                    ->footer([
                        Actions::make([
                            Action::make('save')
                                ->submit('save')
                                ->keyBindings(['mod+s']),
                        ]),
                    ]),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $data = $this->form->getState();

        $weights = array_sum(array_map(fn (string $group): int => (int) $data[self::field("paper_weights.{$group}")], ['Math', 'ELA', 'Writing']));
        if ($weights !== 100) {
            throw ValidationException::withMessages(['data.'.self::field('paper_weights.Math') => "The three paper weights add up to {$weights}; they must add up to 100."]);
        }

        // L-6: each sprint keeps teaching weeks after its review weeks, and can be chosen at least
        // its own length before the exam.
        $errors = [];
        foreach (['sprint_3m' => '3-month', 'sprint_1m' => '1-month'] as $mode => $label) {
            $weeks = (int) $data[self::field("sprints.{$mode}.weeks")];
            if ((int) $data[self::field("buffer_weeks.{$mode}")] >= $weeks) {
                $errors['data.'.self::field("buffer_weeks.{$mode}")] = "The {$label} sprint's review weeks must be fewer than its {$weeks} weeks.";
            }
            if ((int) $data[self::field("sprints.{$mode}.eligible_weeks")] < $weeks) {
                $errors['data.'.self::field("sprints.{$mode}.eligible_weeks")] = "The {$label} sprint must open at least {$weeks} weeks (its own length) before the exam.";
            }
        }
        if ($errors !== []) {
            throw ValidationException::withMessages($errors);
        }

        Setting::put('weekly_module_cap', (string) $data['weekly_module_cap']);

        $settings = app(PacingConfig::class);
        foreach (array_keys(self::FIELDS) as $key) {
            $value = $data[self::field($key)] ?? null;
            // Only an admin's change becomes an override; a value equal to the default stays unset.
            $default = str_starts_with($key, 'class_floor.')
                ? config('classes.groups.'.substr($key, strlen('class_floor.')).'.tailored_floor')
                : config("pacing.{$key}");
            $settings->put($key, $value == $default ? null : $value);
        }

        Notification::make()
            ->success()
            ->title('Pacing settings saved')
            ->send();
    }

    /** "buffer_weeks.standard" → "buffer_weeks__standard" (a dot would nest the form state). */
    public static function field(string $key): string
    {
        return str_replace('.', '__', $key);
    }

    private function component(string $key): Toggle|TextInput
    {
        [$label, $min, $max, $help] = self::FIELDS[$key];

        if ((PacingConfig::KEYS[$key] ?? null) === 'bool') {
            return Toggle::make(self::field($key))->label($label)->helperText($help);
        }

        $input = TextInput::make(self::field($key))
            ->label($label)
            ->numeric()
            ->required()
            ->helperText($help)
            ->minValue($min)
            ->maxValue($max);

        return (PacingConfig::KEYS[$key] ?? null) === 'float' ? $input->step(0.05) : $input->integer();
    }
}

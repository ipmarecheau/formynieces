<?php

use App\Filament\Pages\Gradebook;
use App\Filament\Pages\PacingSettings;
use App\Filament\Resources\StudentPlans\Pages\ListStudentPlans;
use App\Models\Setting;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Pacing\CapResolver;
use App\Services\Pacing\PaceCalculator;
use App\Support\PacingConfig;
use Database\Seeders\ModulePrerequisiteSeeder;
use Database\Seeders\SyllabusModuleSeeder;
use Filament\Actions\Testing\TestAction;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/**
 * AP — the admin runs pacing and sprints: runtime knobs, a read-only cap report, a Student plans
 * roster. CV — the teacher (Isaac, in the admin panel) sees and steers each child's plan from the
 * class Gradebook. Every change goes through SprintPlanner / PaceCalculator.
 */
beforeEach(function () {
    Carbon::setTestNow(Carbon::parse('2027-01-04 09:00'));
    $this->seed(SyllabusModuleSeeder::class);
    $this->seed(ModulePrerequisiteSeeder::class);
    config(['pacing.sprints_enabled' => true]);
    $this->admin = User::factory()->create(['role' => 'admin', 'name' => 'Isaac Admin']);
    $this->actingAs($this->admin);
});

afterEach(function () {
    Carbon::setTestNow();
});

/** A child in a class with a journey; $weeksToExam to her SEA date. */
function apChild(string $name, int $weeksToExam = 5, string $group = 'accelerated'): User
{
    $guardian = User::factory()->create(['role' => 'guardian']);
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => $name, 'class_group' => $group]);
    StudentJourney::create([
        'student_id' => $child->id,
        'journey_start' => Carbon::today()->subWeeks(6)->toDateString(),
        'exam_date' => Carbon::today()->addWeeks($weeksToExam)->toDateString(),
    ]);

    return $child;
}

it('lets the admin tune the pacing knobs at runtime, with config as the fallback', function () {
    expect(app(PacingConfig::class)->float('gap_ratio'))->toBe(1.3);

    Livewire::test(PacingSettings::class)
        ->assertSee('SEA Sprint')
        ->fillForm([
            PacingSettings::field('gap_ratio') => 1.5,
            PacingSettings::field('buffer_weeks.standard') => 3,
            PacingSettings::field('sprints.sprint_1m.eligible_weeks') => 8,
            PacingSettings::field('class_floor.accelerated') => 5,
            PacingSettings::field('default_daily_minutes') => 45,
            PacingSettings::field('tailored_cap') => true,
        ])
        ->call('save')
        ->assertHasNoFormErrors()
        ->assertNotified();

    $settings = new PacingConfig;
    expect($settings->float('gap_ratio'))->toBe(1.5)
        ->and($settings->int('buffer_weeks.standard'))->toBe(3)
        ->and($settings->int('sprints.sprint_1m.eligible_weeks'))->toBe(8)
        ->and($settings->int('class_floor.accelerated'))->toBe(5)
        ->and($settings->int('default_daily_minutes'))->toBe(45)
        ->and($settings->bool('tailored_cap'))->toBeTrue()
        ->and(Setting::where('key', 'pacing.gap_snooze_weeks')->exists())->toBeFalse();   // unchanged: config stays in charge

    // Paper weights must add up to 100; out-of-range values are refused.
    Livewire::test(PacingSettings::class)
        ->fillForm([PacingSettings::field('paper_weights.Math') => 60])
        ->call('save')
        ->assertHasErrors(['data.'.PacingSettings::field('paper_weights.Math')]);
    Livewire::test(PacingSettings::class)
        ->fillForm([PacingSettings::field('default_daily_minutes') => 500])
        ->call('save')
        ->assertHasFormErrors([PacingSettings::field('default_daily_minutes') => 'max']);
    expect((new PacingConfig)->int('paper_weights.Math'))->toBe(50);

    // L-6: review weeks fewer than the sprint's weeks; it opens at least its own length out.
    Livewire::test(PacingSettings::class)
        ->fillForm([PacingSettings::field('buffer_weeks.sprint_1m') => 3, PacingSettings::field('sprints.sprint_1m.weeks') => 3])
        ->call('save')
        ->assertHasErrors(['data.'.PacingSettings::field('buffer_weeks.sprint_1m')]);
    Livewire::test(PacingSettings::class)
        ->fillForm([PacingSettings::field('sprints.sprint_3m.eligible_weeks') => 10])
        ->call('save')
        ->assertHasErrors(['data.'.PacingSettings::field('sprints.sprint_3m.eligible_weeks')]);

    // M-3: sprints ship off; the admin switches them on here.
    config(['pacing.sprints_enabled' => false]);
    Livewire::test(PacingSettings::class)
        ->fillForm([PacingSettings::field('sprints_enabled') => true])
        ->call('save')
        ->assertHasNoFormErrors();
    expect((new PacingConfig)->bool('sprints_enabled'))->toBeTrue();
})->group('scenario:AP-01');

it('reports each student\'s cap with the tailored switch off and on, changing nothing', function () {
    $child = apChild('Cara Capreport', weeksToExam: 12);
    $child->update(['class_group' => null]);
    $before = StudentJourney::where('student_id', $child->id)->first()->getAttributes();

    $this->artisan('pacing:cap-report')
        ->expectsOutputToContain('Cara Capreport')
        ->expectsOutputToContain('would change. Tailored cap is currently OFF.')
        ->assertSuccessful();

    expect(app(CapResolver::class)->resolveAs($child, false))->toBe(5)
        ->and(app(CapResolver::class)->resolveAs($child, true))->toBe(6)   // 90 left over 10 teaching weeks needs 9; an hour a day fits 6
        ->and(StudentJourney::where('student_id', $child->id)->first()->getAttributes())->toBe($before);

    // A child whose exam has passed shows no needed/actual pace (not 0).
    StudentJourney::where('student_id', $child->id)->update(['exam_date' => Carbon::today()->subWeek()->toDateString()]);
    app(PaceCalculator::class)->forget();
    $this->artisan('pacing:cap-report')
        ->expectsTable(
            ['ID', 'Student', 'Class', 'Plan', 'Cap now (off)', 'Cap if on', 'Change', 'Needed/wk', 'Actual/wk', 'Gap flag'],
            [[$child->id, 'Cara Capreport', '—', 'standard', 5, 5, '=', '—', '—', '']],
        )
        ->assertSuccessful();
})->group('scenario:AP-02');

it('manages each child\'s plan from the Student plans roster, recording who changed it', function () {
    $sprinter = apChild('Sana Sprint');
    $steady = apChild('Tia Steady', weeksToExam: 30);

    Livewire::test(ListStudentPlans::class)
        ->assertCanSeeTableRecords(StudentJourney::all())
        ->assertSee('Sana Sprint')
        ->assertTableColumnStateSet('pace', 'Standard cap', StudentJourney::where('student_id', $steady->id)->first())
        ->callAction(TestAction::make('changePlan')->table(StudentJourney::where('student_id', $sprinter->id)->first()), ['plan_mode' => 'sprint_1m'])
        ->assertNotified();

    $journey = StudentJourney::where('student_id', $sprinter->id)->first();
    expect($journey->plan_mode)->toBe('sprint_1m')
        ->and($journey->sprint_module_ids)->toHaveCount(25)
        ->and($journey->plan_changed_by)->toBe($this->admin->id);

    // A sprint outside its window is refused with the reason.
    Livewire::test(ListStudentPlans::class)
        ->callAction(TestAction::make('changePlan')->table(StudentJourney::where('student_id', $steady->id)->first()), ['plan_mode' => 'sprint_3m'])
        ->assertNotified('Plan not changed');
    expect(StudentJourney::where('student_id', $steady->id)->value('plan_mode'))->toBe('standard');

    // Filters, regenerate, daily minutes, back to standard.
    Livewire::test(ListStudentPlans::class)
        ->filterTable('on_sprint')
        ->assertCanSeeTableRecords([$journey])
        ->assertCanNotSeeTableRecords([StudentJourney::where('student_id', $steady->id)->first()]);

    StudentProgress::create(['student_id' => $sprinter->id, 'module_id' => $journey->sprint_module_ids[0], 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);
    Livewire::test(ListStudentPlans::class)
        ->callAction(TestAction::make('regenerateSprint')->table($journey));
    expect(StudentJourney::where('student_id', $sprinter->id)->first()->sprint_module_ids)->not->toContain($journey->sprint_module_ids[0]);

    Livewire::test(ListStudentPlans::class)
        ->callAction(TestAction::make('dailyMinutes')->table($journey), ['minutes' => 90]);
    expect(StudentJourney::where('student_id', $sprinter->id)->value('daily_minutes'))->toBe(90);

    Livewire::test(ListStudentPlans::class)
        ->assertActionVisible(TestAction::make('viewSprint')->table($journey->fresh()))
        ->callAction(TestAction::make('resetStandard')->table($journey->fresh()));
    expect(StudentJourney::where('student_id', $sprinter->id)->value('plan_mode'))->toBe('standard');
})->group('scenario:AP-03');

it('keeps the Student plans roster to admins', function () {
    $this->actingAs(User::factory()->create(['role' => 'guardian']));

    $this->get('/admin/student-plans')->assertForbidden();
})->group('scenario:AP-03');

it('shows the teacher each child\'s Voyage and plan in the class Gradebook', function () {
    $child = apChild('Vera Voyage');
    $first = SyllabusModule::orderBy('sequence_order')->first();
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $first->id, 'status' => 'mastered', 'mastered_at' => now(), 'confirmed_at' => now()]);

    Livewire::test(Gradebook::class)
        ->set('group', 'accelerated')
        ->assertSee('Voyage &amp; study plan', false)
        ->assertSeeText('Vera Voyage')
        ->assertSeeText('Island 1')
        ->assertSeeText('1/'.SyllabusModule::count().' levels')
        ->assertSeeText('Full syllabus')
        ->assertSeeText('Usual pace'); // TD-08: the card says "Usual pace" for PlanOverview's "Standard cap"
})->group('scenario:CV-01');

it('lets the teacher put a child on or off a sprint, within its window', function () {
    $near = apChild('Nia Near');
    $far = apChild('Fay Far', weeksToExam: 30);

    // T-1: each greyed option shows its own reason (Fay: both closed at 30 weeks).
    $html = Livewire::test(Gradebook::class)->set('group', 'accelerated')->html();
    expect($html)->toContain('Available from 16 weeks before the exam.')
        ->and($html)->toContain('Available from 6 weeks before the exam.')
        ->and($html)->not->toContain('title="Available');

    Livewire::test(Gradebook::class)
        ->set('group', 'accelerated')
        ->call('setPlan', $near->id, 'sprint_1m')
        ->assertNotified();
    $journey = StudentJourney::where('student_id', $near->id)->first();
    expect($journey->plan_mode)->toBe('sprint_1m')
        ->and($journey->plan_changed_by)->toBe($this->admin->id);

    Livewire::test(Gradebook::class)->set('group', 'accelerated')->call('setPlan', $far->id, 'sprint_3m')->assertNotified('Plan not changed');
    expect(StudentJourney::where('student_id', $far->id)->value('plan_mode'))->toBe('standard');

    // Only children in the class on screen can be changed.
    $other = apChild('Olu Other', group: 'foundation');
    Livewire::test(Gradebook::class)->set('group', 'accelerated')->call('setPlan', $other->id, 'sprint_1m');
    expect(StudentJourney::where('student_id', $other->id)->value('plan_mode'))->toBe('standard');

    Livewire::test(Gradebook::class)->set('group', 'accelerated')->call('setPlan', $near->id, 'standard');
    expect(StudentJourney::where('student_id', $near->id)->value('plan_mode'))->toBe('standard');

    // SS-13: with sprints off the class view offers none.
    config(['pacing.sprints_enabled' => false]);
    Livewire::test(Gradebook::class)->set('group', 'accelerated')->assertDontSeeText('1-mo sprint');
})->group('scenario:CV-02');

it('lets the teacher adjust a child\'s daily minutes, never past the guided-time cap', function () {
    $child = apChild('Mia Minutes');

    Livewire::test(Gradebook::class)->set('group', 'accelerated')->call('adjustMinutes', $child->id, 15);
    expect(StudentJourney::where('student_id', $child->id)->value('daily_minutes'))->toBe(75);

    StudentJourney::where('student_id', $child->id)->update(['daily_minutes' => 115]);
    Livewire::test(Gradebook::class)->set('group', 'accelerated')->call('adjustMinutes', $child->id, 15);
    expect(StudentJourney::where('student_id', $child->id)->value('daily_minutes'))->toBe(app(PaceCalculator::class)->guidedCapMinutes());

    // Only ±15 steps.
    Livewire::test(Gradebook::class)->set('group', 'accelerated')->call('adjustMinutes', $child->id, -100);
    expect(StudentJourney::where('student_id', $child->id)->value('daily_minutes'))->toBe(120);
})->group('scenario:CV-03');

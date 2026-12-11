<?php

use App\Models\StudentJourney;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use Illuminate\Support\Carbon;

/**
 * Browser (Playwright) verification for the screen-backed Guardian Dashboard
 * scenarios. GD-04/08 (triage weighting, drill-down buckets) render on the
 * separate progress screen and are covered by their own feature tests.
 */
function gdBrowserGuardianWithStudent(string $studentName = 'Amara Okafor'): array
{
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create([
        'role' => 'student',
        'parent_id' => $guardian->id,
        'name' => $studentName,
    ]);

    StudentJourney::create([
        'student_id' => $student->id,
        'journey_start' => Carbon::today()->subWeeks(4)->toDateString(),
        'exam_date' => Carbon::parse('2026-05-21')->toDateString(),
    ]);

    $math = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);
    SyllabusModule::factory()->create(['subject' => 'ELA', 'pacing_week' => 1]);

    WeeklyTarget::create([
        'student_id' => $student->id,
        'module_id' => $math->id,
        'week_start_date' => Carbon::today()->startOfWeek()->toDateString(),
        'is_completed' => false,
    ]);

    return compact('guardian', 'student');
}

it('GD-07: the dashboard is headed by the child it is about', function () {
    ['guardian' => $guardian] = gdBrowserGuardianWithStudent('Amara Okafor');
    $this->actingAs($guardian);

    $page = visit('/guardian/dashboard');

    $page->assertNoJavascriptErrors()
        ->assertSee('Amara Okafor')  // headed by the student's name
        ->assertSee('This week');    // and the week it covers
});

it('GD-09: the guardian has journey controls on the dashboard, and no reward grants', function () {
    ['guardian' => $guardian] = gdBrowserGuardianWithStudent();
    $this->actingAs($guardian);

    // Controls live in the "Consistency & controls" section (?section=rewards).
    $page = visit('/guardian/dashboard?section=rewards');

    $page->assertNoJavascriptErrors()
        ->assertSee('Pause journey')      // an honest-layer control lives here
        ->assertDontSee('Grant a reward') // the streak-reward economy is gone
        ->assertDontSee('Perks in the Locker');
});

it('GD-11: every pace figure is labelled so it cannot be misread', function () {
    ['guardian' => $guardian] = gdBrowserGuardianWithStudent();
    $this->actingAs($guardian);

    // Numbers state what they count and carry exam-weight labels, never bare.
    visit('/guardian/dashboard')->assertNoJavascriptErrors()
        ->assertSee("This week's target");

    // The exam-weighted pace bars live on the Pace tab.
    visit('/guardian/dashboard?section=pace')->assertNoJavascriptErrors()
        ->assertSee('% of the exam')
        ->assertSee('Modules mastered against plan');
});

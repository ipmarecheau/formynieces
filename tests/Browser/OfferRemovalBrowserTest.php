<?php

use App\Models\StudentJourney;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use Illuminate\Support\Carbon;

/**
 * Browser (Playwright) verification that NO artifact of the removed free-tier/trial
 * offer or the streak-reward economy survives on the real rendered surfaces. The
 * single paid "enrolled" model has no upgrade wall, no trial, and no Captain's Locker,
 * perks, shore leave, anchor, tailwind or lifebuoy. The raw streak counter stays.
 */
beforeEach(function () {
    Carbon::setTestNow(Carbon::parse('2026-08-18 09:00')); // Tuesday morning brief
});

/** Terms that must never appear on any surface again. */
function offerRemovalForbiddenTerms(): array
{
    return [
        // streak economy
        "Captain's Locker", 'Shore Leave', 'Tailwind', 'Lifebuoy', 'joining gift', 'Perks in the Locker',
        // free-tier / trial offer
        'free month', 'Start free', 'free tier', 'Grant a reward',
    ];
}

it('student Voyage shows streaks but no Locker tab or perks', function () {
    $this->actingAs(User::factory()->create(['role' => 'student']));

    $page = visit('/voyage');

    $page->assertNoJavascriptErrors()
        ->assertSee('Orders')     // the Captain's Orders brief still renders
        ->assertSee("Ship's Log")    // the streak Ship's Log tab stays
        ->assertDontSee('Locker');

    foreach (offerRemovalForbiddenTerms() as $term) {
        $page->assertDontSee($term);
    }
});

it('the student welcome greets and sets sail, with no joining perks', function () {
    $student = User::create([
        'name' => 'Amara', 'email' => 'welcome-'.uniqid().'@s.local',
        'password' => bcrypt('x'), 'role' => 'student', 'onboarding_completed_at' => now(),
    ]);
    $this->actingAs($student);

    $page = visit('/welcome');

    $page->assertNoJavascriptErrors()
        ->assertSee('Ahoy, Amara')       // /welcome now lands on the Voyage greeting
        ->assertDontSee('joining gift')
        ->assertDontSee('Freeze all streaks')
        ->assertDontSee('Lifebuoy');
});

it('the guardian dashboard has controls but no reward economy or trial/upgrade copy', function () {
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Amara Okafor']);
    StudentJourney::create([
        'student_id' => $student->id,
        'journey_start' => Carbon::today()->subWeeks(4)->toDateString(),
        'exam_date' => Carbon::parse('2026-05-21')->toDateString(),
    ]);
    $math = SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);
    WeeklyTarget::create([
        'student_id' => $student->id,
        'module_id' => $math->id,
        'week_start_date' => Carbon::today()->startOfWeek()->toDateString(),
        'is_completed' => false,
    ]);
    $this->actingAs($guardian);

    // PU redesign: the controls live on Progress under "Pause or retake".
    $page = visit('/guardian/progress');

    $page->assertNoJavascriptErrors()
        ->assertSee('Pause or retake'); // honest-layer controls remain

    foreach (offerRemovalForbiddenTerms() as $term) {
        $page->assertDontSee($term);
    }
});

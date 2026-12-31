<?php

use App\Models\StudentJourney;
use App\Models\SyllabusModule;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;

/**
 * Repro for the reported bug: on the Voyage, Smooth's "How to sail" guide's
 * "Got it!" button does nothing. The interactive tour is gone (TP-01: tips replace
 * the tour); the first-visit overlay is now Smooth's daily briefing, and the guide
 * waits while it is due (one pop-up per visit). Checks the guide opens and dismisses
 * once she has been briefed, and is never stacked under the briefing.
 */
function vgStudent(bool $tourSeen, bool $briefed = true): User
{
    $student = User::create([
        'name' => 'Amara',
        'email' => 'vg-'.uniqid().'@students.local',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(),
        'seen_guides' => $tourSeen ? ['tour'] : [],
        'tour_stage' => $tourSeen ? 'done' : 'overworld',
    ]);
    StudentJourney::create([
        'student_id' => $student->id,
        'journey_start' => Carbon::today()->subWeeks(2)->toDateString(),
        'exam_date' => '2026-05-21',
    ]);
    SyllabusModule::factory()->create(['subject' => 'Math', 'pacing_week' => 1]);

    if ($briefed) {
        // Today's briefing already seen (as SmoothBriefing::dismiss() records it).
        Cache::forever("smooth-briefed:{$student->id}", Carbon::today()->toDateString());
    }

    return $student;
}

it('dismisses the voyage guide with Got it! when the tour is NOT on the page', function () {
    $this->actingAs(vgStudent(tourSeen: true));

    // TP-01: a first visit offers the tip; "Show me" opens it, "Got it!" closes it for good.
    $page = visit('/voyage');
    $page->assertSee('How to sail your Voyage')
        ->click('Show me')
        ->assertSee('Got it! 🐢')
        ->click('Got it! 🐢')
        ->assertDontSee('How to sail your Voyage')
        ->assertNoJavascriptErrors();
});

it('does not stack the how-to-sail guide over the tour on a first visit', function () {
    $this->actingAs(vgStudent(tourSeen: false, briefed: false));

    // While today's briefing is still due it supersedes the guide, so the guide's
    // overlay is not on the page to collide with (the reported "Got it! does
    // nothing" was another overlay intercepting the guide button underneath).
    $page = visit('/voyage');
    $page->assertSee('Aye aye, Smooth!')            // the daily briefing is what shows
        ->assertDontSee('How to sail your Voyage')  // the guide is not stacked under it
        ->assertNoJavascriptErrors();
});

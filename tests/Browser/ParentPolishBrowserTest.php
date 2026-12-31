<?php

// tests/Browser/ParentPolishBrowserTest.php — parent polish pass: Progress in the Voyage's look stays short on a 390px phone.

use App\Models\GuardianProfile;
use App\Models\PracticeAttempt;
use App\Models\StudentGuidedTime;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Models\WritingSubmission;
use Illuminate\Support\Carbon;

/** A guardian with one active child: a running plan, a week of topics, practice, guided time and an essay. */
function ppBrowserFamily(): User
{
    $guardian = User::factory()->create(['role' => 'guardian', 'name' => 'Maria Thomas', 'email_verified_at' => now()]);
    GuardianProfile::factory()->onboarded()->create(['user_id' => $guardian->id, 'relationship' => 'mother']);
    $child = User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => 'Kemar Thomas', 'onboarding_completed_at' => now(), 'guardian_intake' => ['goals' => [], 'worries' => []]]);
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => Carbon::today()->subWeeks(3)->startOfWeek()->toDateString(), 'exam_date' => Carbon::today()->addWeeks(26)->toDateString()]);

    $week = Carbon::today()->startOfWeek()->toDateString();
    foreach (range(1, 24) as $i) {
        $m = SyllabusModule::factory()->create(['subject' => $i % 2 ? 'Math' : 'ELA', 'pacing_week' => (int) ceil($i / 4), 'sequence_order' => $i]);
        if ($i <= 4) {
            WeeklyTarget::create(['student_id' => $child->id, 'module_id' => $m->id, 'week_start_date' => $week, 'is_completed' => $i === 1]);
        }
        $status = match (true) {
            $i <= 5 => 'mastered',
            $i <= 8 => 'needs_work',
            $i <= 10 => 'inferred_mastered',
            default => null,
        };
        if ($status !== null) {
            StudentProgress::create(['student_id' => $child->id, 'module_id' => $m->id, 'status' => $status]);
        }
    }

    PracticeAttempt::factory()->count(14)->create(['student_id' => $child->id]);
    foreach ([0, 1, 9, 15] as $daysAgo) {
        StudentGuidedTime::create(['student_id' => $child->id, 'day' => today()->subDays($daysAgo)->toDateString(), 'active_seconds' => 1200]);
    }
    WritingSubmission::factory()->create(['student_id' => $child->id, 'scored_at' => now(), 'content_score' => 6, 'language_score' => 7, 'grammar_score' => 8, 'organisation_score' => 6]);

    return $guardian;
}

it('keeps Progress short on a 390px phone, in sea bands, with no sideways scroll', function () {
    $this->actingAs(ppBrowserFamily());

    $page = visit(route('guardian.progress'))->resize(390, 844);
    $page->assertNoJavascriptErrors()->assertSee('On pace for SEA?');

    $m = $page->script('(() => ({ high: document.documentElement.scrollHeight, wide: document.documentElement.scrollWidth, bands: document.querySelectorAll(".p-band").length, chips: document.querySelectorAll(".p-ic").length }))()');
    fwrite(STDERR, 'PROGRESS@390 '.json_encode($m).PHP_EOL);

    expect($m['wide'])->toBeLessThanOrEqual(390)
        // A behind child with a catch-up plan, a chart, an essay and the exam card: ~1,600px including the
        // top bar, child chips, help button and bottom-nav padding (about 320px of app chrome).
        ->and($m['high'])->toBeLessThanOrEqual(1650)
        ->and($m['bands'])->toBeGreaterThanOrEqual(2)
        ->and($m['chips'])->toBeGreaterThanOrEqual(4);
})->group('scenario:PU-07');

it('gives the wizard\'s Skip and the Tell the team button full 44px tap targets', function () {
    $parent = User::factory()->create(['role' => 'guardian', 'name' => 'New Parent', 'email_verified_at' => now()]);
    GuardianProfile::factory()->create(['user_id' => $parent->id, 'onboarding_furthest' => 'rhythm', 'relationship' => 'mother']);
    User::factory()->create(['role' => 'student', 'parent_id' => $parent->id, 'name' => 'Kemar', 'guardian_intake' => ['goals' => []]]);
    $this->actingAs($parent);

    $skip = visit(route('parent.onboard', ['step' => 'rhythm']))->resize(390, 844)
        ->script('(() => { const b = document.querySelector(".pw-skip"); return b ? [b.offsetWidth, b.offsetHeight] : null; })()');
    expect($skip)->not->toBeNull()
        ->and($skip[0])->toBeGreaterThanOrEqual(44)
        ->and($skip[1])->toBeGreaterThanOrEqual(44);

    $this->actingAs(ppBrowserFamily());
    $fab = visit(route('guardian.dashboard'))->resize(1280, 900)
        ->script('(() => { const b = document.getElementById("sshFab"); return [b.offsetWidth, b.offsetHeight]; })()');
    expect($fab[1])->toBeGreaterThanOrEqual(44);
})->group('scenario:PW-08');

<?php

use App\Models\User;

/**
 * The old three-subject /exam-agent page crashed ("Undefined array key 'English Editing'")
 * once the syllabus moved to Math + ELA. Progress replaces it; the address still works.
 */
it('sends parents from the old exam-agent page to Progress', function () {
    $this->actingAs(User::factory()->create(['role' => 'guardian']))
        ->get('/exam-agent')
        ->assertRedirect('/guardian/progress');
});

it('no longer offers children a link to the parent-only exam report', function () {
    $this->markTestSkipped('Old student dashboard (/my-map) retired for children on 2026-12-12 (child-day audit); kept until Isaac decides whether to delete it.');

    $this->actingAs(User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now()]))
        ->get('/my-map')
        ->assertOk()
        ->assertDontSee('Exam Agent Report')
        ->assertDontSee(route('exam-agent'));
});

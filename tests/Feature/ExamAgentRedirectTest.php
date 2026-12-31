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

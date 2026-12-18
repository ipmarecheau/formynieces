<?php

use App\Models\Lesson;
use App\Models\ModuleStageCompletion;
use App\Models\ReteachSession;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\LlmService;
use App\Services\Practice\Remediation;

/**
 * Loop re-audit 2 (N1, CRITICAL): after two misses in a re-teach, "Let's do it with Smooth →"
 * must open Smooth's chat panel — it used to dim the page with the panel still hidden, trapping her.
 */
beforeEach(function () {
    $this->mock(LlmService::class, fn ($m) => $m->shouldReceive('completeJson')->andReturn([]));
});

/** A child mid re-teach on a level whose lesson has one check ("Plural of city?"). */
function r2HandoffSetup(string $subject): array
{
    $child = User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now(),
        'welcomed_at' => now(), 'email_verified_at' => now(),
    ]);
    $module = SyllabusModule::create([
        'subject' => $subject, 'topic' => 'Handoff topic', 'sea_section' => 'A',
        'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
    Lesson::create(['module_id' => $module->id, 'title' => 'Handoff lesson', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'A word that ends in a consonant then y changes y to i.'],
        ['type' => 'check', 'question' => 'Plural of city?', 'options' => ['citys', 'cities', 'cityes'], 'answer' => 1,
            'explain' => 'The y becomes i and we add es.', 'rule' => 'consonant then y: change y to i and add es',
            'practiceItems' => [['prompt' => "the plural of 'baby'", 'answer' => 'babies']]],
    ]]);
    foreach (['check', 'lesson', 'tutorial'] as $stage) {
        ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => $stage, 'completed_at' => now()]);
    }
    app(Remediation::class)->start($child->id, $module->id, ReteachSession::TRIGGER_STREAK);

    return [$child, $module];
}

it('opens Smooth\'s chat after the hand-off splash, on a phone and on desktop', function (string $subject, int $width, int $height) {
    [$child, $module] = r2HandoffSetup($subject);
    $this->actingAs($child);

    $page = visit("/practice/{$module->id}/lesson")->resize($width, $height);

    $page->assertNoJavascriptErrors()
        ->click('button.lw-opt:has-text("citys")')
        ->click('button.lw-opt:has-text("cityes")')
        ->assertSee("Let's do it with Smooth")
        ->click("Let's do it with Smooth →")
        ->assertVisible('[data-testid="chat-widget"]')
        ->assertSee('the plural of')
        ->assertNoJavascriptErrors();

    // She can actually type to Smooth (the panel, not the dim layer, is on top). A right answer hands
    // the lesson back: the panel and the dim layer go away and the same check is asked again.
    $page->type('.cc-input', 'babies')
        ->click('.cc-send')
        ->assertMissing('[data-testid="chat-widget"]')
        ->click('button.lw-opt:has-text("cities")')
        ->assertSee('Yes! 🎉')
        ->assertNoJavascriptErrors();

    expect($page->script('() => getComputedStyle(document.querySelector(".cc-backdrop")).display'))->toBe('none');
})->with([
    'maths, phone' => ['Math', 390, 844],
    'english, phone' => ['ELA', 390, 844],
    'maths, desktop' => ['Math', 1280, 800],
])->group('audit-r2-loop');

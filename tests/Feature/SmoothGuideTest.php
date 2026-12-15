<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\SmoothBriefing;
use App\Livewire\SmoothGuide;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;

uses(RefreshDatabase::class);

it('offers the how-to on a first visit, opens it on "Show me", and can be dismissed', function () {
    $student = User::factory()->create(['role' => 'student', 'seen_guides' => null]);

    Livewire::actingAs($student)
        ->test(SmoothGuide::class, ['guide' => 'practice'])
        ->assertSet('offered', true)              // first visit → offered, not forced open
        ->assertSet('open', false)
        ->assertSeeText('Want a quick tip from Smooth?')
        ->call('showTip')
        ->assertSet('open', true)
        ->assertSee('How practice works')
        ->call('dismiss')
        ->assertSet('open', false);

    expect($student->fresh()->hasSeenGuide('practice'))->toBeTrue();
})->group('scenario:SG-01');

it('does not auto-open once dismissed, but can be reopened on demand', function () {
    $student = User::factory()->create(['role' => 'student', 'seen_guides' => ['practice']]);

    Livewire::actingAs($student)
        ->test(SmoothGuide::class, ['guide' => 'practice'])
        ->assertSet('open', false)                // already seen → does not nag
        ->call('reopen')
        ->assertSet('open', true)
        ->assertSee('How practice works');
})->group('scenario:SG-02');

it('practice guide explains the three levels, two attempts and first-try mastery', function () {
    $student = User::factory()->create(['role' => 'student']);

    Livewire::actingAs($student)
        ->test(SmoothGuide::class, ['guide' => 'practice'])
        ->call('showTip')
        ->assertSeeText('three rungs')   // LL-49: practice has rungs, a module is a level
        ->assertSeeText('two tries')
        ->assertSeeText('FIRST try');
})->group('scenario:SG-03');

it('voyage guide explains map progression', function () {
    $student = User::factory()->create(['role' => 'student']);

    Livewire::actingAs($student)
        ->test(SmoothGuide::class, ['guide' => 'voyage'])
        ->call('showTip')
        ->assertSeeText('glowing islands')
        ->assertSeeText('unlock the next');
})->group('scenario:SG-04');

it('island guide explains conquering stops in order', function () {
    $student = User::factory()->create(['role' => 'student']);

    Livewire::actingAs($student)
        ->test(SmoothGuide::class, ['guide' => 'island'])
        ->call('showTip')
        ->assertSeeText('follow the trail in order')
        ->assertSeeText('master the whole island');
})->group('scenario:SG-04');

it('never puts a guardian-layer metric in any guide copy', function () {
    // The child-layer rule applies to what Smooth SAYS — the guide's title and lines,
    // not the stylesheet — so assert on the content source, never the rendered CSS.
    foreach (array_keys(config('guides')) as $guide) {
        $content = config("guides.{$guide}");
        $copy = strtolower($content['title'].' '.implode(' ', $content['lines']));

        expect($copy)
            ->not->toContain('%')
            ->not->toContain('pace')
            ->not->toContain('percent')
            ->not->toContain('target');
    }
})->group('scenario:SG-05');

it('offers a first-time tip in each place a child reaches, never again once seen or dismissed', function (string $guide) {
    $student = User::factory()->create(['role' => 'student', 'seen_guides' => null]);
    session([SmoothBriefing::SESSION_KEY => today()->toDateString()]);   // today's briefing already seen

    Livewire::actingAs($student)
        ->test(SmoothGuide::class, ['guide' => $guide, 'fab' => false, 'chat' => false])
        ->assertSet('offered', true)
        ->assertSeeText('Show me')
        ->assertSeeText('No thanks')
        ->assertDontSeeHtml('class="sg-fab"')     // a tip-only placement adds no floating button
        ->call('dismiss')                         // "No thanks"
        ->assertSet('offered', false)
        ->assertDontSeeText('No thanks');

    expect($student->fresh()->hasSeenGuide($guide))->toBeTrue();

    Livewire::actingAs($student->fresh())
        ->test(SmoothGuide::class, ['guide' => $guide, 'fab' => false, 'chat' => false])
        ->assertSet('offered', false)
        ->assertDontSeeText('Want a quick tip from Smooth?');
})->with(['orders', 'island', 'lesson', 'practice', 'crew'])->group('scenario:TP-01');

it('offers at most one tip per session, and never on the Voyage while the briefing is still to come', function () {
    $student = User::factory()->create(['role' => 'student', 'seen_guides' => null]);

    // The briefing hasn't been seen today: the Voyage and Orders tips wait.
    Livewire::actingAs($student)->test(SmoothGuide::class, ['guide' => 'voyage'])->assertSet('offered', false);
    Livewire::actingAs($student)->test(SmoothGuide::class, ['guide' => 'orders', 'fab' => false, 'chat' => false])->assertSet('offered', false);

    // Elsewhere the first tip is offered — and it is the only one this session.
    Livewire::actingAs($student)->test(SmoothGuide::class, ['guide' => 'lesson', 'fab' => false])->assertSet('offered', true);
    Livewire::actingAs($student)->test(SmoothGuide::class, ['guide' => 'lesson', 'fab' => false])->assertSet('offered', true);
    Livewire::actingAs($student)->test(SmoothGuide::class, ['guide' => 'crew', 'fab' => false, 'chat' => false])->assertSet('offered', false);
})->group('child-day-audit');

it('turns off every first-visit tip when the child says no thanks', function () {
    $student = User::factory()->create(['role' => 'student', 'seen_guides' => null]);

    Livewire::actingAs($student)
        ->test(SmoothGuide::class, ['guide' => 'lesson', 'fab' => false])
        ->call('declineTips')
        ->assertSet('offered', false);

    expect($student->fresh()->seen_guides)->toContain('lesson', 'crew', 'orders', 'voyage', 'island', 'practice');
})->group('child-day-audit');

it('places the tips on Captain\'s Orders, lessons and crew chat, and offers the orders tip only once it is opened', function () {
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now(), 'seen_guides' => ['voyage']]);
    session([SmoothBriefing::SESSION_KEY => today()->toDateString()]);   // today's briefing already seen

    Livewire::actingAs($student)
        ->test(CaptainsOrders::class)
        ->assertSet('collapsed', true)            // fresh from onboarding: rolled up until opened
        ->assertDontSeeText('Your Captain’s Orders')
        ->call('toggle')
        ->assertSet('collapsed', false)
        ->assertSeeText('Want a quick tip from Smooth?');

    expect(file_get_contents(resource_path('views/livewire/lesson-walk.blade.php')))->toContain('guide="lesson"')
        ->and(file_get_contents(resource_path('views/livewire/crew-room.blade.php')))->toContain('guide="crew"');
})->group('scenario:TP-01');

it('removes the old tour: no welcome page, no tour button, no tour components', function () {
    $student = User::factory()->create(['role' => 'student', 'onboarding_completed_at' => now(), 'email_verified_at' => now()]);

    $this->actingAs($student)->get('/welcome')->assertRedirect('/voyage');
    $this->actingAs($student)->get(route('student.voyage'))->assertOk()->assertDontSeeText('Take the tour');

    foreach (['VoyageTour', 'IslandTour', 'LessonTour', 'WelcomeAboard', 'LoopCoach'] as $class) {
        expect(file_exists(app_path("Livewire/{$class}.php")))->toBeFalse();
    }
})->group('scenario:TP-01');

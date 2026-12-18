<?php

// tests/Feature/ChildOnboardingVoyageTest.php — OV-01..09, the child onboarding voyage.

use App\Livewire\DiagnosticWalk;
use App\Livewire\VoyageOnboarding;
use App\Livewire\WorldReveal;
use App\Models\User;
use App\Models\XpEvent;
use App\Services\Auth\HomeRoute;
use App\Services\Diagnostic\ItemWalk;
use App\Services\Diagnostic\SessionLifecycle;
use App\Services\Diagnostic\SessionPlanner;
use App\Support\VoyageChart;
use Database\Seeders\ElaAnchorQuestionSeeder;
use Database\Seeders\MathAnchorQuestionSeeder;
use Database\Seeders\ModulePrerequisiteSeeder;
use Database\Seeders\SyllabusModuleSeeder;
use Database\Seeders\WritingAnchorQuestionSeeder;
use Illuminate\Support\Facades\DB;
use Livewire\Livewire;

function ovStudent(array $extra = []): User
{
    return User::create(array_merge([
        'name' => 'Maya Joseph',
        'email' => 'ov-'.uniqid().'@students.smoothseas.org',
        'password' => 'secret',
        'role' => 'student',
    ], $extra));
}

function ovSeedQuiz(): void
{
    test()->seed(SyllabusModuleSeeder::class);
    test()->seed(ModulePrerequisiteSeeder::class);
    test()->seed(MathAnchorQuestionSeeder::class);
    test()->seed(ElaAnchorQuestionSeeder::class);
    test()->seed(WritingAnchorQuestionSeeder::class);
}

/** Answer the next $count quiz questions through the engine. */
function ovAnswer(int $sessionId, int $count): void
{
    $walk = new ItemWalk(new SessionPlanner);
    for ($i = 0; $i < $count; $i++) {
        $q = $walk->currentQuestion($sessionId);
        if ($q === null) {
            return;
        }
        $walk->submitAnswer($sessionId, $q['anchor_id'], DB::table('anchor_questions')->find($q['anchor_id'])->correct_index);
    }
}

function ovPlanTotal(int $sessionId): int
{
    return count(json_decode(DB::table('diagnostic_sessions')->find($sessionId)->item_plan, true));
}

it('sends a brand-new child to Smooth first, and Smooth greets them by the name they confirm', function () {
    $student = ovStudent();

    expect(app(HomeRoute::class)->for($student))->toBe(route('student.onboard'));

    Livewire::actingAs($student)->test(VoyageOnboarding::class)
        ->assertSeeText('Smooth, your first mate')
        ->assertDontSeeText('Which class are you in')
        ->assertSet('preferredName', 'Maya')
        ->set('preferredName', '  Kiki ')
        ->call('saveName')
        ->assertHasNoErrors()
        ->assertSet('stage', 'boat')
        ->assertSeeText('Nice to meet you, Kiki!')
        ->call('answerLikes', 'maths')
        ->assertSet('stage', 'boat'); // not yet: one screen at a time

    expect($student->fresh()->preferred_name)->toBe('Kiki');
})->group('scenario:OV-01');

it('sends a child who has launched their boat, or already started the quiz, to the quiz', function () {
    expect(app(HomeRoute::class)->for(ovStudent(['boat_name' => 'Sea Star'])))->toBe(route('diagnostic.intro'));

    ovSeedQuiz();
    $started = ovStudent();
    app(SessionLifecycle::class)->startOrResume($started->id);
    expect(app(HomeRoute::class)->for($started))->toBe(route('diagnostic.intro'));
})->group('scenario:OV-01');

it('will not take a blank name', function () {
    Livewire::actingAs(ovStudent())->test(VoyageOnboarding::class)
        ->set('preferredName', '   ')
        ->call('saveName')
        ->assertHasErrors(['preferredName' => 'required'])
        ->assertSet('stage', 'name');
})->group('scenario:OV-01');

it('saves the named, coloured boat and shows it on the voyage map', function () {
    $student = ovStudent(['onboarding_completed_at' => now()]);

    Livewire::actingAs($student)->test(VoyageOnboarding::class)
        ->set('stage', 'boat')
        ->set('boatName', 'Sea Star')
        ->call('chooseColour', 'coral')
        ->call('chooseColour', 'not-a-colour')
        ->assertSet('boatColour', 'coral')
        ->call('saveBoat')
        ->assertHasNoErrors()
        ->assertSet('stage', 'likes');

    expect($student->fresh())->boat_name->toBe('Sea Star')->boat_colour->toBe('coral');

    Livewire::actingAs($student->fresh())->test(WorldReveal::class)
        ->call('showMap')
        ->assertSeeText('Sea Star')
        ->assertSeeHtml('data-boat')
        ->assertSeeHtml(VoyageChart::BOAT_COLOURS['coral']);
})->group('scenario:OV-02');

it('saves each answer to the learning profile and Smooth reacts to it', function () {
    $student = ovStudent();

    Livewire::actingAs($student)->test(VoyageOnboarding::class)
        ->set('stage', 'likes')
        ->assertSeeText('Which do you like more?')
        ->call('answerLikes', 'reading')
        ->assertSet('stage', 'feel')
        ->assertSeeText('The stories on your Voyage are going to be your kind of thing')
        ->assertSeeText('How does maths feel?')
        ->call('answerMathsFeel', 'tricky')
        ->assertSet('stage', 'chart')
        ->assertSeeText('one small step at a time');

    expect($student->fresh()->learning_profile)->toBe(['likes Reading most', 'maths feels tricky']);
})->group('scenario:OV-03');

it('breaks the quiz into four legs, each break naming the island found and the questions left', function () {
    ovSeedQuiz();
    $student = ovStudent(['onboarding_completed_at' => null]);
    $sessionId = app(SessionLifecycle::class)->startOrResume($student->id);
    $total = ovPlanTotal($sessionId);
    $firstLeg = (int) round($total / 4);

    ovAnswer($sessionId, $firstLeg - 1);
    Livewire::actingAs($student)->test(DiagnosticWalk::class)->assertSet('routeBreak', 0);

    ovAnswer($sessionId, 1);
    Livewire::actingAs($student)->test(DiagnosticWalk::class)
        ->assertSet('routeBreak', 1)
        ->assertSet('routesDrawn', 1)
        ->assertSeeText('Route 1 drawn!')
        ->assertSeeText('You found Lantern Rock')
        ->assertSeeText(($total - $firstLeg).' questions to go')
        ->assertSeeText('Inking the route to Lantern Rock')
        ->assertSeeHtml('ov-draw')
        ->call('continueFromInterstitial')
        ->assertSet('routeBreak', 0)
        ->assertSet('showInterstitial', false);

    ovAnswer($sessionId, (int) round($total / 2) - $firstLeg);
    Livewire::actingAs($student)->test(DiagnosticWalk::class)
        ->assertSet('routeBreak', 2)
        ->assertSeeText('You found Palm Point');
})->group('scenario:OV-04');

it('splits any quiz length into three breaks plus the finish', function () {
    expect(VoyageChart::boundaries(28))->toBe([1 => 7, 2 => 14, 3 => 21])
        ->and(VoyageChart::breakAt(14, 28))->toBe(2)
        ->and(VoyageChart::breakAt(15, 28))->toBe(0)
        ->and(VoyageChart::routesDrawn(22, 28, false))->toBe(3)
        ->and(VoyageChart::routesDrawn(22, 28, true))->toBe(4);
})->group('scenario:OV-04');

it('keeps islands not yet reached hidden as "?" until their route is drawn', function () {
    $first = $this->blade('<x-voyage-chart :drawn="1" :named="true" />');
    expect(substr_count((string) $first, 'data-hidden-island'))->toBe(3);
    $first->assertSeeText('Lantern Rock')->assertDontSeeText('Palm Point')->assertDontSeeText('Crystal Peak');

    $all = $this->blade('<x-voyage-chart :drawn="4" :named="true" />');
    expect(substr_count((string) $all, 'data-hidden-island'))->toBe(0);
})->group('scenario:OV-05');

it('ends the quiz on the completed route with a See my world button', function () {
    ovSeedQuiz();
    $student = ovStudent(['onboarding_completed_at' => null, 'target_sea_year' => 2027]);
    $sessionId = app(SessionLifecycle::class)->startOrResume($student->id);
    ovAnswer($sessionId, 200);

    Livewire::actingAs($student)->test(DiagnosticWalk::class)
        ->assertSet('routesDrawn', 4)
        ->assertSeeText('Your route is complete!')
        ->assertSeeText('See my world')
        ->assertSee(route('student.world'), false);
})->group('scenario:OV-06');

it('plays the world reveal once, then opens on the named map with the boat at the first island', function () {
    $student = ovStudent(['onboarding_completed_at' => now(), 'boat_name' => 'Sea Star', 'preferred_name' => 'Kiki']);

    Livewire::actingAs($student)->test(WorldReveal::class)
        ->assertSet('step', 0)
        ->assertSeeText('Kiki, welcome to')
        ->assertSeeText('The Smooth Seas')
        ->assertSeeText('Explore my world');

    expect($student->fresh()->world_revealed_at)->not->toBeNull();

    $map = Livewire::actingAs($student->fresh())->test(WorldReveal::class)
        ->assertSet('step', 1)
        ->assertDontSeeText('Explore my world')
        ->assertSeeText('Sea Star is moored at Feather Isle');

    foreach (VoyageChart::ISLANDS as $island) {
        $map->assertSee($island['name']);
    }
})->group('scenario:OV-06');

it('shows still, finished frames when reduce motion is on', function () {
    $student = ovStudent(['onboarding_completed_at' => now()]);

    // The reveal and the chart switch every animation off under reduce motion; each element's
    // base style is its finished frame, so nothing is left hidden.
    Livewire::actingAs($student)->test(WorldReveal::class)
        ->assertSeeHtml('.wr-sun, .wr-isle, .wr-cloud, .wr-spark, .wr-title, .wr-smooth, .wr-go { animation: none !important; }')
        ->assertSeeHtml('.wr-cloud { position: absolute;')
        ->assertSeeHtml('opacity: 0; pointer-events: none;');

    $this->blade('<x-voyage-chart :drawn="2" :animate="2" />')
        ->assertSee('.ov-draw, .ov-pen { animation: none !important; }', false)
        ->assertSee('.ov-ink { stroke-dasharray: 100; stroke-dashoffset: 0; }', false);
})->group('scenario:OV-07');

it('saves the reminder time first and only then asks for notification permission', function () {
    $student = ovStudent(['onboarding_completed_at' => now(), 'world_revealed_at' => now()]);

    Livewire::actingAs($student)->test(WorldReveal::class)
        ->call('toReminder')
        ->assertSeeText('Your next island is waiting')
        ->assertNotDispatched('ss-ask-push')
        ->call('chooseReminder', '03:00')
        ->assertNotDispatched('ss-ask-push')
        ->assertSet('step', 2)
        ->call('chooseReminder', '17:00')
        ->assertDispatched('ss-ask-push')
        ->assertSet('step', 3);

    expect($student->fresh()->reminder_time)->toBe('17:00');
})->group('scenario:OV-08');

it('never shows a permission prompt on the website', function () {
    $student = ovStudent(['onboarding_completed_at' => now(), 'world_revealed_at' => now()]);

    $this->actingAs($student)->get(route('student.world'))
        ->assertOk()
        ->assertDontSee("addEventListener('ss-ask-push'", false)
        ->assertDontSee('requestPermissions', false);

    // Only the app shell's bridge listens for the request.
    expect(file_get_contents(resource_path('views/partials/native-app.blade.php')))
        ->toContain("window.addEventListener('ss-ask-push'");
})->group('scenario:OV-08');

it('opens a day-one chest worth +50 XP that can never pay twice', function () {
    $student = ovStudent(['onboarding_completed_at' => now(), 'world_revealed_at' => now()]);

    Livewire::actingAs($student)->test(WorldReveal::class)
        ->call('skipReminder')
        ->assertSeeHtml('Open the treasure chest')
        ->call('openChest')
        ->assertSeeText('+50 XP')
        ->assertSee(route('student.voyage'), false)
        ->call('openChest');

    // Journey audit: once the chest is open, /world is simply her Voyage — no second chest.
    Livewire::actingAs($student)->test(WorldReveal::class)
        ->assertRedirect(route('student.voyage'));

    expect(XpEvent::where('student_id', $student->id)->where('source', 'welcome')->sum('points'))->toBe(50);
})->group('scenario:OV-09');

it('draws the child\'s own boat, in their colour and with its name, on the Voyage map', function () {
    $student = User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'email_verified_at' => now(),
        'boat_name' => 'Coral Comet', 'boat_colour' => 'coral',
    ]);

    $html = $this->actingAs($student)->get(route('student.voyage'))->assertOk()->getContent();

    expect($html)->toContain('data-boat="coral"')
        ->toContain(VoyageChart::boatHex('coral'))
        ->toContain('aria-label="Coral Comet"')
        ->not->toContain('class="vy-boat" style="left: 0%; top: 0%;">⛵');
    expect(file_get_contents(resource_path('views/voyage/island.blade.php')))->toContain('<x-my-boat class="vy-boat"');
})->group('scenario:OV-10');

it('gives small screens a compact question layout with a scroll-for-more prompt', function () {
    ovSeedQuiz();
    $student = ovStudent(['onboarding_completed_at' => null, 'target_sea_year' => 2027]);
    app(SessionLifecycle::class)->startOrResume($student->id);

    Livewire::actingAs($student)->test(DiagnosticWalk::class)
        ->assertSeeHtml('@media (max-width: 480px), (max-height: 640px)')
        ->assertSeeHtml('class="dw-progress-short"')
        ->assertSeeHtml('data-scroll-more-hint')
        ->assertSeeText('More answers below');
});

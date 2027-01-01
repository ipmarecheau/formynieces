<?php

use App\Filament\Pages\Auth\Login as AdminLogin;
use App\Livewire\SmoothBriefing;
use App\Livewire\UserTesting;
use App\Models\GuardianProfile;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\VerificationRun;
use App\Services\UserTesting\ScenarioFixtures;
use Livewire\Livewire;

/*
 * UT-13..UT-16: every scenario gets its own demo family, past the gates it is not about, with a
 * login as simple as PB-05-usr / PB-05-pwd — fenced off from real families — and any scenario
 * can be found from the chooser.
 */

beforeEach(function () {
    config()->set('user_testing.impersonation', true);
    config()->set('user_testing.demo_accounts', true);
});

function mathModule(string $code, int $order): SyllabusModule
{
    return SyllabusModule::factory()->create(['code' => $code, 'sequence_order' => $order, 'subject' => 'Math']);
}

it('opens a scenario signed in as its own family, past every gate it is not about', function () {
    $this->get('/user-testing/enter/SH-01')->assertRedirect('/voyage');

    $child = auth()->user();
    expect($child->email)->toBe('sh-01-usr@qa.test')
        ->and($child->is_test)->toBeTrue()
        ->and($child->hasVerifiedEmail())->toBeTrue()
        ->and($child->onboarding_completed_at)->not->toBeNull()   // past the placement quiz
        ->and($child->boat_name)->not->toBeNull()                 // past the boat launch
        ->and($child->world_revealed_at)->not->toBeNull()         // past the world reveal
        ->and($child->pending_since)->toBeNull();                 // confirmed by their grown-up

    $parent = User::where('email', 'sh-01-par-usr@qa.test')->sole();
    expect($child->parent_id)->toBe($parent->id)
        ->and($parent->needsParentOnboarding())->toBeFalse()       // past the parent-setup wizard
        ->and(GuardianProfile::where('user_id', $parent->id)->value('onboarded_at'))->not->toBeNull();

    $this->get('/voyage')->assertOk();
})->group('scenario:UT-13');

it('builds the state a scenario needs: every Maths level conquered but Measurement', function () {
    $early = mathModule('MATH-001', 1);
    foreach (range(2, 7) as $n) {
        mathModule(sprintf('MATH-%03d', $n), $n); // the "ready" base masters the first six
    }
    $measurement = mathModule('MATH-040', 40);

    $this->get('/user-testing/enter/RQ-02')->assertRedirect('/past-papers');

    $child = auth()->user();
    expect(StudentProgress::where('student_id', $child->id)->where('module_id', $early->id)->value('status'))->toBe('mastered');
    expect(StudentProgress::where('student_id', $child->id)->where('module_id', $measurement->id)->exists())->toBeFalse();
})->group('scenario:UT-13');

it('stops just before the gate a scenario is about', function () {
    // OV: a brand-new child, before the boat launch.
    $this->get('/user-testing/enter/OV-01')->assertRedirect('/onboard');
    expect(auth()->user()->boat_name)->toBeNull()
        ->and(auth()->user()->onboarding_completed_at)->toBeNull();

    // GO-02: a parent who has not verified their email.
    $this->get('/user-testing/enter/GO-02')->assertRedirect('/verify-email');
    expect(auth()->user()->hasVerifiedEmail())->toBeFalse();

    // PW: a parent who has not finished the setup wizard.
    $this->get('/user-testing/enter/PW-01')->assertRedirect('/parent-setup');
    expect(auth()->user()->needsParentOnboarding())->toBeTrue();
})->group('scenario:UT-13');

it('keeps each scenario\'s family separate, and "Start fresh" rebuilds it from nothing', function () {
    $this->get('/user-testing/enter/SH-01');
    $first = auth()->user();
    $first->forceFill(['boat_name' => 'Changed by a tester'])->save();

    $this->get('/user-testing/enter/SH-02');
    expect(auth()->id())->not->toBe($first->id);

    $this->get('/user-testing/enter/SH-01'); // reused as the tester left it
    expect(auth()->id())->toBe($first->id)
        ->and(auth()->user()->boat_name)->toBe('Changed by a tester');

    $this->get('/user-testing/enter/SH-01?fresh=1'); // rebuilt from nothing
    expect(auth()->id())->not->toBe($first->id)
        ->and(auth()->user()->boat_name)->toBe('Sea Breeze')
        ->and(User::where('email', 'like', 'sh-01-%')->count())->toBe(2);
})->group('scenario:UT-13');

it('offers "Start fresh" in the walkthrough, reloading the preview with a rebuilt family', function () {
    Livewire::test(UserTesting::class, ['feature' => 'sh'])
        ->set('testerEmail', 'maria@example.com')
        ->set('testerName', 'Maria')
        ->assertSeeHtml('/user-testing/enter/SH-01"')
        ->call('startFresh')
        ->assertSeeHtml('/user-testing/enter/SH-01?fresh=1&amp;n=1');
})->group('scenario:UT-13');

it('signs in with the simple demo logins on the normal and child sign-in', function () {
    app(ScenarioFixtures::class)->prepare('PB-05', 'child', 'ready');

    $this->post('/login', ['email' => 'PB-05-usr', 'password' => 'PB-05-pwd'])->assertRedirect();
    expect(auth()->user()?->email)->toBe('pb-05-usr@qa.test');

    auth()->logout();
    $this->post('/login', ['email' => 'PB-05-par-usr', 'password' => 'PB-05-par-pwd'])->assertRedirect();
    expect(auth()->user()?->email)->toBe('pb-05-par-usr@qa.test');

    auth()->logout();
    $this->post('/login', ['email' => 'PB-05-usr', 'password' => 'wrong'])->assertSessionHasErrors('email');
    expect(auth()->check())->toBeFalse();
})->group('scenario:UT-14');

it('signs in with the simple demo login on the admin sign-in', function () {
    app(ScenarioFixtures::class)->prepare('AL-01', 'admin', 'ready');

    Livewire::test(AdminLogin::class)
        ->fillForm(['email' => 'AL-01-usr', 'password' => 'AL-01-pwd'])
        ->call('authenticate')
        ->assertHasNoFormErrors();

    expect(auth()->user()?->email)->toBe('al-01-usr@qa.test')
        ->and(auth()->user()->isAdmin())->toBeTrue();
})->group('scenario:UT-14');

it('shows the scenario\'s demo logins beside the steps', function () {
    Livewire::test(UserTesting::class, ['feature' => 'pb'])
        ->set('testerEmail', 'maria@example.com')
        ->set('testerName', 'Maria')
        ->call('jump', 'PB-24')
        ->assertSee('PB-24-usr')
        ->assertSee('PB-24-pwd')
        ->assertSee('PB-24-kid-usr'); // PB-24 is the parent's scenario; the child is linked
})->group('scenario:UT-14');

it('fences demo accounts off: is_test, the reserved domain, and nothing where switched off', function () {
    app(ScenarioFixtures::class)->prepare('PB-05', 'child', 'ready');

    expect(User::where('email', 'like', 'pb-05-%')->get())
        ->each(fn ($user) => $user->is_test->toBeTrue()->email->toEndWith('@qa.test'));

    config()->set('user_testing.demo_accounts', false);

    $this->get('/user-testing/enter/PB-05')->assertForbidden();
    $this->post('/login', ['email' => 'PB-05-usr', 'password' => 'PB-05-pwd'])->assertSessionHasErrors('email');
    expect(auth()->check())->toBeFalse();
    expect(fn () => app(ScenarioFixtures::class)->prepare('PB-06', 'child'))->toThrow(RuntimeException::class);
    $this->artisan('user-testing:demo-accounts --build=PB-06')->assertExitCode(1);
})->group('scenario:UT-15');

it('is off in production unless switched on', function () {
    expect(require base_path('config/user_testing.php'))->toHaveKey('demo_accounts');

    $saved = [$_SERVER['APP_ENV'] ?? null, $_ENV['APP_ENV'] ?? null, getenv('APP_ENV')];
    $_SERVER['APP_ENV'] = $_ENV['APP_ENV'] = 'production';
    putenv('APP_ENV=production');
    $config = require base_path('config/user_testing.php');
    [$_SERVER['APP_ENV'], $_ENV['APP_ENV']] = [$saved[0], $saved[1]];
    putenv('APP_ENV='.$saved[2]);

    expect($config['demo_accounts'])->toBeFalse()
        ->and($config['impersonation'])->toBeFalse();
})->group('scenario:UT-15');

it('purges demo families nobody has opened for 30 days, and only those', function () {
    $fixtures = app(ScenarioFixtures::class);
    $fixtures->prepare('PB-05', 'child', 'ready');
    $fixtures->prepare('SH-01', 'child', 'ready');
    $real = User::factory()->create(['email' => 'real@example.com', 'updated_at' => now()->subYear()]);

    User::where('email', 'like', 'pb-05-%')->update(['updated_at' => now()->subDays(31)]);

    $this->artisan('user-testing:demo-accounts --purge')->assertSuccessful();

    expect(User::where('email', 'like', 'pb-05-%')->exists())->toBeFalse()
        ->and(User::where('email', 'like', 'sh-01-%')->count())->toBe(2)
        ->and($real->fresh())->not->toBeNull();
})->group('scenario:UT-15');

it('finds any scenario by ID or words, and filters by status', function () {
    VerificationRun::factory()->create(['tester_email' => 'maria@example.com', 'scenario_id' => 'PB-05', 'feature' => 'PB', 'result' => 'worked']);

    Livewire::test(UserTesting::class)
        ->set('testerEmail', 'maria@example.com')
        ->set('testerName', 'Maria')
        ->set('search', 'PB-05')
        ->assertSee('The child sees every past paper with her best score')
        ->assertDontSee('PB-06 ')
        ->set('search', '')
        ->set('filter', 'verified')
        ->assertViewHas('matches', fn (array $matches) => collect($matches)->every(fn ($s) => $s['ledger']['state'] === 'verified'))
        ->set('filter', 'todo')
        ->assertViewHas('matches', fn (array $matches) => $matches !== [] && collect($matches)->every(fn ($s) => $s['ledger']['state'] === 'unverified' && $s['id'] !== 'PB-05'));
})->group('scenario:UT-16');

it('jumps straight to any scenario of a feature', function () {
    Livewire::test(UserTesting::class, ['feature' => 'pb'])
        ->set('testerEmail', 'maria@example.com')
        ->set('testerName', 'Maria')
        ->call('jump', 'PB-20')
        ->assertSee('PB-20')
        ->assertSet('index', 19);
})->group('scenario:UT-16');

it('clears Smooth\'s daily briefing off the screen, except in the features about it', function () {
    $this->get('/user-testing/enter/SH-01');
    expect(SmoothBriefing::pendingFor(auth()->user()))->toBeFalse();

    $this->flushSession();
    $this->get('/user-testing/enter/CO-01');
    expect(SmoothBriefing::pendingFor(auth()->user()))->toBeTrue();
})->group('scenario:UT-13');

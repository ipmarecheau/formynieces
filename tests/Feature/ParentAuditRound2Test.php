<?php

use App\Livewire\ChildLoginCard;
use App\Livewire\ClarifyChat;
use App\Livewire\DiagnosticWalk;
use App\Livewire\ExamDrillPanel;
use App\Livewire\FamilyProfileWizard;
use App\Livewire\GuardianAccount;
use App\Livewire\GuardianClassCard;
use App\Livewire\GuardianDashboard;
use App\Livewire\GuardianFamily;
use App\Livewire\GuardianLearningControls;
use App\Livewire\HomeworkPanel;
use App\Livewire\LessonWalk;
use App\Livewire\ModuleEntry;
use App\Livewire\MorningTide;
use App\Livewire\PracticeWalk;
use App\Livewire\ReteachWalk;
use App\Livewire\TutorialWalk;
use App\Models\ClassSession;
use App\Models\StudentJourney;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Guardian\ChildContext;
use App\Services\Guardian\ChildProgressReport;
use App\Services\Pacing\PauseService;
use Illuminate\Support\Carbon;
use Livewire\Attributes\Locked;
use Livewire\Features\SupportLockedProperties\CannotUpdateLockedPropertyException;
use Livewire\Livewire;

/*
 * Parent app re-audit 2 (14 Dec 2026) — N1 cross-family homework, the Livewire id-property sweep,
 * N2/N3 actions on the child on screen, N4 delete confirmation, N5/N6 first-day Home, N7–N16.
 */

function r2pGuardian(array $attrs = []): User
{
    return User::factory()->create(['role' => 'guardian'] + $attrs);
}

function r2pChild(User $guardian, string $name = 'Maya Lewis', array $attrs = []): User
{
    return User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id, 'name' => $name] + $attrs);
}

/** A child whose placement check has built a plan. */
function r2pPlacedChild(User $guardian, string $name = 'Maya Lewis'): User
{
    $child = r2pChild($guardian, $name);
    StudentJourney::create([
        'student_id' => $child->id,
        'journey_start' => Carbon::today()->subWeeks(1)->toDateString(),
        'exam_date' => Carbon::today()->addWeeks(26)->toDateString(),
    ]);

    return $child;
}

// ── N1 — homework can't be pointed at another family's child ─────────────

it('refuses a guardian who tampers with the homework panel\'s child id', function () {
    $guardian = r2pGuardian();
    $own = r2pChild($guardian);
    $stranger = r2pChild(r2pGuardian(), 'Ava Emu');

    Livewire::actingAs($guardian)
        ->test(HomeworkPanel::class, ['student' => $own])
        ->assertSee($own->name)
        ->set('studentId', $stranger->id);
})->throws(CannotUpdateLockedPropertyException::class)->group('audit-r2-parent');

it('refuses a child who flips the homework panel into the parent view', function () {
    $child = r2pChild(r2pGuardian());

    Livewire::actingAs($child)
        ->test(HomeworkPanel::class)
        ->set('asGuardian', true);
})->throws(CannotUpdateLockedPropertyException::class)->group('audit-r2-parent');

it('re-checks homework ownership on every request, not only on mount', function () {
    $guardian = r2pGuardian();
    $child = r2pChild($guardian);

    $panel = Livewire::actingAs($guardian)->test(HomeworkPanel::class, ['student' => $child]);

    // The child moves to another family between requests: the next action is refused.
    $child->update(['parent_id' => r2pGuardian()->id]);

    $panel->call('open', 1)->assertForbidden();
})->group('audit-r2-parent');

// ── The sweep: every id-style public property is locked ────────────────────

it('locks every id-style property a client could use to reach another record', function (string $component, string $property) {
    $attributes = (new ReflectionProperty($component, $property))->getAttributes(Locked::class);

    expect($attributes)->not->toBeEmpty();
})->with([
    'homework child' => [HomeworkPanel::class, 'studentId'],
    'homework view' => [HomeworkPanel::class, 'asGuardian'],
    'home child' => [GuardianDashboard::class, 'studentId'],
    'learning controls child' => [GuardianLearningControls::class, 'childId'],
    'profile wizard child' => [FamilyProfileWizard::class, 'childId'],
    'login card child' => [ChildLoginCard::class, 'childId'],
    'class card child' => [GuardianClassCard::class, 'studentId'],
    'placement check session' => [DiagnosticWalk::class, 'sessionId'],
    'reading assignment' => [MorningTide::class, 'assignmentId'],
    'reading word candidates' => [MorningTide::class, 'candidateIds'],
    'reading chosen words' => [MorningTide::class, 'chosenIds'],
    'exam drill' => [ExamDrillPanel::class, 'drillId'],
    'practice level' => [PracticeWalk::class, 'moduleId'],
    'level page' => [ModuleEntry::class, 'moduleId'],
    're-teach level' => [ReteachWalk::class, 'moduleId'],
    'tutor chat level' => [ClarifyChat::class, 'moduleId'],
    'worked examples level' => [TutorialWalk::class, 'moduleId'],
    'lesson level' => [LessonWalk::class, 'moduleId'],
])->group('audit-r2-parent');

it('refuses tampering with the login card, class card and parent controls', function (string $component, string $property, Closure $params) {
    $guardian = r2pGuardian();
    $own = r2pPlacedChild($guardian);
    $stranger = r2pChild(r2pGuardian(), 'Ava Emu');

    Livewire::actingAs($guardian)
        ->test($component, $params($own))
        ->set($property, $stranger->id);
})->with([
    'login card' => [ChildLoginCard::class, 'childId', fn (User $c) => ['childId' => $c->id]],
    'class card' => [GuardianClassCard::class, 'studentId', fn (User $c) => ['studentId' => $c->id]],
    'home' => [GuardianDashboard::class, 'studentId', fn (User $c) => []],
    'learning controls' => [GuardianLearningControls::class, 'childId', fn (User $c) => ['childId' => $c->id]],
    'profile wizard' => [FamilyProfileWizard::class, 'childId', fn (User $c) => ['childId' => $c->id]],
])->throws(CannotUpdateLockedPropertyException::class)->group('audit-r2-parent');

it('refuses a child who points the placement check at another child\'s session', function () {
    $child = r2pChild(r2pGuardian());

    Livewire::actingAs($child)->test(DiagnosticWalk::class)->set('sessionId', 999);
})->throws(CannotUpdateLockedPropertyException::class)->group('audit-r2-parent');

// ── N2 — actions land on the child on screen ──────────────────────────────

it('pauses the child the controls were rendered for, even after another tab switched child', function () {
    $guardian = r2pGuardian();
    $amy = r2pPlacedChild($guardian, 'Amy Sibling');
    $free = r2pPlacedChild($guardian, 'Free Child');

    $this->actingAs($guardian);
    app(ChildContext::class)->choose($guardian, $amy->id);

    $controls = Livewire::test(GuardianLearningControls::class)->assertSeeText("Amy's learning", false);

    // Tab B picks the other child.
    app(ChildContext::class)->choose($guardian, $free->id);

    $controls->call('pauseJourney')->assertSee('Amy&#039;s learning is paused', false);

    expect($amy->fresh()->isPaused())->toBeTrue()
        ->and($free->fresh()->isPaused())->toBeFalse();
})->group('audit-r2-parent');

it('resumes the paused child on Home, not the child another tab chose', function () {
    $guardian = r2pGuardian();
    $free = r2pPlacedChild($guardian, 'Free Child');
    $amy = r2pPlacedChild($guardian, 'Amy Sibling');
    app(PauseService::class)->pause($free);

    $this->actingAs($guardian);
    app(ChildContext::class)->choose($guardian, $free->id);

    $home = Livewire::test(GuardianDashboard::class)->assertSeeText('learning is paused')->assertSee('Free', false);

    app(ChildContext::class)->choose($guardian, $amy->id);

    $home->call('resumeJourney')
        ->assertSee('Free&#039;s learning is back on', false)
        ->assertSet('studentId', $free->id);

    expect($free->fresh()->isPaused())->toBeFalse();
})->group('audit-r2-parent');

// ── N3 — the profile wizard saves to the named child ──────────────────────

it('saves tricky areas to the child on screen and names them', function () {
    $guardian = r2pGuardian(['name' => 'Maria Thomas']);
    $first = r2pChild($guardian, 'Free Child');
    $second = r2pChild($guardian, 'Amy Sibling');
    SyllabusModule::factory()->create(['subject' => 'Math', 'topic' => 'Decimals: Place value']);

    Livewire::actingAs($guardian)
        ->test(FamilyProfileWizard::class, ['childId' => $second->id])
        ->assertSeeText('Areas Amy finds tricky?')
        ->set('weakAreas', ['Decimals'])
        ->call('save');

    expect($second->fresh()->known_weak_areas)->toBe(['Decimals'])
        ->and($first->fresh()->known_weak_areas ?? [])->toBe([]);
})->group('audit-r2-parent');

it('never writes tricky areas to another family\'s child', function () {
    $guardian = r2pGuardian(['name' => 'Maria Thomas']);
    $own = r2pChild($guardian);
    $stranger = r2pChild(r2pGuardian(), 'Ava Emu');

    Livewire::actingAs($guardian)
        ->test(FamilyProfileWizard::class, ['childId' => $stranger->id]) // a forged mount id falls back to her own child
        ->assertSet('childId', $own->id)
        ->set('weakAreas', ['Fractions'])
        ->call('save');

    expect($stranger->fresh()->known_weak_areas ?? [])->toBe([]);
})->group('audit-r2-parent');

// ── N4 — delete asks first ────────────────────────────────────────────────

it('puts the delete confirmation on the form, where Livewire honours it', function () {
    $guardian = r2pGuardian();
    r2pChild($guardian, 'Amy Sibling');

    $html = Livewire::actingAs($guardian)->test(GuardianAccount::class)->html();

    expect($html)->toMatch('/<form wire:submit="deleteAccount"\s+wire:confirm="Permanently delete your account and every linked child \(Amy\)/');
})->group('audit-r2-parent');

// ── N5/N6/N11 — a brand-new child ────────────────────────────────────────

it('leads a new child\'s Home with the sign-in steps and the login, not zeros', function () {
    $guardian = r2pGuardian();
    $child = r2pChild($guardian, 'Amy Sibling');

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        ->assertSeeText('Help Amy sign in')
        ->assertSeeText('Placement check')
        // Fix pass: the login is one tap away (the logins page), not a whole card repeated on Home.
        ->assertSee(route('guardian.children'), false)
        ->assertDontSeeText("Amy's login", false)
        ->assertDontSeeText('days active')
        ->assertDontSeeText('Topics mastered');
})->group('audit-r2-parent');

it('never reports a class that ended before the child existed', function () {
    $this->travelTo(Carbon::parse('2026-12-14 20:08', 'America/Port_of_Spain'));
    $guardian = r2pGuardian();
    ClassSession::create(['class_group' => 'accelerated', 'class_date' => '2026-12-14',
        'starts_at' => Carbon::parse('2026-12-14 18:30', 'America/Port_of_Spain'), 'ends_at' => Carbon::parse('2026-12-14 20:00', 'America/Port_of_Spain')]);
    $child = r2pPlacedChild($guardian, 'Amy Sibling');
    $child->update(['class_group' => 'accelerated']);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)->assertDontSeeText("didn't join");
    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $child->id])->assertDontSeeText("Didn't join this class");
})->group('audit-r2-parent');

it('says "Class is on now" on Home while class is running', function () {
    $this->travelTo(Carbon::parse('2026-12-14 18:40', 'America/Port_of_Spain'));
    $guardian = r2pGuardian();
    $child = r2pPlacedChild($guardian, 'Amy Sibling');
    $child->update(['class_group' => 'accelerated']);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        ->assertSee('Class is on now · Amy hasn&#039;t joined yet', false)
        ->assertSeeText('On now');
})->group('audit-r2-parent');

it('offers no pause or retake before the placement check', function () {
    $guardian = r2pGuardian();
    r2pChild($guardian, 'Amy Sibling');

    Livewire::actingAs($guardian)->test(GuardianLearningControls::class)
        ->assertSeeText('Placement check: not taken yet')
        ->assertDontSeeText('Retake')
        ->assertDontSeeHtml('wire:click="pauseJourney"')
        ->call('pauseJourney');

    expect(User::where('name', 'Amy Sibling')->first()->isPaused())->toBeFalse();
})->group('audit-r2-parent');

// ── N8/N9/N13/N14/N15/N16 ────────────────────────────────────────────────

it('takes Next topic from what the child is working on, without internal prefixes', function () {
    $guardian = r2pGuardian();
    $child = r2pPlacedChild($guardian);
    $writing = SyllabusModule::factory()->create(['subject' => 'ELA', 'pacing_week' => 1, 'topic' => 'ELA Writing: Narrative Writing']);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $writing->id, 'status' => 'needs_work']);

    $report = app(ChildProgressReport::class)->for($child);

    expect($report['next_topic'])->toBe('Writing: Narrative Writing')
        ->and($report['week']['strip'])->toHaveCount(7);
})->group('audit-r2-parent');

it('links "Set the SEA year" straight to the field', function () {
    $guardian = r2pGuardian();
    $child = r2pChild($guardian, 'Ava Emu');
    StudentJourney::create(['student_id' => $child->id, 'journey_start' => '2025-09-01', 'exam_date' => Carbon::today()->subDays(30)->toDateString()]);

    Livewire::actingAs($guardian)->test(GuardianDashboard::class)
        // Fix pass: the field now lives in Family's edit sheet, opened by ?edit={id}.
        ->assertSeeHtml(route('guardian.family', ['edit' => $child->id]).'#child-'.$child->id.'-target_sea_year');

    Livewire::actingAs($guardian)->withQueryParams(['edit' => $child->id])->test(GuardianFamily::class)
        ->assertSeeHtml('id="child-'.$child->id.'-target_sea_year"');
})->group('audit-r2-parent');

it('accepts the phone number exactly as the placeholder shows it', function () {
    $guardian = r2pGuardian();

    Livewire::actingAs($guardian)->test(GuardianAccount::class)
        ->set('phone', '+1 868 555 1234')
        ->call('updateProfile')
        ->assertHasNoErrors();

    expect($guardian->fresh()->phone)->toBe('+18685551234');
})->group('audit-r2-parent');

it('moves Log out off the phone top bar into Settings', function () {
    $guardian = r2pGuardian();
    r2pChild($guardian);

    $this->actingAs($guardian)->get(route('guardian.account'))
        ->assertOk()
        ->assertSee('Signed in as')
        ->assertDontSee('<button class="gb-logout">Log out</button>', false);
})->group('audit-r2-parent');

it('keeps the papers page when switching child from a paper\'s detail page', function () {
    $guardian = r2pGuardian();
    r2pChild($guardian, 'Free Child');
    $amy = r2pChild($guardian, 'Amy Sibling');

    $this->actingAs($guardian)
        ->get(route('guardian.child.select', ['child' => $amy->id, 'to' => 'guardian.past-papers.show']))
        ->assertRedirect(route('guardian.past-papers', $amy));
})->group('audit-r2-parent');

it('does not ask a parent to help a child sign in who already has (Kids-app code, no login streak)', function () {
    $guardian = r2pGuardian();
    $child = r2pChild($guardian, 'Kemar Joseph', ['welcomed_at' => now()]);

    $report = app(ChildProgressReport::class)->for($child);

    expect($report['stage'])->toBe('getting_started')
        ->and($report['headline'])->toBe('Kemar is getting started');
})->group('audit-r2-parent');

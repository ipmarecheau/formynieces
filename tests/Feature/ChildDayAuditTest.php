<?php

use App\Livewire\CaptainsOrders;
use App\Livewire\HomeworkPanel;
use App\Livewire\LessonWalk;
use App\Livewire\ModuleEntry;
use App\Livewire\SmoothBriefing;
use App\Livewire\WelcomeChest;
use App\Models\Lesson;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\XpEvent;
use App\Services\Auth\HomeRoute;
use App\Services\Crews\Leaderboards;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/**
 * Child-day audit fixes (2026-12-12): the Welcome back chest, one headline streak, lesson
 * resume, the conquered view, the profile menu, the day's log, and kinder empty states.
 */
function cdaChild(array $attributes = []): User
{
    return User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'world_revealed_at' => now(),
        'welcomed_at' => now(), 'email_verified_at' => now(), ...$attributes,
    ]);
}

function cdaModule(): SyllabusModule
{
    return SyllabusModule::create([
        'subject' => 'Math', 'topic' => 'Number: Place Value', 'sea_section' => 'A',
        'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'x', 'resources' => [],
    ]);
}

function cdaXp(User $student, string $source, int $points, ?string $celebrated = null): XpEvent
{
    return XpEvent::create([
        'student_id' => $student->id, 'source' => $source, 'reference' => $source.uniqid(),
        'points' => $points, 'awarded_on' => now()->toDateString(), 'celebrated_at' => $celebrated,
    ]);
}

it('opens a closed chest of prizes on Welcome back and adds them all to XP, once', function () {
    $student = cdaChild();
    cdaXp($student, 'mastery', 50, now()->subDay()->toDateTimeString());   // already celebrated
    cdaXp($student, 'introduce', 20);
    cdaXp($student, 'answer', 2);
    cdaXp($student, 'answer', 2);

    Livewire::actingAs($student)->test(WelcomeChest::class)
        ->assertSet('opened', false)
        ->assertSet('xpBefore', 50)
        ->assertSeeText('Tap the chest to see your prizes!')
        ->call('open')
        ->assertSet('opened', true)
        ->assertSet('xpAfter', 74)
        ->assertSeeText('You finished a lesson')
        ->assertSeeText('You answered questions ×2');

    expect(XpEvent::where('student_id', $student->id)->whereNull('celebrated_at')->count())->toBe(0);

    // Next visit: nothing new — the chest starts open and XP holds steady (it never goes down).
    Livewire::actingAs($student)->test(WelcomeChest::class)
        ->assertSet('opened', true)
        ->assertSet('xpBefore', 74)
        ->assertSet('xpAfter', 74)
        ->assertSeeText('Your XP is holding steady');
})->group('child-day-audit');

it('sends a returning child with unopened prizes to Welcome back', function () {
    $student = cdaChild();
    expect(app(HomeRoute::class)->for($student))->toBe(route('student.voyage'));

    cdaXp($student, 'introduce', 20);
    expect(app(HomeRoute::class)->for($student))->toBe(route('student.splash'));
})->group('child-day-audit');

it('picks a lesson up where the child left off', function () {
    $student = cdaChild();
    $module = cdaModule();
    Lesson::create(['module_id' => $module->id, 'title' => 'Place value', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'Block one.'],
        ['type' => 'check', 'question' => 'Pick B', 'options' => ['A', 'B'], 'answer' => 1],
        ['type' => 'text', 'content' => 'Block three.'],
        ['type' => 'text', 'content' => 'Block four.'],
    ]]);

    $first = Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module]);
    $correct = (int) $first->get('lessonBlocks')[1]['answer'];
    $first->call('next')->call('answerCheck', 1, $correct)->call('next')->assertSet('revealed', 3);

    // She leaves and comes back: same place, the check still counted.
    Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module])
        ->assertSet('revealed', 3)
        ->assertSet('resumedAt', 2)
        ->assertSeeText('You stopped here last time')
        ->call('next')
        ->assertSet('lessonComplete', true);

    // A finished lesson starts fresh next time.
    Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module])->assertSet('revealed', 1);
})->group('child-day-audit');

it('marks a wrong pick and lists a lesson\'s quick words', function () {
    $student = cdaChild();
    $module = cdaModule();
    Lesson::create(['module_id' => $module->id, 'title' => 'Place value', 'is_published' => true, 'blocks' => [
        ['type' => 'text', 'content' => 'Digits live in places. Quick words: digit means one of 0 to 9. place means where a digit sits.'],
        ['type' => 'check', 'question' => 'Pick B', 'options' => ['A', 'B'], 'answer' => 1],
    ]]);

    $lesson = Livewire::actingAs($student)->test(LessonWalk::class, ['module' => $module])
        ->assertSeeHtml('data-testid="quick-words"')
        ->assertSeeText('digit — one of 0 to 9');

    $wrong = 1 - (int) $lesson->get('lessonBlocks')[1]['answer'];
    $lesson->call('next')->call('answerCheck', 1, $wrong)->assertSeeHtml('is-wrong');
})->group('child-day-audit');

it('shows a conquered level as conquered even without a mastery date', function () {
    $student = cdaChild();
    $module = cdaModule();
    StudentProgress::create(['student_id' => $student->id, 'module_id' => $module->id, 'status' => 'mastered']);

    Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])
        ->assertSet('phase', 'maintained')
        ->assertSeeText('conquered Place Value', false)   // #14: the child-facing short name
        ->assertDontSeeText('How this level works');
})->group('child-day-audit');

it('puts the child\'s XP, boards and Log out behind a profile button top right', function () {
    $student = cdaChild();
    cdaXp($student, 'introduce', 20, now()->toDateTimeString());
    session([SmoothBriefing::SESSION_KEY => today()->toDateString()]);

    $this->actingAs($student)->get(route('student.voyage'))
        ->assertOk()
        ->assertSee('data-testid="profile-menu"', false)
        ->assertSeeText('20 XP')
        ->assertSee(route('student.crew'), false)
        ->assertSeeText('My XP & crew boards')
        ->assertSeeText('Log out');
})->group('child-day-audit');

it('logs the child\'s day in the evening and offers bonus tides at the weekend', function () {
    Carbon::setTestNow(Carbon::parse('2026-12-12 19:00'));   // a Saturday evening
    $student = cdaChild();
    cdaXp($student, 'introduce', 20);

    Livewire::actingAs($student)->test(CaptainsOrders::class)
        ->set('collapsed', false)
        ->assertSeeHtml('data-testid="today-log"')
        ->assertSeeText('+20 XP')
        ->assertSeeHtml('data-testid="bonus-tides"')
        ->assertSee(route('student.morning-tide'), false);
})->group('child-day-audit');

it('gives the empty homework page somewhere to go', function () {
    $student = cdaChild();

    Livewire::actingAs($student)->test(HomeworkPanel::class)
        ->assertSeeHtml('data-testid="homework-empty"')
        ->assertSee(route('student.voyage'), false);
})->group('child-day-audit');

it('gives a clashing nickname a new pairing, not a number', function () {
    $boards = app(Leaderboards::class);
    $first = cdaChild();
    $name = $boards->nickname($first);

    // Force a second child whose seed lands on the same pairing.
    $second = cdaChild();
    $second->forceFill(['nickname' => null])->save();
    User::whereKey($first->id)->update(['nickname' => $name]);

    $other = $boards->nickname($second);
    expect($other)->not->toBe($name)->and($other)->not->toMatch('/\d$/');
})->group('child-day-audit');

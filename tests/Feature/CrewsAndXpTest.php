<?php

use App\Filament\Pages\Crews;
use App\Filament\Pages\LiveClass;
use App\Livewire\CrewRoom;
use App\Livewire\GuardianClassCard;
use App\Models\ClassAttendance;
use App\Models\ClassSession;
use App\Models\Crew;
use App\Models\CrewMessage;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\XpEvent;
use App\Services\Crews\CrewBuilder;
use App\Services\Crews\CrewChat;
use App\Services\Crews\Leaderboards;
use App\Services\Crews\XpLedger;
use App\Services\Practice\RecordPracticeAttempt;
use App\Services\Safety\ChildSafetyModerator;
use App\Services\Safety\SafetyResult;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/** Phase 4 — XP-10..13, CW-01..05, CL-20. 14 Dec 2026 is a Monday; T&T time. */
function p4At(string $local): void
{
    Carbon::setTestNow(Carbon::parse($local, 'America/Port_of_Spain'));
}

function p4Child(string $name, int $seaYear = 2028): User
{
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);

    return User::factory()->create([
        'role' => 'student', 'parent_id' => $guardian->id, 'target_sea_year' => $seaYear,
        'onboarding_completed_at' => now(), 'email_verified_at' => now(), 'welcomed_at' => now(), 'name' => $name,
    ]);
}

function p4Xp(User $student, int $points, string $ref = 'x'): void
{
    XpEvent::create(['student_id' => $student->id, 'source' => 'answer', 'reference' => $ref.uniqid(), 'points' => $points, 'awarded_on' => now()->toDateString()]);
}

function p4Moderator(SafetyResult $result): void
{
    test()->mock(ChildSafetyModerator::class)->shouldReceive('moderate')->andReturn($result);
}

afterEach(fn () => Carbon::setTestNow());

/* ───────────── XP-10 ───────────── */

it('awards XP once per action across the study loop, the same for a wrong answer as a right one', function () {
    p4At('2026-12-14 16:00');
    $child = p4Child('Ava');
    $module = SyllabusModule::factory()->create();
    $question = PracticeQuestion::factory()->create(['module_id' => $module->id, 'correct_index' => 0]);

    $record = app(RecordPracticeAttempt::class);
    $record->handle($child->id, $question->id, 0);
    $record->handle($child->id, $question->id, 2);
    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module->id, 'stage' => ModuleStageCompletion::STAGE_LESSON, 'completed_at' => now()]);
    $session = ClassSession::create(['class_group' => 'foundation', 'class_date' => '2026-12-14', 'starts_at' => now(), 'ends_at' => now()->addHour()]);
    ClassAttendance::create(['class_session_id' => $session->id, 'student_id' => $child->id, 'joined_at' => now()]);
    ClassAttendance::where('class_session_id', $session->id)->first()->touch();

    $answers = XpEvent::where('student_id', $child->id)->where('source', 'answer')->get();
    expect($answers)->toHaveCount(2)
        ->and($answers->pluck('points')->unique()->all())->toBe([XpLedger::POINTS['answer']])
        ->and(XpEvent::where('student_id', $child->id)->where('source', 'introduce')->count())->toBe(1)
        ->and(XpEvent::where('student_id', $child->id)->where('source', 'class')->count())->toBe(1);

    expect(app(XpLedger::class)->award($child->id, 'class', "session:{$session->id}"))->toBeFalse();
})->group('scenario:XP-10');

it('awards mastery XP once, when the topic is first mastered', function () {
    p4At('2026-12-14 16:00');
    $child = p4Child('Ava');
    $module = SyllabusModule::factory()->create();

    $progress = StudentProgress::create(['student_id' => $child->id, 'module_id' => $module->id, 'status' => 'needs_work']);
    $progress->update(['status' => 'mastered']);
    $progress->update(['score' => 100]);

    expect(XpEvent::where('student_id', $child->id)->where('source', 'mastery')->sum('points'))->toBe(XpLedger::POINTS['mastery']);
})->group('scenario:XP-10');

/* ───────────── XP-11 / XP-12 ───────────── */

it('ranks the class by this week\'s XP, top 10 plus the viewer, by nickname', function () {
    p4At('2026-12-16 16:00');
    $children = collect(range(1, 12))->map(fn (int $i) => tap(p4Child("Child {$i}"), fn (User $c) => p4Xp($c, 100 - $i)));
    $last = $children->last();

    $board = app(Leaderboards::class)->individual('foundation', $last);

    expect($board)->toHaveCount(11)
        ->and($board->first()['rank'])->toBe(1)
        ->and($board->last())->toMatchArray(['rank' => 12, 'me' => true])
        ->and($board->pluck('name')->implode(' '))->not->toContain('Child');

    $nickname = $board->first()['name'];
    expect(app(Leaderboards::class)->individual('foundation')->first()['name'])->toBe($nickname);
})->group('scenario:XP-11', 'scenario:XP-12');

it('resets the weekly board on Monday while lifetime XP is kept', function () {
    p4At('2026-12-18 16:00');
    $child = p4Child('Ava');
    p4Xp($child, 50);

    p4At('2026-12-21 09:00');
    $boards = app(Leaderboards::class);

    expect($boards->weeklyXp($child))->toBe(0)->and($boards->lifetimeXp($child))->toBe(50);
})->group('scenario:XP-11');

it('scores a crew by its members\' average, so crew size does not matter', function () {
    p4At('2026-12-16 16:00');
    [$a, $b, $c] = [p4Child('A'), p4Child('B'), p4Child('C')];
    p4Xp($a, 60);
    p4Xp($b, 20);
    p4Xp($c, 50);
    Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins'])->members()->attach([$a->id, $b->id]);
    Crew::create(['class_group' => 'foundation', 'name' => 'Turtles'])->members()->attach([$c->id]);

    $board = app(Leaderboards::class)->crews('foundation', $c);

    expect($board->first())->toMatchArray(['name' => 'Turtles', 'xp' => 50, 'mine' => true])
        ->and($board->last())->toMatchArray(['name' => 'Dolphins', 'xp' => 40]);
})->group('scenario:XP-11');

/* ───────────── XP-13 ───────────── */

it('keeps an opted-out child off the boards and hides the boards from them, while they still earn XP', function () {
    p4At('2026-12-16 16:00');
    $child = p4Child('Ava');
    $other = p4Child('Ben');
    p4Xp($child, 30);

    $this->actingAs($child->guardian);
    Livewire::test(GuardianClassCard::class, ['studentId' => $child->id])->call('toggleLeaderboard');
    expect($child->fresh()->leaderboard_opt_out)->toBeTrue();

    expect(app(Leaderboards::class)->individual('foundation', $other)->pluck('me')->count())->toBe(1);

    $this->actingAs($child->fresh());
    Livewire::test(CrewRoom::class)->assertSee('30 XP')->assertDontSee("This week's board", false);
})->group('scenario:XP-13');

/* ───────────── CW-01 ───────────── */

it('sets crews of about six with a spread of XP, and lets the teacher move a child', function () {
    p4At('2026-12-14 10:00');
    $children = collect(range(1, 12))->map(fn (int $i) => tap(p4Child("Child {$i}"), fn (User $c) => p4Xp($c, $i * 10)));

    $crews = app(CrewBuilder::class)->build('foundation');

    expect($crews)->toHaveCount(2)
        ->and($crews->map(fn (Crew $c) => $c->members()->count())->all())->toBe([6, 6]);

    $totals = $crews->map(fn (Crew $c) => $c->members->sum(fn (User $m) => (int) XpEvent::where('student_id', $m->id)->sum('points')));
    expect(abs($totals[0] - $totals[1]))->toBeLessThanOrEqual(20);

    $this->actingAs(User::factory()->create(['role' => 'admin', 'email_verified_at' => now()]));
    $mover = $crews[0]->members()->first();
    Livewire::test(Crews::class)->set('group', 'foundation')->call('moveTo', $mover->id, $crews[1]->id);

    expect(app(CrewBuilder::class)->crewOf($mover)->id)->toBe($crews[1]->id);
})->group('scenario:CW-01');

it('starts class breakouts from the crews, keeping only children who joined', function () {
    p4At('2026-12-14 17:20');
    [$a, $b] = [p4Child('A'), p4Child('B')];
    Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins'])->members()->attach([$a->id, $b->id]);
    $session = ClassSession::create(['class_group' => 'foundation', 'class_date' => '2026-12-14',
        'starts_at' => Carbon::parse('2026-12-14 17:15', 'America/Port_of_Spain'), 'ends_at' => Carbon::parse('2026-12-14 18:15', 'America/Port_of_Spain')]);
    ClassAttendance::create(['class_session_id' => $session->id, 'student_id' => $a->id, 'joined_at' => now()]);
    $this->actingAs(User::factory()->create(['role' => 'admin', 'email_verified_at' => now()]));

    Livewire::test(LiveClass::class)->set('group', 'foundation')->call('groupsFromCrews')
        ->assertSet('groups', [['label' => 'The Dolphins', 'module_id' => null, 'student_ids' => [$a->id]]]);
})->group('scenario:CW-01');

/* ───────────── CW-02 / CW-03 / CW-04 ───────────── */

it('posts a screened message to the crew chat between 3 pm and 8 pm', function () {
    p4At('2026-12-14 16:00');
    p4Moderator(SafetyResult::safe());
    [$a, $b] = [p4Child('Ava Ali'), p4Child('Ben')];
    Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins'])->members()->attach([$a->id, $b->id]);

    $this->actingAs($a);
    Livewire::test(CrewRoom::class)->set('message', 'Who finished the fractions drill?')->call('send');

    $this->actingAs($b);
    Livewire::test(CrewRoom::class)->assertSee('Who finished the fractions drill?')->assertSee('Ava');
})->group('scenario:CW-02');

it('never shows links, phone numbers or messages the moderator rejects, and tells the child kindly', function () {
    p4At('2026-12-14 16:00');
    p4Moderator(SafetyResult::unsafe('hate', false));
    $a = p4Child('Ava');
    Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins'])->members()->attach([$a->id]);
    $chat = app(CrewChat::class);

    expect($chat->send($a, 'see www.example.com')->status)->toBe(CrewMessage::BLOCKED)
        ->and($chat->send($a, 'call me 868 555 1234')->status)->toBe(CrewMessage::BLOCKED)
        ->and($chat->send($a, 'something unkind')->blocked_reason)->toBe('hate');

    $this->actingAs($a);
    Livewire::test(CrewRoom::class)->set('message', 'something unkind')->call('send')
        ->assertSee("That message wasn't sent")
        ->assertDontSee('see www.example.com');
})->group('scenario:CW-03');

it('fails closed when the moderator is unavailable', function () {
    p4At('2026-12-14 16:00');
    p4Moderator(SafetyResult::blocked());
    $a = p4Child('Ava');
    Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins'])->members()->attach([$a->id]);

    expect(app(CrewChat::class)->send($a, 'hello crew')->status)->toBe(CrewMessage::BLOCKED);
})->group('scenario:CW-03');

it('keeps chat closed outside 3 pm to 8 pm and when a parent switches it off', function () {
    $a = p4Child('Ava');
    Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins'])->members()->attach([$a->id]);

    p4At('2026-12-14 20:30');
    expect(fn () => app(CrewChat::class)->send($a, 'hi'))->toThrow(DomainException::class, 'open from 3 pm to 8 pm');

    p4At('2026-12-14 16:00');
    $this->actingAs($a->guardian);
    Livewire::test(GuardianClassCard::class, ['studentId' => $a->id])->call('toggleCrewChat');
    expect(fn () => app(CrewChat::class)->send($a->fresh(), 'hi'))->toThrow(DomainException::class, 'switched off');
})->group('scenario:CW-04');

/* ───────────── CW-05 ───────────── */

it('shows the teacher every crew message, blocked ones with the reason', function () {
    p4At('2026-12-14 16:00');
    $a = p4Child('Ava');
    $crew = Crew::create(['class_group' => 'foundation', 'name' => 'Dolphins']);
    $crew->members()->attach([$a->id]);
    $crew->messages()->create(['student_id' => $a->id, 'body' => 'hello all', 'status' => CrewMessage::SHOWN]);
    $crew->messages()->create(['student_id' => $a->id, 'body' => 'www.example.com', 'status' => CrewMessage::BLOCKED, 'blocked_reason' => 'link or contact details']);
    $this->actingAs(User::factory()->create(['role' => 'admin', 'email_verified_at' => now()]));

    Livewire::test(Crews::class)->set('group', 'foundation')
        ->assertSee('hello all')->assertSee('www.example.com')->assertSee('blocked (link or contact details)');
})->group('scenario:CW-05');

/* ───────────── CL-20 ───────────── */

it('shows the class, plan, times, price and the Zoom check when a parent adds a child', function () {
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);

    $this->actingAs($guardian)->get(route('child.setup'))->assertOk()
        ->assertSee('Your child&#039;s live class', false) // GO-19: the offer for each class, shown for the Std picked
        ->assertSee('Standard 5 — Accelerated')
        ->assertSee('$'.config('classes.groups.foundation.price'), false)
        ->assertSee('install the Zoom app', false);
})->group('scenario:CL-20');

it('names the class in the placement report and shows Join class in the first-run tour', function () {
    $html = view('partials.class-offer', ['classGroup' => 'accelerated'])->render();
    expect($html)->toContain('Your child&#039;s live class')->toContain('accelerated plan to SEA 2027')->not->toContain('Standards 3 &amp; 4');

    expect(collect(config('tour.chapters'))->firstWhere('key', 'class')['target'])->toBe('[data-tour="orders-class"]');
})->group('scenario:CL-20');

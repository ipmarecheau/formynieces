<?php

use App\Filament\Pages\Gradebook;
use App\Livewire\CaptainsOrders;
use App\Livewire\ExamDrillPanel;
use App\Livewire\GuardianClassCard;
use App\Models\ClassPlanTopic;
use App\Models\ExamDrillAttempt;
use App\Models\HomeworkAssignment;
use App\Models\HomeworkSubmission;
use App\Models\PracticeQuestion;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Classes\ExamDrills;
use Carbon\CarbonImmutable;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/**
 * ED-01..04 — fortnightly exam drills (every second Friday class, in class time) and the
 * gradebook. Standards 3 & 4 class: Mon/Wed/Fri 5:15–6:15 pm T&T time. The plan starts
 * Monday 14 Dec 2026, so its first Friday is 18 Dec.
 */
function edAt(string $local): void
{
    Carbon::setTestNow(Carbon::parse($local, 'America/Port_of_Spain'));
}

function edDay(string $date): CarbonImmutable
{
    return CarbonImmutable::parse($date, 'America/Port_of_Spain');
}

function edChild(string $name = 'Ava Ali', ?User $guardian = null): User
{
    $guardian ??= User::factory()->create(['role' => 'guardian']);

    return User::factory()->create(['role' => 'student', 'name' => $name, 'parent_id' => $guardian->id, 'target_sea_year' => 2028, 'onboarding_completed_at' => now()]);
}

/** A plan with a clarified topic (14 Dec, 3 questions) and a later one (21 Dec, 2 questions). */
function edPlan(): array
{
    $early = SyllabusModule::factory()->create(['topic' => 'Fractions']);
    $late = SyllabusModule::factory()->create(['topic' => 'Decimals']);
    ClassPlanTopic::create(['class_group' => 'foundation', 'syllabus_module_id' => $early->id, 'class_date' => '2026-12-14', 'position' => 1]);
    ClassPlanTopic::create(['class_group' => 'foundation', 'syllabus_module_id' => $late->id, 'class_date' => '2026-12-21', 'position' => 2]);
    $earlyQs = PracticeQuestion::factory()->count(3)->create(['module_id' => $early->id, 'correct_index' => 1]);
    PracticeQuestion::factory()->count(2)->create(['module_id' => $late->id]);

    return [$early, $late, $earlyQs];
}

/* ───────────── ED-01 ───────────── */

it('falls on every second Friday class from the plan start, skipping days off, with questions from topics clarified so far', function () {
    edAt('2026-12-14 09:00');
    [, , $earlyQs] = edPlan();
    $drills = app(ExamDrills::class);

    expect($drills->isDrillDay('foundation', edDay('2026-12-18')))->toBeTrue()
        ->and($drills->isDrillDay('foundation', edDay('2026-12-25')))->toBeFalse() // the off week, and a holiday
        ->and($drills->isDrillDay('foundation', edDay('2027-01-01')))->toBeFalse() // drill week, but New Year's Day
        ->and($drills->isDrillDay('foundation', edDay('2027-01-08')))->toBeFalse()
        ->and($drills->isDrillDay('foundation', edDay('2027-01-15')))->toBeTrue()
        ->and($drills->isDrillDay('foundation', edDay('2026-12-16')))->toBeFalse(); // a Wednesday

    $drill = $drills->drillOn('foundation', edDay('2026-12-18'));
    expect($drill->question_ids)->toEqualCanonicalizing($earlyQs->pluck('id')->all());
})->group('scenario:ED-01');

/* ───────────── ED-02 ───────────── */

it('lets the child sit the drill in class time, answer each question once, and see a kind score', function () {
    edPlan();
    $child = edChild();

    edAt('2026-12-18 12:00'); // drill day, before class
    $drill = app(ExamDrills::class)->drillOn('foundation', edDay('2026-12-18'));
    Livewire::actingAs($child)->test(ExamDrillPanel::class, ['drill' => $drill])->assertRedirect(route('student.voyage'));

    edAt('2026-12-18 17:20'); // class is running
    Livewire::actingAs($child)->test(CaptainsOrders::class)
        ->assertSee('Exam drill — in class now')
        ->assertSeeHtml('href="'.route('student.exam-drill', $drill).'"');

    $panel = Livewire::actingAs($child)->test(ExamDrillPanel::class, ['drill' => $drill])->assertSee('Question 1 of 3');
    [$q1, $q2, $q3] = $drill->question_ids;
    $panel->call('choose', $q1, 1)->call('choose', $q2, 0);

    $attempt = ExamDrillAttempt::sole();
    expect(app(ExamDrills::class)->answer($attempt->fresh(), $q1, 0))->toBeFalse(); // once only

    $panel->call('choose', $q3, 1)
        ->assertSee('2 / 3')
        ->assertSee('Good work — keep going!');

    expect($attempt->fresh()->score)->toBe(2)->and($attempt->fresh()->finished_at)->not->toBeNull();
})->group('scenario:ED-02');

it('marks the drill when time runs out', function () {
    edPlan();
    $child = edChild();
    edAt('2026-12-18 17:20');
    $drill = app(ExamDrills::class)->drillOn('foundation', edDay('2026-12-18'));
    Livewire::actingAs($child)->test(ExamDrillPanel::class, ['drill' => $drill])->call('choose', $drill->question_ids[0], 1);

    edAt('2026-12-18 18:16'); // class over — the clock has run out
    expect(app(ExamDrills::class)->answer(ExamDrillAttempt::sole()->fresh(), $drill->question_ids[1], 1))->toBeFalse();
    Livewire::actingAs($child)->test(ExamDrillPanel::class, ['drill' => $drill])->assertSee('1 / 3');
})->group('scenario:ED-02');

/* ───────────── ED-03 / ED-04 ───────────── */

it('shows the teacher every child\'s grades and the questions most missed, the parent their child\'s, and the child only their own, kindly', function () {
    edPlan();
    $guardian = User::factory()->create(['role' => 'guardian']);
    $ava = edChild('Ava Ali', $guardian);
    $ben = edChild('Ben Bay');
    edAt('2026-12-18 17:20');
    $drills = app(ExamDrills::class);
    $drill = $drills->drillOn('foundation', edDay('2026-12-18'));
    [$q1, $q2, $q3] = $drill->question_ids;

    foreach ([[$ava, [1, 1, 0]], [$ben, [1, 0, 0]]] as [$child, $choices]) {
        $attempt = $drills->start($drill, $child);
        foreach ([$q1, $q2, $q3] as $i => $q) {
            $drills->answer($attempt->fresh(), $q, $choices[$i]);
        }
        $drills->finish($attempt->fresh());
    }
    $hw = HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'Fractions practice', 'due_on' => '2026-12-16']);
    HomeworkSubmission::create(['homework_assignment_id' => $hw->id, 'student_id' => $ava->id, 'mark' => '9/10', 'marked_at' => now()]);

    $missed = $drills->mostMissed($drill);
    expect($missed->first()['question']->id)->toBe($q3)->and($missed->first()['wrong'])->toBe(2);

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    $gradebook = Livewire::test(Gradebook::class)->set('group', 'foundation')->assertSee('2 of 2 missed');
    $table = preg_replace('/\s+|<!--.*?-->/s', '', $gradebook->html());
    expect($table)->toContain('<td>AvaAli</td><td>2/3</td><tdclass="gb-muted">Fractionspractice:9/10</td>')
        ->and($table)->toContain('<td>BenBay</td><td>1/3</td>');

    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $ava->id])
        ->assertSee('Grades')
        ->assertSee('2/3')
        ->assertSee('9/10')
        ->assertDontSee('1/3');

    Livewire::actingAs($ava)->test(CaptainsOrders::class)->call('showTab', 'journal')
        ->assertSee('Your grades')
        ->assertSee('Exam drill: ')
        ->assertSee('Good work — keep going!')
        ->assertDontSee('Ben Bay')
        ->assertDontSee('1/3');
})->group('scenario:ED-03', 'scenario:ED-04');

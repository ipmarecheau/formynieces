<?php

use App\Filament\Pages\LiveClass;
use App\Filament\Resources\Users\Pages\EditUser;
use App\Livewire\ClassBar;
use App\Livewire\GuardianClassCard;
use App\Models\ClassAttendance;
use App\Models\ClassMessage;
use App\Models\ClassPlanTopic;
use App\Models\HomeworkAssignment;
use App\Models\LiveQuestion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Classes\ClassScheduler;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use App\Services\Classes\LiveQuiz;
use App\Services\Push\PushSender;
use Illuminate\Support\Carbon;
use Livewire\Livewire;
use Tests\Support\RecordingPushSender;

/**
 * CL-01..11 — live classes: placement, Join class, reminders, attendance, the teacher's live
 * view, groups, nudges, live quiz mode and the after-class summary.
 *
 * Monday 14 Dec 2026. The Standards 3 & 4 class runs 5:15–6:15 pm T&T time (21:15–22:15 UTC);
 * the Standard 5 accelerated class 6:30–8:00 pm (22:30–00:00 UTC).
 */
function clPushes(): RecordingPushSender
{
    $pushes = new RecordingPushSender;
    app()->instance(PushSender::class, $pushes);

    return $pushes;
}

function clGuardian(string $name = 'Gail Parent'): User
{
    return User::factory()->create(['role' => 'guardian', 'name' => $name]);
}

function clChild(int $seaYear = 2028, ?User $guardian = null, string $name = 'Ava Ali'): User
{
    $guardian ??= clGuardian();

    return User::factory()->create([
        'role' => 'student',
        'name' => $name,
        'parent_id' => $guardian->id,
        'target_sea_year' => $seaYear,
        'onboarding_completed_at' => now(),
    ]);
}

function clAt(string $utc): void
{
    Carbon::setTestNow(Carbon::parse($utc, 'UTC')->setTimezone(config('app.timezone')));
}

function clMeetingLinks(): void
{
    app(ClassTimetable::class)->setMeetingUrl('foundation', 'https://zoom.us/j/111');
    app(ClassTimetable::class)->setMeetingUrl('accelerated', 'https://zoom.us/j/222');
}

/* ───────────── CL-01 ───────────── */

it('places a Standard 3 or 4 child in the Standards 3 & 4 class and a Standard 5 child in the accelerated class', function () {
    $timetable = app(ClassTimetable::class);
    $std4 = clChild(2028);
    $std3 = clChild(2029);
    $std5 = clChild(2027);

    expect($timetable->groupFor($std4))->toBe('foundation')
        ->and($timetable->groupFor($std3))->toBe('foundation')
        ->and($timetable->groupFor($std5))->toBe('accelerated')
        ->and($timetable->studentsIn('foundation')->pluck('id')->sort()->values()->all())->toBe(collect([$std4->id, $std3->id])->sort()->values()->all())
        ->and($timetable->studentsIn('accelerated')->pluck('id')->all())->toBe([$std5->id]);
})->group('scenario:CL-01');

it('lets the teacher move a child to the other class', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    $child = clChild(2028);

    $this->actingAs($admin);
    Livewire::test(EditUser::class, ['record' => $child->id])
        ->fillForm(['class_group' => 'accelerated'])
        ->call('save')
        ->assertHasNoFormErrors();

    expect(app(ClassTimetable::class)->groupFor($child->fresh()))->toBe('accelerated')
        ->and(app(ClassTimetable::class)->studentsIn('accelerated')->pluck('id')->all())->toContain($child->id)
        ->and(app(ClassTimetable::class)->studentsIn('foundation')->pluck('id')->all())->not->toContain($child->id);
})->group('scenario:CL-01');

it("shows the guardian the child's class, days and times", function () {
    clAt('2026-12-14 15:00:00');
    $guardian = clGuardian();
    $child = clChild(2027, $guardian);

    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $child->id])
        ->assertSee('Standard 5 — Accelerated')
        ->assertSee('6:30 pm–8:00 pm')
        ->assertSeeInOrder(['Monday', 'Wednesday', 'Friday'])
        ->assertSee('next class Today 6:30 pm');
})->group('scenario:CL-01');

/* ───────────── CL-02 ───────────── */

it('shows a live Join class button from 15 minutes before the class, greyed out earlier that day, and the next class time otherwise', function () {
    clMeetingLinks();
    $child = clChild(2028);

    clAt('2026-12-14 20:00:00'); // 4:00 pm local
    Livewire::actingAs($child)->test(ClassBar::class)
        ->assertSee('Next class: Today 5:15 pm')
        ->assertSee('Join opens at 5:00 pm')
        ->assertSeeHtml('data-testid="join-locked"')
        ->assertDontSee(route('class.join'));

    clAt('2026-12-14 21:06:00'); // 5:06 pm local — 9 minutes before
    Livewire::actingAs($child)->test(ClassBar::class)
        ->assertSee('Join class')
        ->assertSee(route('class.join'));

    clAt('2026-12-14 22:20:00'); // after it ended → Wednesday
    Livewire::actingAs($child)->test(ClassBar::class)
        ->assertSee('Next class: Wednesday 5:15 pm');
})->group('scenario:CL-02');

it('opens the class meeting only inside the child\'s own class window', function () {
    clMeetingLinks();
    $std4 = clChild(2028);
    $std5 = clChild(2027);

    clAt('2026-12-14 21:20:00'); // 5:20 pm — Standards 3 & 4 running, accelerated not open
    $this->actingAs($std4)->get(route('class.join'))->assertRedirect('https://zoom.us/j/111');
    $this->actingAs($std5)->get(route('class.join'))
        ->assertRedirect(route('student.voyage'))
        ->assertSessionHas('status', 'Your next class is Today 6:30 pm.');

    clAt('2026-12-14 19:00:00'); // 3 pm — nobody's class
    $this->actingAs($std4)->get(route('class.join'))->assertRedirect(route('student.voyage'));
})->group('scenario:CL-02');

/* ───────────── CL-03 ───────────── */

it('pushes a class reminder 15 minutes before class to the child and the guardian, once', function () {
    $pushes = clPushes();
    $guardian = clGuardian();
    $child = clChild(2028, $guardian);
    $std5 = clChild(2027);

    clAt('2026-12-14 21:00:00'); // 5:00 pm local
    app(ClassScheduler::class)->tick();
    app(ClassScheduler::class)->tick();

    $toChild = $pushes->to($child->id, 'class.reminder');
    $toGuardian = $pushes->to($guardian->id, 'class.reminder');

    expect($toChild)->toHaveCount(1)
        ->and($toChild[0]->body)->toBe('Class starts at 5:15 pm — tap to join.')
        ->and($toChild[0]->data['deep_link'])->toBe('/voyage')
        ->and($toGuardian)->toHaveCount(1)
        ->and($toGuardian[0]->body)->toContain('Ava')
        ->and($toGuardian[0]->data['deep_link'])->toBe('/guardian/dashboard#class')
        ->and($pushes->to($std5->id))->toBeEmpty(); // the accelerated class is not until 6:30
})->group('scenario:CL-03');

it('sends no class reminder when the family has switched class reminders off', function () {
    $pushes = clPushes();
    $guardian = clGuardian();
    $guardian->update(['class_push_opt_out' => true]);
    $child = clChild(2028, $guardian);

    clAt('2026-12-14 21:00:00');
    app(ClassScheduler::class)->tick();

    expect($pushes->to($child->id))->toBeEmpty()->and($pushes->to($guardian->id))->toBeEmpty();

    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $child->id])
        ->assertSeeHtml('aria-labelledby="sw-remind" aria-checked="false"')   // PH: a real switch, off
        ->call('toggleReminders');
    expect($guardian->fresh()->class_push_opt_out)->toBeFalse();
})->group('scenario:CL-03');

/* ───────────── CL-04 ───────────── */

it('records attendance when the child taps Join class, and tells the guardian of a child who has not arrived', function () {
    $pushes = clPushes();
    clMeetingLinks();
    $here = clChild(2028, clGuardian('Here Parent'), 'Ben Here');
    $awayGuardian = clGuardian('Away Parent');
    $away = clChild(2028, $awayGuardian, 'Ava Away');

    clAt('2026-12-14 21:16:00');
    $this->actingAs($here)->get(route('class.join'));
    $attendance = ClassAttendance::where('student_id', $here->id)->first();
    expect($attendance)->not->toBeNull()->and($attendance->joined_at->copy()->utc()->toDateTimeString())->toBe('2026-12-14 21:16:00');

    clAt('2026-12-14 21:25:00'); // 10 minutes in
    app(ClassScheduler::class)->tick();

    expect($pushes->ofType('class.absent'))->toHaveCount(1)
        ->and($pushes->to($awayGuardian->id, 'class.absent')[0]->body)->toBe("Ava hasn't joined tonight's class yet.");

    $session = app(ClassTimetable::class)->sessionOn('foundation');
    $tiles = app(LiveClassroom::class)->tiles($session)->keyBy('id');
    expect($tiles[$away->id]['joined'])->toBeFalse()->and($tiles[$here->id]['joined'])->toBeTrue();
})->group('scenario:CL-04');

/* ───────────── CL-05 ───────────── */

it('shows the teacher every child as a live tile, with stuck children flagged and sortable first', function () {
    clAt('2026-12-14 21:30:00');
    $module = SyllabusModule::factory()->create(['topic' => 'Fractions: Equivalent fractions']);
    $bankQuestion = PracticeQuestion::factory()->create(['module_id' => $module->id]);
    $fine = clChild(2028, null, 'Abe Fine');
    $stuck = clChild(2028, null, 'Zed Stuck');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    app(LiveClassroom::class)->join($fine, $session);
    app(LiveClassroom::class)->join($stuck, $session);

    foreach ([true, false] as $correct) {
        PracticeAttempt::create(['student_id' => $fine->id, 'practice_question_id' => $bankQuestion->id, 'module_id' => $module->id, 'difficulty' => 1, 'attempt' => 1, 'is_correct' => $correct]);
    }
    foreach ([false, false, false] as $correct) {
        PracticeAttempt::create(['student_id' => $stuck->id, 'practice_question_id' => $bankQuestion->id, 'module_id' => $module->id, 'difficulty' => 1, 'attempt' => 1, 'is_correct' => $correct]);
    }

    $tiles = app(LiveClassroom::class)->tiles($session, stuckFirst: true);

    expect($tiles[0]['name'])->toBe('Zed Stuck')
        ->and($tiles[0]['stuck'])->toBeTrue()
        ->and($tiles[0]['stuck_reason'])->toBe('3 misses in a row')
        ->and($tiles[1]['activity'])->toBe('Fractions: Equivalent fractions')
        ->and($tiles[1]['accuracy'])->toBe(50)
        ->and($tiles[1]['stuck'])->toBeFalse();

    // Idle 3+ minutes with work in front of them also counts as stuck.
    clAt('2026-12-14 21:34:00');
    expect(app(LiveClassroom::class)->tiles($session)->firstWhere('id', $fine->id)['stuck_reason'])->toBe('Idle 3+ min');

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(LiveClass::class)
        ->assertSee('Zed Stuck')
        ->assertSee('Stuck · 3 misses in a row')
        ->assertSee('2 of 2 joined');
})->group('scenario:CL-05');

/* ───────────── CL-06 ───────────── */

it('suggests groups by weakest topic, lets the teacher move a child, and sends each group its practice', function () {
    $pushes = clPushes();
    clAt('2026-12-14 21:30:00');
    $fractions = SyllabusModule::factory()->create(['topic' => 'Fractions: Equivalent', 'pacing_week' => 1]);
    $decimals = SyllabusModule::factory()->create(['topic' => 'Decimals: Place value', 'pacing_week' => 2]);
    $a = clChild(2028, null, 'Ann');
    $b = clChild(2028, null, 'Bob');
    $c = clChild(2028, null, 'Cy');
    StudentProgress::create(['student_id' => $a->id, 'module_id' => $fractions->id, 'status' => 'needs_work']);
    StudentProgress::create(['student_id' => $b->id, 'module_id' => $fractions->id, 'status' => 'needs_work']);
    StudentProgress::create(['student_id' => $c->id, 'module_id' => $decimals->id, 'status' => 'needs_work']);

    $classroom = app(LiveClassroom::class);
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    $groups = $classroom->suggestGroups($session);

    expect($groups)->toHaveCount(2)
        ->and($groups[0]['module_id'])->toBe($fractions->id)
        ->and($groups[0]['student_ids'])->toEqualCanonicalizing([$a->id, $b->id])
        ->and($groups[1]['student_ids'])->toBe([$c->id]);

    $groups = $classroom->moveStudent($groups, $b->id, 1);
    expect($groups[1]['student_ids'])->toEqualCanonicalizing([$c->id, $b->id]);

    expect($classroom->sendPractice($session, $groups[1]))->toBe(2);
    expect(ClassMessage::where('kind', 'practice')->where('student_id', $b->id)->value('syllabus_module_id'))->toBe($decimals->id)
        ->and($pushes->to($b->id, 'class.practice')[0]->data['deep_link'])->toBe("/practice/{$decimals->id}/enter")
        ->and($pushes->to($a->id))->toBeEmpty();

    // The child's open app picks it up on its next listen and opens the set straight away.
    $classroom->join($b, $session);
    Livewire::actingAs($b)->test(ClassBar::class)
        ->assertSee('Your teacher sent you practice')
        ->call('listen')
        ->assertRedirect(route('practice.enter', ['module' => $decimals->id]));
})->group('scenario:CL-06');

it('lets the teacher suggest, confirm and send groups from the live class page', function () {
    clPushes();
    clAt('2026-12-14 21:30:00');
    $module = SyllabusModule::factory()->create(['topic' => 'Fractions: Equivalent', 'pacing_week' => 1]);
    $child = clChild(2028);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $module->id, 'status' => 'needs_work']);

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(LiveClass::class)
        ->call('suggestGroups')
        ->assertSee('Fractions: Equivalent')
        ->call('confirmGroups')
        ->call('sendGroup', 0);

    expect(ClassMessage::where('student_id', $child->id)->where('kind', 'practice')->exists())->toBeTrue();
})->group('scenario:CL-06');

/* ───────────── CL-07 ───────────── */

it("delivers the teacher's nudge to that child only", function () {
    clAt('2026-12-14 21:30:00');
    $stuck = clChild(2028, null, 'Sam');
    $other = clChild(2028, null, 'Tia');
    $session = app(ClassTimetable::class)->sessionOn('foundation');

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(LiveClass::class)
        ->set('nudgeStudentId', $stuck->id)
        ->set('nudgeBody', 'Try drawing it as a bar model first')
        ->call('sendNudge')
        ->assertHasNoErrors();

    Livewire::actingAs($stuck)->test(ClassBar::class)
        ->assertSee('From your teacher')
        ->assertSee('Try drawing it as a bar model first');
    Livewire::actingAs($other)->test(ClassBar::class)
        ->assertDontSee('Try drawing it as a bar model first');

    expect(ClassMessage::where('class_session_id', $session->id)->where('kind', 'nudge')->pluck('student_id')->all())->toBe([$stuck->id]);
})->group('scenario:CL-07');

/* ───────────── CL-08 ───────────── */

it('launches a live question to every joined child, with a push and an optional time limit', function () {
    $pushes = clPushes();
    clAt('2026-12-14 21:30:00');
    $joined = clChild(2028, null, 'Joy');
    $notJoined = clChild(2028, null, 'Nia');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    app(LiveClassroom::class)->join($joined, $session);
    $bank = PracticeQuestion::factory()->create(['prompt' => 'What is 1/2 of 10?', 'options' => ['2', '5', '10', '20'], 'correct_index' => 1]);

    $question = app(LiveQuiz::class)->launchFromBank($session, $bank, 30);

    expect($pushes->to($joined->id, 'class.question'))->toHaveCount(1)
        ->and($pushes->to($notJoined->id))->toBeEmpty()
        ->and($question->closes_at->copy()->utc()->toDateTimeString())->toBe('2026-12-14 21:30:30');

    Livewire::actingAs($joined)->test(ClassBar::class)
        ->assertSee('What is 1/2 of 10?')
        ->call('answer', $question->id, 1)
        ->assertSee('Answer in!');

    // After the time limit, answers are closed.
    clAt('2026-12-14 21:31:00');
    expect(app(LiveQuiz::class)->answer($question->fresh(), $notJoined, 1))->toBeNull();
})->group('scenario:CL-08');

it('lets the teacher type a quick question and close answers by hand', function () {
    clPushes();
    clAt('2026-12-14 21:30:00');
    $child = clChild(2028);
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    app(LiveClassroom::class)->join($child, $session);

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(LiveClass::class)
        ->set('seconds', null)
        ->set('quickPrompt', 'Which is bigger?')
        ->set('quickOptions', ['3/4', '2/3', '', ''])
        ->set('quickCorrect', 0)
        ->call('launchQuickQuestion')
        ->assertSee('Which is bigger?')
        ->call('closeQuestion');

    $question = LiveQuestion::first();
    expect($question->options)->toBe(['3/4', '2/3'])
        ->and($question->status)->toBe('closed')
        ->and(app(LiveQuiz::class)->answer($question, $child, 0))->toBeNull();
})->group('scenario:CL-08');

/* ───────────── CL-09 ───────────── */

it('tallies answers live for the teacher and shows each child only their own result and the class percentage', function () {
    clPushes();
    clAt('2026-12-14 21:30:00');
    $right = clChild(2028, null, 'Rita Right');
    $wrong = clChild(2028, null, 'Wes Wrong');
    $silent = clChild(2028, null, 'Sid Silent');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    foreach ([$right, $wrong, $silent] as $child) {
        app(LiveClassroom::class)->join($child, $session);
    }

    $quiz = app(LiveQuiz::class);
    $question = $quiz->launchQuick($session, '7 × 8 = ?', ['54', '56', '58'], 1);
    $quiz->answer($question, $right, 1);
    $quiz->answer($question, $wrong, 0);

    $tally = $quiz->tally($question);
    expect($tally['answered'])->toBe(2)
        ->and($tally['class_size'])->toBe(3)
        ->and($tally['percent_correct'])->toBe(50)
        ->and($tally['split'])->toBe([1, 1, 0])
        ->and($tally['not_answered'])->toBe(['Sid Silent']);

    $quiz->reveal($question);

    Livewire::actingAs($wrong)->test(ClassBar::class)
        ->assertSee('Not this time — the answer was: 56')
        ->assertSee('50% of the class got it right.')
        ->assertDontSee('Rita Right')
        ->assertDontSee('Sid Silent');
    Livewire::actingAs($right)->test(ClassBar::class)->assertSee('You got it right!');
})->group('scenario:CL-09');

/* ───────────── CL-10 ───────────── */

it('keeps quiz answers as evidence on the topic without moving mastery, and shows the week in the parent app', function () {
    clPushes();
    clAt('2026-12-14 21:30:00');
    $guardian = clGuardian();
    $child = clChild(2028, $guardian);
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    app(LiveClassroom::class)->join($child, $session);
    $bank = PracticeQuestion::factory()->create(['options' => ['a', 'b', 'c', 'd'], 'correct_index' => 2]);

    $quiz = app(LiveQuiz::class);
    $question = $quiz->launchFromBank($session, $bank);
    $quiz->answer($question, $child, 2);
    $quiz->close($question);
    $quiz->close($question->fresh());

    // Evidence, on the bank question's topic — never a practice attempt or a mastery change.
    expect($question->fresh()->syllabus_module_id)->toBe($bank->module_id)
        ->and($question->answers()->where('student_id', $child->id)->value('is_correct'))->toBeTrue()
        ->and(PracticeAttempt::where('student_id', $child->id)->count())->toBe(0)
        ->and(StudentProgress::where('student_id', $child->id)->exists())->toBeFalse();

    $quick = $quiz->launchQuick($session, 'Quick?', ['yes', 'no'], 0);
    $quiz->answer($quick, $child, 1);
    $quiz->close($quick);
    expect($quick->fresh()->syllabus_module_id)->toBeNull()->and($quick->answers()->count())->toBe(1);

    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $child->id])
        ->assertSee('Class quizzes this week')
        ->assertSee('1 of 2 right');
})->group('scenario:CL-10');

/* ───────────── CL-15 ───────────── */

it('lets the teacher tag a typed quick question with the topic it checks', function () {
    clPushes();
    clAt('2026-12-14 21:30:00');
    $module = SyllabusModule::factory()->create(['topic' => 'Fractions: Equivalent Fractions']);
    ClassPlanTopic::create(['class_group' => 'foundation', 'syllabus_module_id' => $module->id, 'class_date' => '2026-12-14']);

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(LiveClass::class)
        ->set('group', 'foundation')
        ->assertSee('★ Fractions: Equivalent Fractions')
        ->set('quickPrompt', '1/2 = ?/4')
        ->set('quickOptions', ['1', '2', '3', ''])
        ->set('quickCorrect', 1)
        ->set('quickModuleId', $module->id)
        ->call('launchQuickQuestion');

    expect(LiveQuestion::sole()->syllabus_module_id)->toBe($module->id);
})->group('scenario:CL-15');

/* ───────────── CL-11 ───────────── */

it('sends each family an after-class summary, and tells a family whose child missed class what to catch up on', function () {
    $pushes = clPushes();
    clAt('2026-12-14 21:30:00');
    $hereGuardian = clGuardian('Here Parent');
    $here = clChild(2028, $hereGuardian, 'Ava Here');
    $missedGuardian = clGuardian('Missed Parent');
    $missed = clChild(2028, $missedGuardian, 'Max Missed');
    $session = app(ClassTimetable::class)->sessionOn('foundation');
    $session->update(['covered' => 'equivalent fractions']);
    app(LiveClassroom::class)->join($here, $session);

    $quiz = app(LiveQuiz::class);
    $question = $quiz->launchQuick($session, '1/2 = ?/4', ['1', '2', '3'], 1);
    $quiz->answer($question, $here, 1);
    HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'Fractions practice', 'due_on' => '2026-12-16']);

    clAt('2026-12-14 22:16:00'); // class ended at 6:15 pm
    app(ClassScheduler::class)->tick();
    app(ClassScheduler::class)->tick();

    $summary = $pushes->to($hereGuardian->id, 'class.summary');
    expect($summary)->toHaveCount(1)
        ->and($summary[0]->body)->toBe("Ava attended tonight's class. Class quiz: 1 of 1 right. Homework: Fractions practice, due Wednesday.")
        ->and($summary[0]->data['deep_link'])->toBe('/guardian/dashboard#class');

    $catchUp = $pushes->to($missedGuardian->id, 'class.missed');
    expect($catchUp)->toHaveCount(1)
        ->and($catchUp[0]->title)->toBe("Max missed tonight's class")
        ->and($catchUp[0]->body)->toContain('Tonight we covered equivalent fractions.')
        ->and($catchUp[0]->body)->toContain('Homework: Fractions practice, due Wednesday.');

    Livewire::actingAs($missedGuardian)->test(GuardianClassCard::class, ['studentId' => $missed->id])
        ->assertSeeText('join this class.')   // PH-07: "didn't join", not "missed"
        ->assertSee('Covered: equivalent fractions');
})->group('scenario:CL-11');

/* ───────────── CL-16 ───────────── */

it('sends a child who missed class a link straight to the topic, and names it on the parent card', function () {
    $pushes = clPushes();
    clAt('2026-12-14 21:30:00');
    $guardian = clGuardian('Missed Parent');
    $missed = clChild(2028, $guardian, 'Max Missed');
    $module = SyllabusModule::factory()->create(['topic' => 'Fractions: Equivalent Fractions']);
    ClassPlanTopic::create(['class_group' => 'foundation', 'syllabus_module_id' => $module->id, 'class_date' => '2026-12-14']);
    app(ClassTimetable::class)->sessionOn('foundation');

    clAt('2026-12-14 22:16:00');
    app(ClassScheduler::class)->tick();

    $catchUp = $pushes->to($missed->id, 'class.catch_up');
    expect($catchUp)->toHaveCount(1)
        ->and($catchUp[0]->body)->toBe('Tap to learn Fractions: Equivalent Fractions in the app.')
        ->and($catchUp[0]->data['deep_link'])->toBe("/practice/{$module->id}/enter")
        ->and($pushes->to($guardian->id, 'class.missed')[0]->body)->toContain('Tonight we covered Fractions: Equivalent Fractions.');

    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $missed->id])
        ->assertSee('To catch up: Fractions: Equivalent Fractions');
})->group('scenario:CL-16');

/* ───────────── CL-17 ───────────── */

it('only opens the class meeting through Join class, for a child of that class, in the window, and never shows the link', function () {
    clPushes();
    clMeetingLinks();
    $guardian = clGuardian();
    $child = clChild(2028, $guardian);
    $paused = clChild(2028, null, 'Pia Paused');
    $paused->update(['paused_at' => now()]);
    $std5 = clChild(2027, null, 'Sam Five');

    clAt('2026-12-14 21:10:00'); // foundation join window open; accelerated not yet
    $this->actingAs($child)->get(route('class.join'))->assertRedirect('https://zoom.us/j/111');
    $this->actingAs($child)->get(route('student.voyage'))->assertOk()->assertDontSee('zoom.us', false);
    $this->actingAs($guardian)->get(route('guardian.dashboard'))->assertOk()->assertDontSee('zoom.us', false);
    $this->actingAs($guardian)->get(route('class.join'))->assertStatus(403);
    $this->actingAs($paused)->get(route('class.join'))->assertRedirect(route('student.voyage'));
    $this->actingAs($std5)->get(route('class.join'))->assertRedirect(route('student.voyage'));
})->group('scenario:CL-17');

/* ───────────── CL-13 ───────────── */

it('has no class on an agreed day off, and shows families the next class day instead', function () {
    $pushes = clPushes();
    $child = clChild(2028);
    $timetable = app(ClassTimetable::class);

    clAt('2026-12-25 21:00:00'); // Christmas Day (a Friday), 5:00 pm local
    app(ClassScheduler::class)->tick();
    clAt('2026-12-25 21:30:00');
    app(ClassScheduler::class)->tick();

    expect($pushes->to($child->id))->toBeEmpty()
        ->and($timetable->occurrenceOn('foundation', Carbon::parse('2027-02-08', 'America/Port_of_Spain')))->toBeNull() // Carnival Monday
        ->and($timetable->nextOccurrence('foundation')['starts_at']->setTimezone('America/Port_of_Spain')->toDateString())->toBe('2026-12-28');
})->group('scenario:CL-13');

it('lets the teacher cancel one class, tells every family, and sends no class pushes for it', function () {
    $pushes = clPushes();
    $guardian = clGuardian();
    $child = clChild(2028, $guardian);
    $std5 = clChild(2027);

    clAt('2026-12-14 14:00:00'); // Monday, 10 am local
    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(LiveClass::class)
        ->set('group', 'foundation')
        ->set('cancelDate', '2026-12-14')
        ->set('cancelReason', 'teacher unwell')
        ->call('cancelClass')
        ->assertHasNoErrors();

    expect($pushes->to($child->id, 'class.cancelled')[0]->body)->toBe("There's no class tonight (teacher unwell). See you next class!")
        ->and($pushes->to($guardian->id, 'class.cancelled'))->toHaveCount(1)
        ->and($pushes->to($std5->id))->toBeEmpty();

    clAt('2026-12-14 21:00:00'); // when the reminder would have gone
    app(ClassScheduler::class)->tick();

    expect($pushes->to($child->id, 'class.reminder'))->toBeEmpty()
        ->and(app(ClassTimetable::class)->isJoinable('foundation'))->toBeFalse();
})->group('scenario:CL-13');

/* ───────────── CL-14 ───────────── */

it('sends no class pushes for a paused child', function () {
    $pushes = clPushes();
    $guardian = clGuardian();
    $paused = clChild(2028, $guardian, 'Pia Paused');
    $paused->update(['paused_at' => now()]);
    $active = clChild(2028, null, 'Ava Active');

    clAt('2026-12-14 21:00:00');
    app(ClassScheduler::class)->tick();
    clAt('2026-12-14 21:26:00');
    app(ClassScheduler::class)->tick();

    expect($pushes->to($paused->id))->toBeEmpty()
        ->and($pushes->to($guardian->id))->toBeEmpty()
        ->and($pushes->to($active->id, 'class.reminder'))->toHaveCount(1);
})->group('scenario:CL-14');

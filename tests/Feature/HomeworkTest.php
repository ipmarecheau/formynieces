<?php

use App\Filament\Resources\HomeworkAssignments\Pages\CreateHomeworkAssignment;
use App\Filament\Resources\HomeworkAssignments\Pages\EditHomeworkAssignment;
use App\Filament\Resources\HomeworkAssignments\RelationManagers\SubmissionsRelationManager;
use App\Livewire\GuardianClassCard;
use App\Livewire\HomeworkPanel;
use App\Models\HomeworkAssignment;
use App\Models\HomeworkSubmission;
use App\Models\User;
use App\Services\Homework\HomeworkService;
use App\Services\Push\PushSender;
use App\Services\SchoolJournal\OcrService;
use Filament\Actions\Testing\TestAction;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Livewire\Livewire;
use Tests\Support\RecordingPushSender;

/**
 * HW-01..09 — homework set in class, uploaded from the app, marked in the portal.
 * Monday 14 Dec 2026; homework due Wednesday 16 Dec.
 */
beforeEach(function () {
    Storage::fake('local');
    Http::fake(); // the HW-09 reader must never reach a real vision API from a test
    Carbon::setTestNow(Carbon::parse('2026-12-14 15:00:00', 'UTC')->setTimezone(config('app.timezone')));
    $this->pushes = new RecordingPushSender;
    app()->instance(PushSender::class, $this->pushes);
});

function hwGuardian(string $name = 'Gail Parent'): User
{
    return User::factory()->create(['role' => 'guardian', 'name' => $name]);
}

function hwChild(?User $guardian = null, string $name = 'Ava Ali', int $seaYear = 2028): User
{
    return User::factory()->create([
        'role' => 'student',
        'name' => $name,
        'parent_id' => ($guardian ?? hwGuardian())->id,
        'target_sea_year' => $seaYear,
        'onboarding_completed_at' => now(),
    ]);
}

function hwAssign(string $title = 'Fractions practice', string $due = '2026-12-16'): HomeworkAssignment
{
    return app(HomeworkService::class)->assign(['class_group' => 'foundation', 'title' => $title, 'instructions' => 'Page 12, questions 1–10.', 'due_on' => $due]);
}

function hwSubmission(User $child, HomeworkAssignment $assignment): HomeworkSubmission
{
    return HomeworkSubmission::where('student_id', $child->id)->where('homework_assignment_id', $assignment->id)->firstOrFail();
}

/* ───────────── HW-01 ───────────── */

it('sets homework for a class, so every child and guardian in it sees it and gets a push', function () {
    $guardian = hwGuardian();
    $child = hwChild($guardian);
    $std5 = hwChild(null, 'Sam Std5', 2027);

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(CreateHomeworkAssignment::class)
        ->fillForm(['class_group' => 'foundation', 'title' => 'Fractions practice', 'due_on' => '2026-12-16', 'instructions' => 'Page 12'])
        ->call('create')
        ->assertHasNoFormErrors();

    $assignment = HomeworkAssignment::firstOrFail();
    expect($assignment->submissions()->pluck('student_id')->all())->toBe([$child->id]);

    $toChild = $this->pushes->to($child->id, 'homework.assigned');
    expect($toChild)->toHaveCount(1)
        ->and($toChild[0]->body)->toBe('New homework: Fractions practice — due Wednesday')
        ->and($toChild[0]->data['deep_link'])->toBe('/homework')
        ->and($this->pushes->to($guardian->id, 'homework.assigned')[0]->data['deep_link'])->toBe("/guardian/students/{$child->id}/homework")
        ->and($this->pushes->to($std5->id))->toBeEmpty();

    Livewire::actingAs($child)->test(HomeworkPanel::class)->assertSee('Fractions practice');
    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $child->id])->assertSee('Fractions practice');
})->group('scenario:HW-01');

/* ───────────── HW-02 ───────────── */

it('lets a child add pages, reorder and remove them, preview them, and hand in', function () {
    $child = hwChild();
    $assignment = hwAssign();
    $submission = hwSubmission($child, $assignment);

    $panel = Livewire::actingAs($child)->test(HomeworkPanel::class)
        ->call('open', $submission->id)
        ->set('uploads', [UploadedFile::fake()->create('p1.jpg', 100, 'image/jpeg'), UploadedFile::fake()->create('p2.jpg', 100, 'image/jpeg'), UploadedFile::fake()->create('p3.pdf', 200, 'application/pdf')])
        ->assertHasNoErrors();

    $pages = $submission->pages()->get();
    expect($pages)->toHaveCount(3);
    $panel->assertSee(route('homework.page', $pages[0]));

    $panel->call('movePage', $pages[1]->id, -1)->call('removePage', $pages[2]->id);
    expect($submission->pages()->pluck('id')->all())->toBe([$pages[1]->id, $pages[0]->id]);
    Storage::disk('local')->assertMissing($pages[2]->path);

    $panel->call('handIn')->assertSee('Handed in! Great work.');
    $submission->refresh();
    expect($submission->submitted_at->copy()->utc()->toDateTimeString())->toBe('2026-12-14 15:00:00')
        ->and($submission->uploaded_by)->toBe('student')
        ->and($submission->is_late)->toBeFalse();
})->group('scenario:HW-02');

it('keeps uploaded pages when the child comes back, so a dropped connection never starts again', function () {
    $child = hwChild();
    $submission = hwSubmission($child, hwAssign());

    Livewire::actingAs($child)->test(HomeworkPanel::class)
        ->call('open', $submission->id)
        ->set('uploads', [UploadedFile::fake()->create('p1.jpg', 100, 'image/jpeg')]);

    // A fresh page load (the app was closed, the signal dropped) — the page is still there.
    Livewire::actingAs($child)->withQueryParams(['open' => $submission->id])->test(HomeworkPanel::class)
        ->assertSee('Page 1')
        ->assertSee('Hand it in');

    expect($submission->pages()->count())->toBe(1)->and($submission->fresh()->submitted_at)->toBeNull();
})->group('scenario:HW-02');

it('will not hand in homework with no pages', function () {
    $child = hwChild();
    $submission = hwSubmission($child, hwAssign());

    Livewire::actingAs($child)->test(HomeworkPanel::class)
        ->call('open', $submission->id)
        ->call('handIn')
        ->assertHasErrors('uploads');

    expect($submission->fresh()->submitted_at)->toBeNull();
})->group('scenario:HW-02');

/* ───────────── HW-03 ───────────── */

it("lets a guardian see each assignment's status and upload on the child's behalf into the same submission", function () {
    $guardian = hwGuardian();
    $child = hwChild($guardian);
    $done = hwAssign('Spelling list');
    $todo = hwAssign('Fractions practice');
    $doneSubmission = hwSubmission($child, $done);
    app(HomeworkService::class)->addPage($doneSubmission, UploadedFile::fake()->create('s.jpg', 100, 'image/jpeg'));
    app(HomeworkService::class)->submit($doneSubmission, 'student');

    Livewire::actingAs($guardian)->test(HomeworkPanel::class, ['student' => $child])
        ->assertSee("Ava Ali's homework")
        ->assertSee('Handed in')
        ->assertSee('Not handed in')
        ->call('open', hwSubmission($child, $todo)->id)
        ->set('uploads', [UploadedFile::fake()->create('g.jpg', 100, 'image/jpeg')])
        ->call('handIn')
        ->assertSee('Handed in for your child.');

    $submission = hwSubmission($child, $todo);
    expect($submission->uploaded_by)->toBe('guardian')
        ->and(HomeworkSubmission::where('student_id', $child->id)->where('homework_assignment_id', $todo->id)->count())->toBe(1);

    $this->actingAs($guardian)->get(route('guardian.homework', $child))->assertOk();
    $this->actingAs(hwGuardian('Someone Else'))->get(route('guardian.homework', $child))->assertForbidden();
})->group('scenario:HW-03');

/* ───────────── HW-04 ───────────── */

it('refuses anything but images and PDFs up to 25 MB, with a plain message', function () {
    $child = hwChild();
    $submission = hwSubmission($child, hwAssign());
    $panel = Livewire::actingAs($child)->test(HomeworkPanel::class)->call('open', $submission->id);

    $panel->set('uploads', [UploadedFile::fake()->create('virus.exe', 10, 'application/octet-stream')])
        ->assertHasErrors('uploads.0')
        ->assertSee('You can upload photos (JPG, PNG, WEBP or HEIC) or a PDF, up to 25 MB each.');

    $panel->set('uploads', [UploadedFile::fake()->create('huge.pdf', 26000, 'application/pdf')])
        ->assertHasErrors('uploads.0');

    expect($submission->pages()->count())->toBe(0);
})->group('scenario:HW-04');

it('opens homework files only for the child, their guardian and the teacher', function () {
    $guardian = hwGuardian();
    $child = hwChild($guardian);
    $page = app(HomeworkService::class)->addPage(hwSubmission($child, hwAssign()), UploadedFile::fake()->create('p.jpg', 100, 'image/jpeg'));

    $this->actingAs($child)->get(route('homework.page', $page))->assertOk();
    $this->actingAs($guardian)->get(route('homework.page', $page))->assertOk();
    $this->actingAs(User::factory()->create(['role' => 'admin']))->get(route('homework.page', $page))->assertOk();
    $this->actingAs(hwChild(null, 'Other Child'))->get(route('homework.page', $page))->assertForbidden();
    $this->actingAs(hwGuardian('Other Parent'))->get(route('homework.page', $page))->assertForbidden();
    auth()->logout();
    $this->get(route('homework.page', $page))->assertRedirect(route('login'));
})->group('scenario:HW-04');

/* ───────────── HW-05 ───────────── */

it('shows the teacher every child in the class as handed in, late or missing, with their pages', function () {
    $in = hwChild(null, 'Ina Handed');
    $late = hwChild(null, 'Leo Late');
    $missing = hwChild(null, 'Mia Missing');
    $assignment = hwAssign('Fractions practice', '2026-12-14');
    $service = app(HomeworkService::class);
    $service->addPage(hwSubmission($in, $assignment), UploadedFile::fake()->create('a.jpg', 100, 'image/jpeg'));
    $service->submit(hwSubmission($in, $assignment), 'student');

    Carbon::setTestNow(Carbon::parse('2026-12-15 15:00:00', 'UTC')->setTimezone(config('app.timezone')));
    $service->addPage(hwSubmission($late, $assignment), UploadedFile::fake()->create('b.jpg', 100, 'image/jpeg'));
    $service->submit(hwSubmission($late, $assignment), 'student');

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(SubmissionsRelationManager::class, ['ownerRecord' => $assignment, 'pageClass' => EditHomeworkAssignment::class])
        ->assertCanSeeTableRecords($assignment->submissions)
        ->assertSee('Ina Handed')
        ->assertSeeInOrder(['Leo Late', 'Handed in late'])
        ->assertSeeInOrder(['Mia Missing', 'Missing'])
        ->mountAction(TestAction::make('pages')->table(hwSubmission($in, $assignment)))
        ->assertMountedActionModalSeeHtml(route('homework.page', hwSubmission($in, $assignment)->pages()->first()));
})->group('scenario:HW-05');

/* ───────────── HW-06 ───────────── */

it('marks homework in the portal and sends the mark and comment to the child and the guardian', function () {
    $guardian = hwGuardian();
    $child = hwChild($guardian);
    $assignment = hwAssign();
    $submission = hwSubmission($child, $assignment);
    app(HomeworkService::class)->addPage($submission, UploadedFile::fake()->create('a.jpg', 100, 'image/jpeg'));
    app(HomeworkService::class)->submit($submission, 'student');

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(SubmissionsRelationManager::class, ['ownerRecord' => $assignment, 'pageClass' => EditHomeworkAssignment::class])
        ->callAction(TestAction::make('mark')->table($submission), ['mark' => '9/10', 'comment' => 'Super neat working!'])
        ->assertHasNoFormErrors();

    expect($submission->fresh()->mark)->toBe('9/10')
        ->and($this->pushes->to($child->id, 'homework.marked'))->toHaveCount(1)
        ->and($this->pushes->to($guardian->id, 'homework.marked'))->toHaveCount(1);

    Livewire::actingAs($child)->test(HomeworkPanel::class)
        ->call('open', $submission->id)
        ->assertSee('Mark: 9/10')
        ->assertSee('Super neat working!');
    Livewire::actingAs($guardian)->test(GuardianClassCard::class, ['studentId' => $child->id])
        ->assertSee('mark 9/10')
        ->assertSee('Marked');
})->group('scenario:HW-06');

/* ───────────── HW-07 ───────────── */

it('reminds only children who have not handed in, at 6 pm the evening before, once', function () {
    $todoGuardian = hwGuardian('Todo Parent');
    $todo = hwChild($todoGuardian, 'Tom Todo');
    $done = hwChild(null, 'Dee Done');
    $assignment = hwAssign('Fractions practice', '2026-12-16');
    $service = app(HomeworkService::class);
    $service->addPage(hwSubmission($done, $assignment), UploadedFile::fake()->create('d.jpg', 100, 'image/jpeg'));
    $service->submit(hwSubmission($done, $assignment), 'student');

    expect($service->sendReminders(Carbon::parse('2026-12-15 21:30:00', 'UTC')))->toBe(0); // 5:30 pm local — too early

    Carbon::setTestNow(Carbon::parse('2026-12-15 22:00:00', 'UTC')->setTimezone(config('app.timezone'))); // 6:00 pm local, the day before
    $this->artisan('homework:remind')->assertSuccessful();
    $this->artisan('homework:remind')->assertSuccessful();

    expect($this->pushes->ofType('homework.reminder'))->toHaveCount(2)
        ->and($this->pushes->to($todo->id, 'homework.reminder')[0]->body)->toBe('Fractions practice is due tomorrow — tap to hand it in.')
        ->and($this->pushes->to($todoGuardian->id, 'homework.reminder'))->toHaveCount(1)
        ->and($this->pushes->to($done->id, 'homework.reminder'))->toBeEmpty();
})->group('scenario:HW-07');

/* ───────────── HW-08 ───────────── */

it('accepts late homework as late, shows missing work honestly to the guardian, and never as a penalty to the child', function () {
    $guardian = hwGuardian();
    $child = hwChild($guardian);
    $lateOne = hwAssign('Spelling list', '2026-12-14');
    $missingOne = hwAssign('Fractions practice', '2026-12-14');

    Carbon::setTestNow(Carbon::parse('2026-12-15 15:00:00', 'UTC')->setTimezone(config('app.timezone')));
    $submission = hwSubmission($child, $lateOne);
    app(HomeworkService::class)->addPage($submission, UploadedFile::fake()->create('a.jpg', 100, 'image/jpeg'));
    app(HomeworkService::class)->submit($submission, 'student');
    expect($submission->fresh()->is_late)->toBeTrue()->and($submission->fresh()->submitted_at)->not->toBeNull();

    Livewire::actingAs($guardian)->test(HomeworkPanel::class, ['student' => $child])
        ->assertSee('Handed in late')
        ->assertSee('Missing');

    Livewire::actingAs($child)->test(HomeworkPanel::class)
        ->assertSee('Not handed in yet')
        ->assertDontSee('Missing')
        ->assertDontSee('Handed in late');
})->group('scenario:HW-08');

/* ───────────── HW-09 ───────────── */

it('reads handwritten homework and suggests a mark for the teacher, sending nothing until the teacher marks it', function () {
    $this->mock(OcrService::class, fn ($mock) => $mock->shouldReceive('digitize')->once()->andReturn([
        'fields' => [], 'text' => '', 'confidence' => [], 'review' => [],
        'questions' => [
            ['number' => 1, 'student_answer' => '3/4', 'is_correct' => true],
            ['number' => 2, 'student_answer' => '5/6', 'is_correct' => false],
        ],
    ]));
    $child = hwChild();
    $assignment = hwAssign();
    $submission = hwSubmission($child, $assignment);
    app(HomeworkService::class)->addPage($submission, UploadedFile::fake()->create('a.jpg', 100, 'image/jpeg'));
    app(HomeworkService::class)->submit($submission, 'student');

    $submission->refresh();
    expect($submission->ai_reading)->toBe("Q1: 3/4 ✓\nQ2: 5/6 ✗")
        ->and($submission->ai_suggested_mark)->toBe('1/2')
        ->and($submission->ai_suggested_comment)->toBe('Good effort. Have another look at question 2.')
        ->and($submission->mark)->toBeNull()
        ->and($this->pushes->ofType('homework.marked'))->toBeEmpty();

    $this->actingAs(User::factory()->create(['role' => 'admin']));
    Livewire::test(SubmissionsRelationManager::class, ['ownerRecord' => $assignment, 'pageClass' => EditHomeworkAssignment::class])
        ->mountAction(TestAction::make('mark')->table($submission))
        ->assertMountedActionModalSee('AI reading (check before you save)')
        ->assertActionDataSet(['mark' => '1/2', 'comment' => 'Good effort. Have another look at question 2.']);
})->group('scenario:HW-09');

/* ───────────── HW-10 ───────────── */

it('sends no homework pushes for a paused child or their guardian', function () {
    $guardian = hwGuardian();
    $paused = hwChild($guardian, 'Pia Paused');
    $paused->update(['paused_at' => now()]);
    $active = hwChild(null, 'Ava Active');

    hwAssign('Fractions practice', '2026-12-16');

    Carbon::setTestNow(Carbon::parse('2026-12-15 22:00:00', 'UTC')->setTimezone(config('app.timezone'))); // 6 pm local, the day before
    $this->artisan('homework:remind')->assertSuccessful();

    expect($this->pushes->to($paused->id))->toBeEmpty()
        ->and($this->pushes->to($guardian->id))->toBeEmpty()
        ->and($this->pushes->to($active->id, 'homework.assigned'))->toHaveCount(1)
        ->and($this->pushes->to($active->id, 'homework.reminder'))->toHaveCount(1);
})->group('scenario:HW-10');

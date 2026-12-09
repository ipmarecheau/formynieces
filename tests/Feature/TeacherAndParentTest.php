<?php

use App\Filament\Pages\Gradebook;
use App\Filament\Pages\LiveClass;
use App\Filament\Pages\MarkingInbox;
use App\Livewire\GuardianClassCard;
use App\Livewire\HomeworkPanel;
use App\Models\ClassAttendance;
use App\Models\ClassPlanTopic;
use App\Models\ClassSession;
use App\Models\HomeworkAssignment;
use App\Models\HomeworkSubmission;
use App\Models\Misconception;
use App\Models\ModuleStageCompletion;
use App\Models\PracticeAttempt;
use App\Models\PracticeQuestion;
use App\Models\ReteachSession;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\TeacherNote;
use App\Models\User;
use App\Services\Classes\ClassBrief;
use App\Services\Classes\StudyLoopTasks;
use App\Services\Classes\TopicProgress;
use App\Services\Homework\HomeworkService;
use App\Services\Practice\RecordPracticeAttempt;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/**
 * Phase 3 — CL-18/19, HW-11/12, CP-07/08, FQ-06, LP-17. The Standards 3 & 4 class (foundation)
 * meets Mon/Wed/Fri 5:15–6:15 pm T&T time. 14 Dec 2026 is a Monday.
 */
function p3At(string $local): void
{
    Carbon::setTestNow(Carbon::parse($local, 'America/Port_of_Spain'));
}

function p3Child(string $name): User
{
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);

    return User::factory()->create([
        'role' => 'student', 'parent_id' => $guardian->id, 'target_sea_year' => 2028,
        'onboarding_completed_at' => now(), 'email_verified_at' => now(), 'name' => $name,
    ]);
}

function p3Topic(string $date, string $topic = 'Equivalent fractions'): ClassPlanTopic
{
    $module = SyllabusModule::factory()->create(['topic' => $topic]);

    return ClassPlanTopic::create(['class_group' => 'foundation', 'syllabus_module_id' => $module->id, 'class_date' => $date, 'position' => 1]);
}

function p3Admin(): User
{
    return User::factory()->create(['role' => 'admin', 'email_verified_at' => now()]);
}

afterEach(fn () => Carbon::setTestNow());

/* ───────────── CL-18 ───────────── */

it('briefs the teacher on tonight\'s topic: introduced, mastered, stuck, wrong answers, homework, drill', function () {
    p3At('2026-12-14 15:00');
    $topic = p3Topic('2026-12-14');
    $ava = p3Child('Ava');
    $ben = p3Child('Ben');
    $cal = p3Child('Cal');

    ModuleStageCompletion::create(['student_id' => $ava->id, 'module_id' => $topic->syllabus_module_id, 'stage' => ModuleStageCompletion::STAGE_LESSON, 'completed_at' => now()]);
    StudentProgress::create(['student_id' => $cal->id, 'module_id' => $topic->syllabus_module_id, 'status' => 'mastered']);
    ReteachSession::create(['student_id' => $ben->id, 'module_id' => $topic->syllabus_module_id, 'trigger' => 'practice', 'remediation_cycles' => 2, 'started_at' => now()]);

    Misconception::create(['module_id' => $topic->syllabus_module_id, 'key' => 'add-tops', 'label' => 'Adds numerators and denominators', 'worked_example' => '1/2 + 1/4 = 2/4 + 1/4 = 3/4']);
    $question = PracticeQuestion::factory()->create([
        'module_id' => $topic->syllabus_module_id, 'prompt' => 'What is 1/2 + 1/4?',
        'options' => ['3/4', '2/6', '1/8', '2/4'], 'correct_index' => 0,
        'distractor_notes' => ['misconceptions' => ['1' => 'add-tops']],
    ]);
    $record = app(RecordPracticeAttempt::class);
    $record->handle($ava->id, $question->id, 1);
    $record->handle($ben->id, $question->id, 1);

    HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'Fractions sheet', 'due_on' => '2026-12-14'])
        ->submissions()->create(['student_id' => $ben->id]);

    $brief = app(ClassBrief::class)->for('foundation');
    $row = $brief['topics'][0];

    expect($row['introduced'])->toBe(['Ava', 'Cal'])
        ->and($row['not_introduced'])->toBe(['Ben'])
        ->and($row['mastered'])->toBe(['Cal'])
        ->and($row['stuck'])->toBe(['Ben'])
        ->and($row['wrong_answers'][0])->toMatchArray(['answer' => '2/6', 'count' => 2, 'misconception' => 'Adds numerators and denominators'])
        ->and($brief['homework_missing'])->toBe([['name' => 'Ben', 'title' => 'Fractions sheet']]);
})->group('scenario:CL-18');

it('shows the brief on the Live class page', function () {
    p3At('2026-12-14 15:00');
    p3Topic('2026-12-14', 'Comparing fractions');
    $this->actingAs(p3Admin());

    Livewire::test(LiveClass::class)
        ->set('group', 'foundation')
        ->assertSee('Brief for Monday 14 Dec')
        ->assertSee('Comparing fractions')
        ->assertSee('Did the introduce step');
})->group('scenario:CL-18');

/* ───────────── CL-19 ───────────── */

it('offers Present lesson for each of tonight\'s topics, opening the child\'s lesson without the admin banner', function () {
    p3At('2026-12-14 15:00');
    $topic = p3Topic('2026-12-14');
    $this->actingAs(p3Admin());

    Livewire::test(LiveClass::class)->set('group', 'foundation')
        ->assertSee(route('admin.lessons.preview', $topic->syllabus_module_id).'?present=1', false)
        ->assertSee('Present lesson');

    $presenting = $this->get(route('admin.lessons.preview', $topic->syllabus_module_id).'?present=1');
    $presenting->assertOk()->assertSee('Full screen')->assertDontSee('ADMIN PREVIEW');
})->group('scenario:CL-19');

/* ───────────── HW-11 ───────────── */

it('sends a child to the topic drill for app homework, then hands it in and marks it automatically', function () {
    p3At('2026-12-14 15:00');
    $child = p3Child('Ava');
    $module = SyllabusModule::factory()->create(['topic' => 'Ratio']);
    $homework = app(HomeworkService::class)->assign([
        'class_group' => 'foundation', 'syllabus_module_id' => $module->id, 'kind' => HomeworkAssignment::KIND_APP,
        'questions' => 3, 'title' => 'Ratio drill', 'due_on' => '2026-12-15',
    ]);

    $task = collect(app(StudyLoopTasks::class)->for($child))->firstWhere('kind', 'homework');
    expect($task['url'])->toBe(route('practice.enter', $module->id))->and($task['note'])->toBe('start');

    $question = PracticeQuestion::factory()->create(['module_id' => $module->id, 'correct_index' => 0]);
    $record = app(RecordPracticeAttempt::class);
    $record->handle($child->id, $question->id, 0);
    $record->handle($child->id, $question->id, 1);
    $record->handle($child->id, $question->id, 0);

    expect(app(HomeworkService::class)->settleAppHomework($child))->toBe(1);

    $submission = HomeworkSubmission::where('homework_assignment_id', $homework->id)->first();
    expect($submission->mark)->toBe('2/3')
        ->and($submission->marked_at)->not->toBeNull()
        ->and($submission->uploaded_by)->toBe('app');
})->group('scenario:HW-11');

it('shows app homework as a drill, not an upload, on the child\'s homework page', function () {
    p3At('2026-12-14 15:00');
    $child = p3Child('Ava');
    $module = SyllabusModule::factory()->create(['topic' => 'Ratio']);
    $homework = app(HomeworkService::class)->assign([
        'class_group' => 'foundation', 'syllabus_module_id' => $module->id, 'kind' => HomeworkAssignment::KIND_APP,
        'questions' => 5, 'title' => 'Ratio drill', 'due_on' => '2026-12-15',
    ]);
    $this->actingAs($child);

    Livewire::test(HomeworkPanel::class, ['studentId' => $child->id])
        ->call('open', $homework->submissions()->first()->id)
        ->assertSee('Start the drill')
        ->assertSee('0 of 5 answered')
        ->assertDontSee('Add pages');
})->group('scenario:HW-11');

it('ties paper homework to a topic so its mark shows on that topic for the parent', function () {
    p3At('2026-12-16 19:00');
    $topic = p3Topic('2026-12-14', 'Area');
    $child = p3Child('Ava');
    $homework = app(HomeworkService::class)->assign([
        'class_group' => 'foundation', 'syllabus_module_id' => $topic->syllabus_module_id, 'kind' => HomeworkAssignment::KIND_PAPER,
        'title' => 'Area sheet', 'due_on' => '2026-12-16',
    ]);
    $homework->submissions()->first()->update(['submitted_at' => now(), 'mark' => '9/10', 'marked_at' => now()]);

    $line = app(TopicProgress::class)->for($child)->firstWhere('topic', 'Area');
    expect($line['homework'])->toBe('9/10');
})->group('scenario:HW-11');

/* ───────────── HW-12 ───────────── */

it('lists handed-in paper homework oldest first with the AI draft, and sends only when approved', function () {
    p3At('2026-12-14 15:00');
    $ava = p3Child('Ava');
    $ben = p3Child('Ben');
    $paper = HomeworkAssignment::create(['class_group' => 'foundation', 'title' => 'Fractions sheet', 'due_on' => '2026-12-15']);
    $app = HomeworkAssignment::create(['class_group' => 'foundation', 'kind' => HomeworkAssignment::KIND_APP, 'title' => 'App drill', 'due_on' => '2026-12-15']);
    $newer = $paper->submissions()->create(['student_id' => $ava->id, 'submitted_at' => now()->subHour(), 'ai_suggested_mark' => '7/10', 'ai_suggested_comment' => 'Good start']);
    $older = $paper->submissions()->create(['student_id' => $ben->id, 'submitted_at' => now()->subDay()]);
    $app->submissions()->create(['student_id' => $ava->id, 'submitted_at' => now()->subDays(2)]);
    $this->actingAs(p3Admin());

    $inbox = Livewire::test(MarkingInbox::class);
    expect($inbox->instance()->queue()->pluck('id')->all())->toBe([$older->id, $newer->id]);
    $inbox->assertSet("marks.{$newer->id}", '7/10')->assertSet("comments.{$newer->id}", 'Good start');

    expect($newer->fresh()->marked_at)->toBeNull();

    $inbox->set("marks.{$newer->id}", '8/10')->call('approve', $newer->id);

    expect($newer->fresh())->mark->toBe('8/10')->comment->toBe('Good start')->marked_at->not->toBeNull()
        ->and($inbox->instance()->queue()->pluck('id')->all())->toBe([$older->id]);
})->group('scenario:HW-12');

/* ───────────── CP-07 ───────────── */

it('gives the parent one line per plan topic: introduced, in class, tested, mastered', function () {
    p3At('2026-12-14 10:00');
    $done = p3Topic('2026-12-09', 'Place value');
    $next = p3Topic('2026-12-14', 'Rounding');
    $child = p3Child('Ava');
    $module = $done->syllabus_module_id;

    ModuleStageCompletion::create(['student_id' => $child->id, 'module_id' => $module, 'stage' => ModuleStageCompletion::STAGE_LESSON, 'completed_at' => now()]);
    $session = ClassSession::create(['class_group' => 'foundation', 'class_date' => '2026-12-09',
        'starts_at' => Carbon::parse('2026-12-09 17:15', 'America/Port_of_Spain'), 'ends_at' => Carbon::parse('2026-12-09 18:15', 'America/Port_of_Spain')]);
    ClassAttendance::create(['class_session_id' => $session->id, 'student_id' => $child->id, 'joined_at' => now()]);
    PracticeAttempt::factory()->create(['student_id' => $child->id, 'module_id' => $module, 'created_at' => now()]);
    StudentProgress::create(['student_id' => $child->id, 'module_id' => $module, 'status' => 'mastered']);

    $lines = app(TopicProgress::class)->for($child)->keyBy('topic');

    expect($lines['Place value'])->toMatchArray(['introduced' => true, 'tested' => true, 'mastered' => true])
        ->and($lines['Place value']['clarified']?->toDateString())->toBe('2026-12-09')
        ->and($lines['Rounding'])->toMatchArray(['introduced' => false, 'clarified' => null, 'tested' => false, 'mastered' => false]);

    $this->actingAs($child->guardian);
    Livewire::test(GuardianClassCard::class, ['studentId' => $child->id])
        ->assertSee('Place value')->assertSee('✓ in class')->assertSee('Rounding');
})->group('scenario:CP-07');

/* ───────────── CP-08 ───────────── */

it('lets the teacher write a weekly note that sits on top of the parent\'s class card', function () {
    p3At('2026-12-15 10:00');
    $child = p3Child('Ava');
    $this->actingAs(p3Admin());

    Livewire::test(Gradebook::class)
        ->set('group', 'foundation')
        ->set("notes.{$child->id}", 'Strong week on fractions.')
        ->call('saveNote', $child->id);

    expect(TeacherNote::where('student_id', $child->id)->value('week_start')->toDateString())->toBe('2026-12-14');

    $this->actingAs($child->guardian);
    Livewire::test(GuardianClassCard::class, ['studentId' => $child->id])
        ->assertSee("Teacher's note", false)->assertSee('Strong week on fractions.');

    p3At('2026-12-22 10:00'); // the next week, before a new note — last week's still shows
    Livewire::test(GuardianClassCard::class, ['studentId' => $child->id])->assertSee('Strong week on fractions.');

    p3At('2026-12-29 10:00'); // two weeks on — stale, hidden
    Livewire::test(GuardianClassCard::class, ['studentId' => $child->id])->assertDontSee('Strong week on fractions.');
})->group('scenario:CP-08');

/* ───────────── FQ-06 / LP-17 ───────────── */

it('describes live classes and the app as one product in the FAQ', function () {
    $this->get(route('faq'))->assertOk()
        ->assertSee('live classes three evenings a week', false)
        ->assertSee('is the extra lessons', false)
        ->assertSee('class nights', false)
        ->assertSee('Zoom app', false);
})->group('scenario:FQ-06');

it('shows the study loop on the landing page and drops the 12-month route', function () {
    $this->get('/')->assertOk()
        ->assertSee('The app introduces it')
        ->assertSee('The class clarifies it')
        ->assertSee('The app tests and drills it')
        ->assertDontSee('12-month route');
})->group('scenario:LP-17');

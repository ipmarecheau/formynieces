<?php

// tests/Feature/DiagnosticCompletionTest.php

use App\Livewire\DiagnosticWalk;
use App\Models\StudentJourney;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Models\WeeklyTarget;
use App\Notifications\ReconciliationPendingNotification;
use App\Services\Diagnostic\DiagnosticReconciliation;
use App\Services\Diagnostic\ItemWalk;
use App\Services\Diagnostic\SessionLifecycle;
use App\Services\Diagnostic\SessionPlanner;
use Database\Seeders\ElaAnchorQuestionSeeder;
use Database\Seeders\MathAnchorQuestionSeeder;
use Database\Seeders\ModulePrerequisiteSeeder;
use Database\Seeders\SyllabusModuleSeeder;
use Database\Seeders\WritingAnchorQuestionSeeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Livewire\Livewire;

beforeEach(function () {
    $this->seed(SyllabusModuleSeeder::class);
    $this->seed(ModulePrerequisiteSeeder::class);
    $this->seed(MathAnchorQuestionSeeder::class);
    $this->seed(ElaAnchorQuestionSeeder::class);
    $this->seed(WritingAnchorQuestionSeeder::class);

    $this->student = User::create([
        'name' => 'Aaliyah',
        'email' => 'aaliyah-'.uniqid().'@students.formynieces.com',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'onboarding_completed_at' => now(),
    ]);

    $this->sessionId = app(SessionLifecycle::class)->startOrResume($this->student->id);
});

/** Walk the whole plan via the engine, answering everything correctly. */
function walkSessionToEnd(int $sessionId): void
{
    $walk = new ItemWalk(new SessionPlanner);
    for ($i = 0; $i < 60; $i++) {
        $q = $walk->currentQuestion($sessionId);
        if ($q === null) {
            break;
        }
        $anchor = DB::table('anchor_questions')->find($q['anchor_id']);
        $walk->submitAnswer($sessionId, $q['anchor_id'], $anchor->correct_index);
    }
}

it('marks the session completed when the walk ends', function () {
    walkSessionToEnd($this->sessionId);

    // Mounting the component on a walked session should trigger completion.
    Livewire::actingAs($this->student)->test(DiagnosticWalk::class);

    $session = DB::table('diagnostic_sessions')->find($this->sessionId);
    expect($session->status)->toBe('completed');
    expect($session->completed_at)->not->toBeNull();
})->group('scenario:RR-01');

it('shows a warm, non-quantitative result summary on completion', function () {
    walkSessionToEnd($this->sessionId);

    Livewire::actingAs($this->student)
        ->test(DiagnosticWalk::class)
        ->assertSet('isComplete', true)
        ->assertSee('what I found')
        ->assertSee('already strong in')       // names strengths (all mastered in this walk)
        ->assertDontSee('% correct')           // no scores/percentages
        ->assertDontSee('out of');
})->group('scenario:RR-08');

it('writes a mastery map into student_progress on completion', function () {
    walkSessionToEnd($this->sessionId);

    Livewire::actingAs($this->student)->test(DiagnosticWalk::class);

    expect(DB::table('student_progress')->where('student_id', $this->student->id)->count())
        ->toBeGreaterThan(0);
})->group('scenario:RR-01');

it('lets the student start a fresh session after completing one', function () {
    walkSessionToEnd($this->sessionId);
    Livewire::actingAs($this->student)->test(DiagnosticWalk::class);

    // The completed session must not be resumed; a new one is created.
    $newId = app(SessionLifecycle::class)->startOrResume($this->student->id);

    expect($newId)->not->toBe($this->sessionId);
})->group('scenario:DG-15');

it('shows a way forward on the completion screen', function () {
    walkSessionToEnd($this->sessionId);

    Livewire::actingAs($this->student)
        ->test(DiagnosticWalk::class)
        ->assertSee('See my world')
        ->assertSee(route('student.world'), false)     // on to the world reveal (OV-06) — never /my-map
        ->assertDontSee(route('student.map'), false);
})->group('scenario:RR-08');

it('proceeds the child (roadmap + onboarding) even when the diagnostic clears a flagged strand, and notifies the guardian', function () {
    Notification::fake();

    // The guardian flagged a real strand the diagnostic assesses. Answering the
    // whole walk correctly masters that strand, so the diagnostic CLEARS it —
    // disagreeing with the guardian. The child is NOT held: she proceeds, and the
    // guardian gets a non-blocking review on her dashboard (RR-04, non-blocking).
    $flaggedStrand = collect(SyllabusModule::strandsBySubject())->flatten()->first();

    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now()]);
    $student = User::create([
        'name' => 'Aaliyah',
        'email' => 'rr04-gate-'.uniqid().'@students.formynieces.com',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'parent_id' => $guardian->id,
        'target_sea_year' => 2027,
        'onboarding_completed_at' => null,
        'known_weak_areas' => [$flaggedStrand],
    ]);

    $sessionId = app(SessionLifecycle::class)->startOrResume($student->id);
    walkSessionToEnd($sessionId);

    // Mounting the walked session triggers completion.
    Livewire::actingAs($student)->test(DiagnosticWalk::class);

    $student->refresh();

    // Precondition: the flagged strand really was cleared, so the guardian may still reconcile.
    expect(app(DiagnosticReconciliation::class)->requiresGuardianDecision($student))->toBeTrue();

    // Non-blocking: onboarding completes and the roadmap is generated right away.
    expect($student->onboarding_completed_at)->not->toBeNull()
        ->and(StudentJourney::where('student_id', $student->id)->exists())->toBeTrue()
        ->and(WeeklyTarget::where('student_id', $student->id)->exists())->toBeTrue();

    // The guardian is told a review is waiting (dashboard decision, applied later).
    Notification::assertSentTo($guardian, ReconciliationPendingNotification::class);
})->group('scenario:RR-04');

it('shows the normal completion (on to the world reveal) with no guardian hold', function () {
    $flaggedStrand = collect(SyllabusModule::strandsBySubject())->flatten()->first();

    $student = User::create([
        'name' => 'Aaliyah',
        'email' => 'rr04-reveal-'.uniqid().'@students.formynieces.com',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'target_sea_year' => 2027,
        'onboarding_completed_at' => null,
        'known_weak_areas' => [$flaggedStrand],
    ]);

    $sessionId = app(SessionLifecycle::class)->startOrResume($student->id);
    walkSessionToEnd($sessionId);

    Livewire::actingAs($student)
        ->test(DiagnosticWalk::class)
        ->assertSet('awaitingGuardian', false)
        ->assertSee('See my world')
        ->assertNoRedirect();
})->group('scenario:RR-04');

it('does not redirect the child to a waiting page when the final answer completes a reviewable diagnostic', function () {
    $flaggedStrand = collect(SyllabusModule::strandsBySubject())->flatten()->first();

    $student = User::create([
        'name' => 'Aaliyah',
        'email' => 'rr04-choose-'.uniqid().'@students.formynieces.com',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'target_sea_year' => 2027,
        'onboarding_completed_at' => null,
        'known_weak_areas' => [$flaggedStrand],
    ]);

    app(SessionLifecycle::class)->startOrResume($student->id);

    // Walk the whole diagnostic through the component itself, answering every
    // item correctly, so the final choose() is what triggers completion.
    $component = Livewire::actingAs($student)->test(DiagnosticWalk::class);

    for ($i = 0; $i < 100; $i++) {
        if ($component->get('showInterstitial')) {
            $component->call('continueFromInterstitial');
        }
        $question = $component->get('question');
        if ($question === null) {
            break;
        }
        $anchor = DB::table('anchor_questions')->find($question['anchor_id']);
        // Options are shuffled for display — tap the position the correct answer landed in.
        $displayIndex = array_search((int) $anchor->correct_index, $component->get('optionOrder'), true);
        $component->call('choose', $displayIndex);
    }

    // The child is never sent to a waiting page — she completes and sails on.
    $component->assertSet('isComplete', true)->assertNoRedirect();
})->group('scenario:RR-04');

it('generates the roadmap (journey + first weekly target) when an onboarded student completes', function () {
    $student = User::create([
        'name' => 'Aaliyah',
        'email' => 'rr06-e2e-'.uniqid().'@students.formynieces.com',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'target_sea_year' => 2027,
        'onboarding_completed_at' => now(),
    ]);

    $sessionId = app(SessionLifecycle::class)->startOrResume($student->id);
    walkSessionToEnd($sessionId);

    // Mounting the walked session triggers completion + roadmap generation.
    Livewire::actingAs($student)->test(DiagnosticWalk::class);

    // Her journey is created from her target year.
    $journey = StudentJourney::where('student_id', $student->id)->first();
    expect($journey)->not->toBeNull()
        ->and($journey->exam_date->format('Y-m-d'))->toBe('2027-04-01');

    // A weekly target for the current week now exists.
    $targets = WeeklyTarget::where('student_id', $student->id)
        ->where('week_start_date', now()->startOfWeek()->toDateString())
        ->get();
    expect($targets)->not->toBeEmpty();
})->group('scenario:RR-06');

// RR-13 — the guardian is told when a reconciliation is waiting on her.
it('notifies the guardian when a reconciliation is left pending', function () {
    Notification::fake();

    $flaggedStrand = collect(SyllabusModule::strandsBySubject())->flatten()->first();
    $guardian = User::factory()->create(['role' => 'guardian']);
    $student = User::create([
        'name' => 'Aaliyah',
        'email' => 'rr13-'.uniqid().'@students.formynieces.com',
        'password' => bcrypt('secret'),
        'role' => 'student',
        'target_sea_year' => 2027,
        'onboarding_completed_at' => null,
        'known_weak_areas' => [$flaggedStrand],
        'parent_id' => $guardian->id,
    ]);

    $sessionId = app(SessionLifecycle::class)->startOrResume($student->id);
    walkSessionToEnd($sessionId);
    Livewire::actingAs($student)->test(DiagnosticWalk::class);

    // Precondition: a decision really is due.
    expect(app(DiagnosticReconciliation::class)->requiresGuardianDecision($student->refresh()))->toBeTrue();

    Notification::assertSentTo(
        $guardian,
        ReconciliationPendingNotification::class,
    );
})->group('scenario:RR-13');

<?php

use App\Filament\Resources\PastPaperAttempts\Pages\ListPastPaperAttempts;
use App\Filament\Resources\SeaObjectives\Pages\ListSeaObjectives;
use App\Models\GuardianProfile;
use App\Models\PastPaper;
use App\Models\PastPaperAttempt;
use App\Models\SeaObjective;
use App\Models\StudentProgress;
use App\Models\User;
use App\Services\PastPapers\SeaAnswerMarker;
use App\Services\PastPapers\SeaAttemptService;
use Filament\Actions\Testing\TestAction;
use Illuminate\Support\Carbon;
use Livewire\Livewire;

/*
 * PB-03, PB-24, PB-25 — progress against real SEA questions for guardians and admins.
 */

beforeEach(function () {
    Carbon::setTestNow(now()->startOfSecond());
    $this->modules = seaMathModules();
    importSeaBank([2019]);
    $this->paper = PastPaper::where('year', 2019)->firstOrFail();
    $this->guardian = User::factory()->create(['role' => 'guardian']);
    GuardianProfile::factory()->onboarded()->create(['user_id' => $this->guardian->id, 'relationship' => 'mother']);
    $this->student = User::factory()->create(['role' => 'student', 'parent_id' => $this->guardian->id, 'name' => 'Nia Clarke', 'onboarding_completed_at' => now()]);
});

/** A handed-in sitting of the 2019 paper with the first $right auto-marked questions right, after $minutes. */
function seaSitting(User $student, PastPaper $paper, int $right, int $minutes): PastPaperAttempt
{
    $service = app(SeaAttemptService::class);
    $attempt = $service->startExam($student, $paper, 'original');
    $marker = app(SeaAnswerMarker::class);
    $attempt->items()->with('version.question')->get()
        ->reject(fn ($i) => $i->version->question->answer_type === 'open_rubric')
        ->take($right)
        ->each(fn ($i) => $i->update([
            'response' => $marker->correctResponse($i->version->question->answer_type, $i->version->answer, $i->version->sample_text),
            'seconds_spent' => 60,
        ]));
    Carbon::setTestNow(now()->addMinutes($minutes));
    $service->submit($attempt);

    return $attempt->refresh();
}

it('shows the guardian accuracy by strand, each sitting against the clock and exam-ready levels', function () {
    $sitting = seaSitting($this->student, $this->paper, 20, 52);
    StudentProgress::create(['student_id' => $this->student->id, 'module_id' => $this->modules['MATH-013']->id, 'status' => 'mastered', 'mastered_at' => now(), 'exam_ready_at' => now()]);

    $this->actingAs($this->guardian)->get(route('guardian.progress'))
        ->assertOk()
        ->assertSee('data-testid="sea-progress"', false)
        ->assertSeeText('Real SEA questions')
        ->assertSee('data-testid="sea-strand"', false)
        ->assertSeeText($sitting->percent().'%')
        ->assertSeeText('2019 · 52/75 min')
        ->assertSeeText('Exam-ready: Fractions: Addition and Subtraction');
})->group('scenario:PB-24');

it('hides the card until the child has answered a real SEA question', function () {
    $this->actingAs($this->guardian)->get(route('guardian.progress'))
        ->assertOk()
        ->assertDontSee('data-testid="sea-progress"', false);
})->group('scenario:PB-24');

it('lists every sitting for an admin with score and time, and opens one question by question', function () {
    $sitting = seaSitting($this->student, $this->paper, 5, 30);
    $this->actingAs(User::factory()->create(['role' => 'admin']));

    Livewire::test(ListPastPaperAttempts::class)
        ->assertCanSeeTableRecords([$sitting])
        ->assertSee('Nia Clarke')
        ->assertSee('30 min / 75')
        ->mountAction(TestAction::make('open')->table($sitting))
        ->assertMountedActionModalSee('60s')
        ->assertMountedActionModalSee('— blank —');
})->group('scenario:PB-25');

it('lets an admin see each objective and re-point it at different modules', function () {
    $this->actingAs(User::factory()->create(['role' => 'admin']));
    $objective = SeaObjective::find(58);

    Livewire::test(ListSeaObjectives::class)
        ->searchTable('fractions of a collection')
        ->assertCanSeeTableRecords([$objective])
        ->assertSee('MATH-015')
        ->callAction(TestAction::make('modules')->table($objective), [
            'modules' => [$this->modules['MATH-016']->id, $this->modules['MATH-015']->id],
        ])
        ->assertNotified();

    $modules = $objective->fresh()->modules;
    expect($modules->pluck('code')->all())->toBe(['MATH-016', 'MATH-015'])
        ->and((bool) $modules->first()->pivot->is_primary)->toBeTrue();
})->group('scenario:PB-03');

<?php

use App\Livewire\PlacementReportResult;
use App\Models\Lead;
use App\Models\PracticeQuestion;
use App\Models\User;
use App\Services\Funnel\PracticePackService;
use Livewire\Livewire;

/**
 * lead_capture.feature — the offer conversion. There is no free trial: claiming the offer
 * registers an enrolment enquiry for the team to follow up (LG-07), and the AI practice-pack
 * PDF still assembles (LG-09).
 */
function seedActiveQuestions(int $n = 30): void
{
    foreach (range(1, $n) as $i) {
        PracticeQuestion::factory()->create([
            'subject' => 'Math', 'prompt' => "PQ{$i}?",
            'options' => ['a', 'b', 'c', 'd'], 'correct_index' => 1,
            'explanation' => 'Because.', 'is_active' => true,
        ]);
    }
}

it('records an enrolment enquiry when the offer is claimed, provisioning no account (LG-07)', function () {
    $lead = Lead::factory()->withReport()->create();

    Livewire::test(PlacementReportResult::class, ['leadId' => $lead->id])
        ->call('claimTrial')
        ->assertRedirect(route('contact'));

    $lead->refresh();
    expect($lead->converted_at)->not->toBeNull();

    // No trial/free account is created — enrolment is handled manually by the team.
    expect(User::where('email', $lead->email)->exists())->toBeFalse();
})->group('scenario:LG-07');

it('renders the AI practice pack as a real PDF (LG-09)', function () {
    seedActiveQuestions(30);
    config()->set('funnel.pack_questions', 30);

    $path = app(PracticePackService::class)->renderPdf('Standard 4');

    expect(file_exists($path))->toBeTrue()
        ->and(substr(file_get_contents($path), 0, 4))->toBe('%PDF');
    @unlink($path);
})->group('scenario:LG-09');

it('the practice pack assembles the configured number of questions (LG-09)', function () {
    seedActiveQuestions(40);
    config()->set('funnel.pack_questions', 30);
    expect(app(PracticePackService::class)->assemble()->count())->toBe(30);
})->group('scenario:LG-09');

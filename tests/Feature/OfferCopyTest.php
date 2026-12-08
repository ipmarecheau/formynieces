<?php

use App\Mail\PlacementReportMail;
use App\Mail\SeaQuestionMail;
use App\Models\Lead;
use App\Models\PracticeQuestion;
use App\Models\User;

/**
 * The lessons + tutor-app offer ($600 / $800 TTD a month): no free tier, trial, free month, refund,
 * "free during launch" billing or reward-economy wording survives on the surfaces
 * the browser sweep does not reach (emails, billing, Terms, blog).
 */
function oldOfferPhrases(): array
{
    return ['free month', 'Start free', 'free during launch', 'no charges yet', 'money-back', 'Doubloons', 'perks', 'Shore leave', 'not a school, a tutor'];
}

it('sends lead emails that book a placement call, not a free month', function () {
    $lead = Lead::factory()->create(['placement_band' => 'On track', 'next_step' => 'Practise fractions']);
    $question = PracticeQuestion::factory()->create(['options' => ['a', 'b', 'c', 'd'], 'correct_index' => 0]);

    foreach ([(new PlacementReportMail($lead))->render(), (new SeaQuestionMail($question))->render()] as $html) {
        expect($html)->toContain('Book a free placement call')->toContain(route('book.call'));
        foreach (oldOfferPhrases() as $phrase) {
            expect($html)->not->toContain($phrase);
        }
    }
});

it('shows parents billing without launch-period or price wording', function () {
    $this->actingAs(User::factory()->create(['role' => 'guardian']));

    $html = $this->get(route('guardian.account'))->assertOk()->getContent();

    expect($html)->toContain('billed monthly by our team');
    foreach (oldOfferPhrases() as $phrase) {
        expect($html)->not->toContain($phrase);
    }
});

it('keeps old offer wording off the Terms, FAQ and blog', function (string $route) {
    $html = $this->get(route($route))->assertOk()->getContent();

    foreach (oldOfferPhrases() as $phrase) {
        expect($html)->not->toContain($phrase);
    }
})->with(['terms', 'faq', 'blog.index']);

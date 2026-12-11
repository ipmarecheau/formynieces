<?php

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

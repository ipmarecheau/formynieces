<?php

use App\Models\GuardianProfile;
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
    $guardian = User::factory()->create(['role' => 'guardian']);
    GuardianProfile::factory()->onboarded()->create(['user_id' => $guardian->id]);   // /account waits for the wizard
    $this->actingAs($guardian);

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

it('keeps old offer wording and retired features out of every blog article', function () {
    $files = glob(database_path('data/blog/*.md'));
    expect($files)->not->toBeEmpty();

    foreach ($files as $file) {
        $body = file_get_contents($file);
        foreach ([...oldOfferPhrases(), 'capture your child\'s marked school work', 'placement report'] as $phrase) {
            expect(str_contains($body, $phrase))->toBeFalse("{$phrase} found in ".basename($file));
        }
    }
});

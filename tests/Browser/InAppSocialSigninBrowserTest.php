<?php

/**
 * Inside the SmoothSeas iPhone/Android apps, social sign-in would open the phone's
 * browser and leave the app signed out, so the apps hide it and lead with email.
 */
beforeEach(function () {
    config([
        'services.google.client_id' => 'test-id',
        'services.google.client_secret' => 'test-secret',
    ]);
});

it('shows social sign-in on the website', function (string $path) {
    visit($path)
        ->assertVisible('.soc-btns')
        ->assertNoJavascriptErrors();
})->with(['/login', '/register']);

it('hides social sign-in inside the apps and keeps email sign-in', function (string $path, string $emailButton) {
    visit($path)
        ->withUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 SmoothSeasApp')
        ->assertMissing('.soc-btns')
        ->assertDontSee('Continue with Google')
        ->assertSee($emailButton)
        ->assertNoJavascriptErrors();
})->with([
    ['/login', 'Welcome back'],
    ['/register', 'Create Account'],
]);

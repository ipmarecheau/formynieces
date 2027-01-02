<?php

use App\Models\User;

/**
 * On the smallest phone we support (320×453) the bars, headings, padding and decorative icons
 * step down a size, while reading text, 44px taps and the map markers keep theirs.
 */
it('steps the child screens down a size on the smallest phone', function (string $view, string $rule) {
    $css = file_get_contents(resource_path("views/{$view}"));
    $block = str($css)->after('@media (max-width: 360px) {')->before("\n        }")->value();

    expect($css)->toContain('@media (max-width: 360px) {')
        ->and($block)->toContain($rule);
})->with([
    'top bar' => ['voyage/overworld.blade.php', '.vy-nav { padding: 4px 8px; gap: 6px; }'],
    'island bar' => ['voyage/island.blade.php', '.vy-back { padding: 0 10px; font-size: 0.8rem; }'],
    'profile chip' => ['components/student-profile-menu.blade.php', '.spm-avatar { width: 30px; height: 30px;'],
    'map buttons' => ['components/map-viewport.blade.php', '.mv-findme { padding: 0 12px; font-size: 0.78rem; }'],
    'treasure chest' => ['livewire/treasure-chest.blade.php', '.tc-chest { font-size: 68px; }'],
    'orders sheet' => ['livewire/captains-orders.blade.php', '.co-ring { width: 38px; height: 38px; }'],
    'level page' => ['livewire/module-entry.blade.php', '.me-start, .me-card > .me-start { font-size: 16px; padding: 13px 22px; }'],
]);

it('keeps taps finger-sized and answers readable on the smallest phone', function () {
    foreach (['voyage/overworld.blade.php', 'voyage/island.blade.php', 'components/map-viewport.blade.php',
        'livewire/captains-orders.blade.php', 'livewire/module-entry.blade.php'] as $view) {
        $block = str(file_get_contents(resource_path("views/{$view}")))
            ->after('@media (max-width: 360px) {')->before('}'."\n".'    </style>')->value();

        expect($block)->not->toMatch('/min-height:\s*(?:[0-3]\d|4[0-3])px/')
            ->not->toContain('.mv-marker');
    }
});

it('sends the smaller sizes with the child home page', function () {
    $student = User::factory()->create([
        'role' => 'student', 'onboarding_completed_at' => now(), 'email_verified_at' => now(),
    ]);

    $this->actingAs($student)->get(route('student.voyage'))
        ->assertOk()
        ->assertSee('.vy-orders-chip { padding: 6px 10px; font-size: 0.8rem; }', false);
});

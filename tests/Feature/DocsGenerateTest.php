<?php

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;

/** Tooling test for `docs:generate` — not a BDD scenario, left untagged. */
it('labels retired features as retired, not MVP or roadmap', function () {
    Artisan::call('docs:generate');
    $index = File::get(base_path('docs/features/index.md'));

    expect($index)
        ->toContain('| Free plan — the map and mastery quizzes, with teaching behind the wall | retired |')
        ->toContain("| Smooth's Chest — the cosmetic marketplace | retired |")
        ->toContain('| Streaks — pace and celebration | MVP |');
});

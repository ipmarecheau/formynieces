<?php

use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Pacing\AdventureMapBuilder;
use Database\Seeders\ModulePrerequisiteSeeder;
use Database\Seeders\SyllabusModuleSeeder;

/**
 * IR — the island progress ring on the Voyage overworld: earned progress only (a ring, a gold
 * pennant, a polish wave), never a percentage, and nothing on a locked island.
 */
function irStudent(): User
{
    test()->seed(SyllabusModuleSeeder::class);
    test()->seed(ModulePrerequisiteSeeder::class);

    return User::create([
        'name' => 'Ria',
        'email' => 'ring-'.uniqid().'@students.formynieces.com',
        'password' => 'secret-password',
        'role' => 'student',
        'onboarding_completed_at' => now(),
        'welcomed_at' => now(),
    ]);
}

/** @param  array<int, int>  $moduleIds */
function irConquer(User $student, array $moduleIds, string $status = 'mastered'): void
{
    foreach ($moduleIds as $moduleId) {
        StudentProgress::create([
            'student_id' => $student->id,
            'module_id' => $moduleId,
            'status' => $status,
            'mastered_at' => now()->subDay(),
            'confirmed_at' => now()->subDay(),
            'score' => 100,
        ]);
    }
}

/** The overworld marker for one island — the `<a …>` block keyed by its slug. */
function irMarker(string $html, string $slug): string
{
    preg_match('/<a\b[^>]*data-island-slug="'.preg_quote($slug, '/').'".*?<\/a>/s', $html, $match);

    return $match[0] ?? '';
}

it('fills an open island\'s ring with the levels she has conquered, with no number or percentage', function () {
    $student = irStudent();
    $first = app(AdventureMapBuilder::class)->buildVoyage($student)[0];
    irConquer($student, collect($first['levels'])->take(3)->pluck('id')->all());

    $html = $this->actingAs($student)->get(route('student.voyage'))->assertOk()->getContent();
    $marker = irMarker($html, $first['slug']);

    expect($marker)->toContain('vy-ring')
        ->and($marker)->toContain('data-ring="3/'.$first['total'].'"');

    // The ring itself carries no text at all — no count, no percentage, no pace words.
    preg_match('/<span class="vy-ring".*?<\/span>/s', $marker, $ring);
    expect(trim(strip_tags($ring[0] ?? 'missing')))->toBe('')
        ->and($marker)->not->toContain('%</')
        ->and(strtolower(strip_tags($marker)))->not->toContain('behind');
})->group('scenario:IR-01');

it('flies a gold pennant on a fully conquered island', function () {
    $student = irStudent();
    $first = app(AdventureMapBuilder::class)->buildVoyage($student)[0];
    irConquer($student, collect($first['levels'])->pluck('id')->all());

    $html = $this->actingAs($student)->get(route('student.voyage'))->assertOk()->getContent();
    $marker = irMarker($html, $first['slug']);

    expect($marker)->toContain('data-ring="'.$first['total'].'/'.$first['total'].'"')
        ->and($marker)->toContain('vy-ring is-full')
        ->and($marker)->toContain('vy-pennant');
})->group('scenario:IR-02');

it('shows a small wave on an island holding a level due a polish', function () {
    $student = irStudent();
    $first = app(AdventureMapBuilder::class)->buildVoyage($student)[0];
    irConquer($student, [$first['levels'][0]['id']], 'mastered_review');

    $html = $this->actingAs($student)->get(route('student.voyage'))->assertOk()->getContent();

    expect(irMarker($html, $first['slug']))->toContain('vy-wave');

    // An island with nothing due a polish has no wave.
    $student2 = User::create([
        'name' => 'Ana', 'email' => 'ring2-'.uniqid().'@students.formynieces.com',
        'password' => 'secret-password', 'role' => 'student',
        'onboarding_completed_at' => now(), 'welcomed_at' => now(),
    ]);
    $html2 = $this->actingAs($student2)->get(route('student.voyage'))->getContent();
    expect(irMarker($html2, $first['slug']))->not->toContain('vy-wave');
})->group('scenario:IR-03');

it('puts no ring, pennant or wave on a locked island', function () {
    $student = irStudent();
    $islands = app(AdventureMapBuilder::class)->buildVoyage($student);
    $locked = collect($islands)->firstWhere('state', 'locked');
    expect($locked)->not->toBeNull();

    $html = $this->actingAs($student)->get(route('student.voyage'))->assertOk()->getContent();
    $marker = irMarker($html, $locked['slug']);

    expect($marker)->not->toBe('')
        ->and($marker)->not->toContain('vy-ring')
        ->and($marker)->not->toContain('vy-pennant')
        ->and($marker)->not->toContain('vy-wave');
})->group('scenario:IR-04');

it('counts only the levels she can play, so a full ring matches the pennant, and keeps the boat clear of the ring', function () {
    $student = irStudent();
    $first = app(AdventureMapBuilder::class)->buildVoyage($student)[0];
    $levels = collect($first['levels']);

    // One level on the island becomes a bare placeholder (no description, no questions, no lesson).
    $placeholder = $levels->last()['id'];
    SyllabusModule::whereKey($placeholder)->update(['description' => null]);
    irConquer($student, $levels->pluck('id')->reject(fn (int $id): bool => $id === $placeholder)->all());

    $island = app(AdventureMapBuilder::class)->buildVoyage($student)[0];
    $ring = AdventureMapBuilder::ringFor($island);
    expect($island['playable_total'])->toBe($levels->count() - 1)
        ->and($ring['full'])->toBeTrue()
        ->and($ring['done'])->toBe($ring['total']);

    $html = $this->actingAs($student)->get(route('student.voyage'))->assertOk()->getContent();
    expect(irMarker($html, $first['slug']))->toContain('vy-pennant')
        ->and($html)->toContain('translate(-155%, -85%)');   // UX: the boat moors beside the island

    // U-2: near the map's left edge the boat moors on the other side, so it is never clipped.
    $current = collect(app(AdventureMapBuilder::class)->buildVoyage($student))->firstWhere('current', true);
    preg_match('/<[^>]*class="[^"]*vy-boat[^"]*"/', $html, $boat);
    expect($html)->toContain('.vy-boat.is-flipped')
        ->and(str_contains($boat[0] ?? '', 'is-flipped'))->toBe($current['x'] < 12);

    // U-1: on a "This week" island the pennant moves clear of the chip.
    expect($html)->toContain('.vy-island.is-thisweek .vy-pennant');

    // PU-12: there the gold flag on the gold chip gets a navy outline, so it stays readable.
    expect($html)->toContain('.vy-island.is-thisweek .vy-pennant-flag { stroke: #0c2440;');

    // Fix pass: near the map's left or right edge the "This week" ribbon hangs inward, never clipped.
    expect($html)->toContain('.vy-thisweek.is-edge-left { left: 0; transform: none; }');
})->group('scenario:IR-05', 'scenario:PU-12');

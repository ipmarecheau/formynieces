<?php

use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Practice\CompetencyCheck;
use Database\Seeders\ElaAnchorQuestionSeeder;
use Database\Seeders\MathAnchorQuestionSeeder;
use Database\Seeders\ModulePrerequisiteSeeder;
use Database\Seeders\PracticeQuestionSeeder;
use Database\Seeders\SyllabusModuleSeeder;
use Database\Seeders\WritingAnchorQuestionSeeder;

/**
 * Layer-1 regression guards for the two reported production incidents:
 *   1. Learner progress wiped when new features are pushed.
 *   2. Practice "banks run out" and the child dead-ends.
 *
 * These are deterministic and run in CI — they are the stop-the-bleeding guards,
 * independent of the (advisory) persona-simulation agent.
 */

/* ───────────────────────── Guard B — progress survives content updates ───────────────────────── */

it('preserves student progress when the content seeders re-run on deploy', function () {
    // A learner with real progress against a seeded module.
    $this->seed(SyllabusModuleSeeder::class);
    $module = SyllabusModule::query()->orderBy('id')->firstOrFail();
    $student = User::factory()->create(['role' => 'student']);

    $progress = StudentProgress::create([
        'student_id' => $student->id,
        'module_id' => $module->id,
        'status' => 'mastered',
        'streak_question_ids' => [11, 22, 33],
    ]);

    $modulesBefore = SyllabusModule::query()->pluck('id')->sort()->values();

    // Re-run the content seeder exactly as a deploy would for a content update.
    // It MUST be an idempotent upsert (updateOrCreate on the stable code), never a
    // truncate — truncating cascades through module_id and wipes every learner's
    // progress (the incident that destroyed real progress three times).
    $this->seed(SyllabusModuleSeeder::class);

    // Progress still exists, intact, and still points at the same module.
    $fresh = StudentProgress::find($progress->id);
    expect($fresh)->not->toBeNull();
    expect($fresh->status)->toBe('mastered');
    expect($fresh->module_id)->toBe($module->id);

    // And no module was deleted/recreated under a new id (which is what cascades).
    expect(SyllabusModule::query()->pluck('id')->sort()->values()->all())
        ->toBe($modulesBefore->all());
})->group('regression', 'guard:progress-preservation');

it('never truncates or mass-deletes syllabus_modules in any seeder (the cascade source)', function () {
    // student_progress.module_id is cascadeOnDelete, so deleting a module deletes the
    // learner's progress. Scoped deletes of *questions* are fine (they do not cascade to
    // progress); the one unsafe operation is wiping syllabus_modules itself. Guard that
    // exact operation at the source, across every seeder.
    $seederFiles = glob(database_path('seeders/*.php')) ?: [];

    $violations = [];
    foreach ($seederFiles as $path) {
        $src = file_get_contents($path);
        $name = basename($path);

        // SyllabusModule::truncate() / SyllabusModule::query()->delete() / SyllabusModule::...->delete()
        if (preg_match('/SyllabusModule::\s*(query\(\)\s*->\s*)?(truncate|delete)\s*\(/', $src)) {
            $violations[] = "{$name}: SyllabusModule truncate/mass-delete";
        }
        // DB::table('syllabus_modules')->...->truncate()/delete()
        if (preg_match('/table\(\s*[\'"]syllabus_modules[\'"]\s*\)[^;]*->\s*(truncate|delete)\s*\(/s', $src)) {
            $violations[] = "{$name}: syllabus_modules table truncate/delete";
        }
    }

    expect($violations)->toBe([], 'Wiping syllabus_modules cascades to student_progress: '.implode('; ', $violations));
})->group('regression', 'guard:progress-preservation');

/* ───────────────────────── Guard A — practice banks are deep enough to not dead-end ───────────────────────── */

it('stocks every practiced module at each difficulty rung so a mastery check cannot dead-end', function () {
    $this->seed(SyllabusModuleSeeder::class);
    $this->seed(ModulePrerequisiteSeeder::class);
    $this->seed(MathAnchorQuestionSeeder::class);
    $this->seed(ElaAnchorQuestionSeeder::class);
    $this->seed(WritingAnchorQuestionSeeder::class);
    $this->seed(PracticeQuestionSeeder::class);

    // Every module that is practiceable (has any active question) must carry at least
    // the number of distinct questions a competency check consumes at each rung —
    // otherwise the no-repeat selection exhausts and the child hits "coming soon".
    $practicedModuleIds = PracticeQuestion::query()
        ->where('is_active', true)
        ->distinct()
        ->pluck('module_id');

    expect($practicedModuleIds)->not->toBeEmpty();

    $understocked = [];
    foreach ($practicedModuleIds as $moduleId) {
        foreach (CompetencyCheck::DIFFICULTIES as $difficulty) {
            $count = PracticeQuestion::query()
                ->where('module_id', $moduleId)
                ->where('is_active', true)
                ->where('difficulty', $difficulty)
                ->count();

            if ($count < CompetencyCheck::QUESTIONS_PER_DIFFICULTY) {
                $understocked[] = "module {$moduleId} @ difficulty {$difficulty}: {$count} (need ".CompetencyCheck::QUESTIONS_PER_DIFFICULTY.')';
            }
        }
    }

    expect($understocked)->toBe([], 'Under-stocked rungs will dead-end practice: '.implode('; ', $understocked));
})->group('regression', 'guard:bank-depth');

it('fails the content gate when a masterable module is under the depth floor', function () {
    // A module practiceable only at difficulty 1 — the exact shape that dead-ends a
    // mastery check — must make `content:coverage --gate` exit non-zero so deploy.sh
    // can act on it.
    $module = SyllabusModule::factory()->create();
    PracticeQuestion::factory()->create([
        'module_id' => $module->id,
        'difficulty' => 1,
        'is_active' => true,
    ]);

    $this->artisan('content:coverage --gate')->assertExitCode(1);
})->group('regression', 'guard:bank-depth');

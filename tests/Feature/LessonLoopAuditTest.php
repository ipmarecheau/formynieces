<?php

use App\Models\Lesson;
use App\Models\PracticeQuestion;
use App\Models\StudentProgress;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Lessons\LessonLoopAudit;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Notification;

/** Lesson loop audit — a no-AI simulation of learning loop v2 over a level's content. */
function loopAuditModule(string $topic, array $perRung, bool $withLesson = true, ?SyllabusModule $prerequisite = null): SyllabusModule
{
    $module = SyllabusModule::create([
        'subject' => 'Math', 'topic' => $topic, 'sea_section' => 'A',
        'sequence_order' => SyllabusModule::count() + 1, 'pacing_week' => 1, 'description' => 'A level.', 'resources' => [],
    ]);
    foreach ($perRung as $difficulty => $count) {
        for ($i = 0; $i < $count; $i++) {
            PracticeQuestion::create([
                'module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $difficulty,
                'sequence_order' => $i + 1, 'prompt' => "Round the number {$difficulty}-{$i} to the nearest ten?",
                'explanation' => 'Look at the ones digit. Five or more rounds up.', 'options' => ['A', 'B', 'C', 'D'], 'correct_index' => 1,
                'is_active' => true, 'distractor_notes' => ['misconceptions' => ['0' => 'rounds-down']],
            ]);
        }
    }
    if ($withLesson) {
        $items = fn (string $prefix): array => array_map(fn (int $n): array => ['prompt' => "{$prefix} {$n}5 to the nearest ten", 'answer' => (string) (($n + 1) * 10)], range(1, 4));
        Lesson::create(['module_id' => $module->id, 'title' => "Learning {$topic}", 'is_published' => true, 'blocks' => [
            ['type' => 'text', 'content' => 'Rounding finds the nearest ten.'],
            ['type' => 'check', 'question' => 'Round 46 to the nearest ten.', 'options' => ['40', '50'], 'answer' => 1,
                'explain' => 'Six is five or more, so round up.', 'rule' => 'Look at the ones digit: five or more rounds the number up.', 'practiceItems' => $items('Round')],
            ['type' => 'fillblank', 'prompt' => '44 rounds to ___.', 'answer' => '40',
                'explain' => 'Four is less than five, so round down.', 'rule' => 'Less than five in the ones digit rounds the number down.', 'practiceItems' => $items('Round down')],
        ]]);
    }
    if ($prerequisite) {
        $module->prerequisites()->attach($prerequisite->id);
    }

    return $module;
}

it('finds a well-stocked lesson ready for the loop, and leaves nothing behind', function () {
    $base = loopAuditModule('Place value', [1 => 4, 3 => 4], withLesson: false);
    $module = loopAuditModule('Rounding', [1 => 15, 3 => 15, 5 => 20], prerequisite: $base);
    $users = User::count();

    $result = app(LessonLoopAudit::class)->audit($module);

    expect($result['gaps'])->toBe([])
        ->and($result['status'])->toBe('ready')
        ->and(array_keys($result['journeys']))->toHaveCount(3)
        ->and(collect($result['journeys'])->flatten(1)->every(fn (array $step): bool => $step['ok']))->toBeTrue();

    // Rolled back: no synthetic children or progress stay behind.
    expect(User::count())->toBe($users)->and(StudentProgress::count())->toBe(0);
})->group('lesson-loop-audit');

it('flags a fifteen-Tricky bank as too thin for a missed re-check and a second one', function () {
    $base = loopAuditModule('Place value', [1 => 4, 3 => 4], withLesson: false);
    $module = loopAuditModule('Rounding', [1 => 15, 3 => 15, 5 => 15], prerequisite: $base);

    $result = app(LessonLoopAudit::class)->audit($module);

    expect(array_column($result['gaps'], 'key'))->toBe(['recheck.fresh'])
        ->and($result['status'])->toBe('gaps');
})->group('lesson-loop-audit');

it('reports the dead ends a thin level would put a child in', function () {
    $module = loopAuditModule('Fractions', [1 => 4, 3 => 3, 5 => 3], withLesson: false);

    $result = app(LessonLoopAudit::class)->audit($module);
    $keys = array_column($result['gaps'], 'key');

    expect($result['status'])->toBe('blocked')
        ->and($keys)->toContain('lesson.published', 'reteach.rule', 'reteach.proof', 'practice.medium', 'warmup.prerequisite', 'practice.standard')
        ->and($result['gaps'][0]['severity'])->toBe('blocker');
})->group('lesson-loop-audit');

it('writes a report per lesson and an index', function () {
    $module = loopAuditModule('Rounding', [1 => 15, 3 => 15, 5 => 15]);
    $out = storage_path('framework/testing/lesson-loop-audit');
    File::deleteDirectory($out);

    $this->artisan('lessons:loop-audit', ['--out' => $out])->assertSuccessful();

    expect(File::exists("{$out}/index.md"))->toBeTrue()
        ->and(File::get("{$out}/index.md"))->toContain('Rounding')
        ->and(File::files("{$out}/lessons"))->toHaveCount(1)
        ->and(File::get(File::files("{$out}/lessons")[0]->getPathname()))->toContain('## Gaps to cover', '## Simulated children');
    Notification::assertNothingSent();
    File::deleteDirectory($out);
})->group('lesson-loop-audit');

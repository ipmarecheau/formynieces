<?php

use App\Livewire\ModuleEntry;
use App\Models\PracticeQuestion;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Support\OptionShuffler;
use App\Support\QuestionBankRepair;
use Livewire\Livewire;
use Symfony\Component\Yaml\Yaml;

/**
 * Child-day audit (2026-12-12), P1: answers must not be guessable by position, and the
 * bank must not carry garbled options or questions with two right answers.
 */
it('gives a stable shuffled display order that varies between questions', function () {
    $order = OptionShuffler::displayOrder(4, 'seed-a');

    expect($order)->toEqualCanonicalizing([0, 1, 2, 3])
        ->and(OptionShuffler::displayOrder(4, 'seed-a'))->toBe($order);

    // Across many questions the correct (authored-first) option is not always shown first.
    $firstShown = collect(range(1, 200))->filter(fn (int $i): bool => OptionShuffler::displayOrder(4, "q{$i}")[0] === 0)->count();
    expect($firstShown)->toBeGreaterThan(20)->toBeLessThan(90);
});

it('shuffles the quick check and still marks the original answer', function () {
    $student = User::create(['name' => 'Ava', 'email' => 'ava-shuffle@test.com', 'password' => bcrypt('x'), 'role' => 'student', 'onboarding_completed_at' => now()]);
    $module = SyllabusModule::create(['subject' => 'Math', 'topic' => 'Place Value', 'sea_section' => 'A', 'sequence_order' => 1, 'pacing_week' => 1, 'description' => 'x', 'resources' => []]);
    foreach ([1, 1, 3, 3, 5, 5] as $i => $d) {
        PracticeQuestion::create(['module_id' => $module->id, 'subject' => 'Math', 'sea_section' => 'A', 'difficulty' => $d, 'prompt' => "D{$d} q{$i}", 'options' => ['right', 'w1', 'w2', 'w3'], 'correct_index' => 0, 'explanation' => 'x', 'is_active' => true]);
    }

    $component = Livewire::actingAs($student)->test(ModuleEntry::class, ['module' => $module])->call('beginCheck');

    foreach ($component->get('checkQuestions') as $question) {
        expect($question['order'])->toEqualCanonicalizing([0, 1, 2, 3]);
    }

    // She gets two right (original index 0) and four wrong; the outcome tells her the score.
    foreach ([0, 0, 1, 2, 3, 1] as $answer) {
        $component->call('answerCheck', $answer);
    }

    $component->assertSet('checkCorrect', 2)->assertSee('You knew')->assertSee('2 of 6');
});

it('repairs a garbled option and the ambiguous 4,611 question', function () {
    $digit = QuestionBankRepair::repair('In the number 4,611, what is the value of the digit 1?', ['10', '1_0', '1', '11'], 2);

    expect($digit['prompt'])->toBe('In the number 4,661, what is the value of the digit 1?')
        ->and($digit['options'])->toBe(['10', '100', '1', '11']);

    $rounding = QuestionBankRepair::repair('Round 1,152 to the nearest thousand.', ['2,000', '1,000', '0', '1,000_0'], 1);
    expect($rounding['options'])->toBe(['2,000', '1,000', '0', '1,200']);

    $again = QuestionBankRepair::repair($digit['prompt'], $digit['options'], 2);
    expect($again['changed'])->toBeFalse();
});

it('leaves no garbled options or repeated-digit questions in the seed bank', function () {
    $bank = Yaml::parseFile(database_path('data/practice_question_bank.yaml'));
    $questions = array_is_list($bank) ? $bank : reset($bank);

    $broken = collect($questions)->filter(function (array $q): bool {
        $options = array_map('strval', $q['options'] ?? []);

        return QuestionBankRepair::repair((string) $q['prompt'], $options, (int) $q['correct_index'])['changed'];
    });

    expect($broken)->toBeEmpty();
});

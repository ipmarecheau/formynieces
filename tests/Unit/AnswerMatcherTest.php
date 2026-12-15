<?php

use App\Support\AnswerMatcher;
use App\Support\NumberFormat;

/** LL-34 — a right answer typed the way a child types it is marked right. */
it('accepts a right answer however a child types it', function (string $typed, string $expected, string $prompt) {
    expect(AnswerMatcher::matches($typed, $expected, $prompt))->toBeTrue();
})->with([
    'case and full stop' => ['Babies.', 'babies', "the plural of 'baby'"],
    'leading article' => ['the cities', 'cities', ''],
    'thousands comma' => ['45,306', '45306', ''],
    'thousands space' => ['45 306', '45,306', ''],
    'units on the typed side' => ['12 cm', '12', 'How long is it?'],
    'the full equation' => ['3 x 4 = 12', '12', '3 x 4'],
    'times sign' => ['3×4', '3 x 4', ''],
    'the filled-in line' => ['The cat sat on the mat', 'sat', 'Fill the gap: The cat ___ on the mat'],
])->group('scenario:LL-34');

it('does not accept a wrong answer or an unsimplified fraction', function (string $typed, string $expected) {
    expect(AnswerMatcher::matches($typed, $expected))->toBeFalse();
})->with([
    'wrong word' => ['babys', 'babies'],
    'wrong number' => ['45,307', '45306'],
    'not in lowest terms' => ['2/4', '1/2'],
])->group('scenario:LL-34');

it('turns a bare practice-item prompt into a question she can answer', function () {
    expect(AnswerMatcher::questionFor("the plural of 'baby'"))->toBe("What is the plural of 'baby'?")
        ->and(AnswerMatcher::questionFor('3 x 4'))->toBe('3 x 4 = ?')
        ->and(AnswerMatcher::questionFor('Fill the gap: The cat ___ on the mat'))->toBe('Fill the gap: The cat ___ on the mat')
        ->and(AnswerMatcher::isNumeric('45,306'))->toBeTrue()
        ->and(AnswerMatcher::isNumeric('babies'))->toBeFalse();
})->group('scenario:LL-34');

/** Polish — one number style: option text matches the prompts' comma grouping. */
it('writes grouped thousands with commas', function () {
    expect(NumberFormat::groups('45 306'))->toBe('45,306')
        ->and(NumberFormat::groups('1 250 000'))->toBe('1,250,000')
        ->and(NumberFormat::groups('3 4'))->toBe('3 4');
})->group('scenario:LL-46');

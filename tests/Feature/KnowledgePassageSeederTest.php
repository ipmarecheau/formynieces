<?php

use App\Models\ReadingPassage;
use App\Models\VocabularyWord;
use Database\Seeders\KnowledgePassageSeeder;
use Symfony\Component\Yaml\Yaml;

/** Child-day audit: the knowledge passages load cleanly and re-running never rewrites them. */
it('loads every knowledge passage with a subject, a cited source, questions and vocabulary', function () {
    (new KnowledgePassageSeeder)->run();

    $entries = Yaml::parseFile(database_path('data/knowledge_passages.yaml'))['passages'];
    expect(ReadingPassage::whereNotNull('subject')->count())->toBe(count($entries));

    ReadingPassage::whereNotNull('subject')->get()->each(function (ReadingPassage $passage): void {
        expect($passage->source)->not->toBeEmpty()
            ->and($passage->reading_level)->toBeBetween(3, 7)
            ->and(collect($passage->questions)->where('type', 'mc'))->toHaveCount(2)
            ->and($passage->vocabularyWords)->toHaveCount(3);

        foreach ($passage->vocabularyWords as $word) {
            expect($passage->body)->toContain($word->context_sentence);
        }
    });
});

it('is add-only: re-running keeps existing passages and their vocabulary untouched', function () {
    (new KnowledgePassageSeeder)->run();
    $passage = ReadingPassage::whereNotNull('subject')->first();
    $passage->update(['body' => 'A body a child already read.']);
    $wordIds = VocabularyWord::where('passage_id', $passage->id)->pluck('id')->all();

    (new KnowledgePassageSeeder)->run();

    expect($passage->fresh()->body)->toBe('A body a child already read.')
        ->and(VocabularyWord::where('passage_id', $passage->id)->pluck('id')->all())->toBe($wordIds)
        ->and(ReadingPassage::where('title', $passage->title)->count())->toBe(1);
});

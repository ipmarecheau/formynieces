<?php

namespace Database\Seeders;

use App\Models\ReadingPassage;
use App\Models\VocabularyWord;
use Illuminate\Database\Seeder;
use Symfony\Component\Yaml\Yaml;

/**
 * Seeds the knowledge-building Morning Tide passages (database/data/knowledge_passages.yaml):
 * cited news excerpts and history, geography, arts and science reading (child-day audit).
 *
 * ADD-ONLY and safe to re-run on production: a passage that already exists (by title) only has
 * its subject and source refreshed — its body, questions and vocabulary are never rewritten,
 * because children's answers and vocabulary history point at them.
 */
class KnowledgePassageSeeder extends Seeder
{
    public function run(): void
    {
        $path = database_path('data/knowledge_passages.yaml');
        if (! is_file($path)) {
            return;
        }

        foreach (Yaml::parseFile($path)['passages'] ?? [] as $entry) {
            $meta = [
                'subject' => $entry['subject'] ?? null,
                'source' => $entry['source'] ?? null,
                'source_url' => $entry['source_url'] ?? null,
            ];

            $existing = ReadingPassage::where('title', $entry['title'])->first();
            if ($existing !== null) {
                $existing->update($meta);

                continue;
            }

            $body = trim(preg_replace('/\s+/', ' ', (string) $entry['body']));
            $passage = ReadingPassage::create([
                'title' => $entry['title'],
                'body' => $body,
                'reading_level' => (int) $entry['reading_level'],
                'word_count' => str_word_count($body),
                'questions' => $entry['questions'] ?? [],
                'is_active' => $entry['is_active'] ?? true,
                ...$meta,
            ]);

            foreach ($entry['vocabulary'] ?? [] as $word) {
                VocabularyWord::create([
                    'passage_id' => $passage->id,
                    'word' => $word['word'],
                    'definition' => $word['definition'],
                    'context_sentence' => $word['context_sentence'],
                ]);
            }
        }
    }
}

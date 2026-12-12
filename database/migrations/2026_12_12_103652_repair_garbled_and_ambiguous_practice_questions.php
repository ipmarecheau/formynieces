<?php

use App\Models\PracticeQuestion;
use App\Support\QuestionBankRepair;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Child-day audit (2026-12-12): repair practice questions with a garbled "_0" distractor
 * and "value of the digit" questions whose digit appears twice (two right answers).
 * See App\Support\QuestionBankRepair. content_hash is recomputed so a later db:seed of the
 * (also-repaired) YAML stays a no-op. Data-only and idempotent, so down() is a no-op.
 */
return new class extends Migration
{
    public function up(): void
    {
        // Scan every row in PHP: LIKE's "_" wildcard can't be escaped portably across SQLite/MySQL.
        DB::table('practice_questions')
            ->orderBy('id')
            ->chunkById(200, function ($rows): void {
                foreach ($rows as $row) {
                    $options = json_decode((string) $row->options, true);
                    if (! is_array($options)) {
                        continue;
                    }

                    $repaired = QuestionBankRepair::repair((string) $row->prompt, array_values($options), (int) $row->correct_index);
                    if (! $repaired['changed']) {
                        continue;
                    }

                    DB::table('practice_questions')->where('id', $row->id)->update([
                        'prompt' => $repaired['prompt'],
                        'options' => json_encode($repaired['options']),
                        'content_hash' => PracticeQuestion::hashFor($repaired['prompt'], $repaired['options']),
                    ]);
                }
            });
    }

    public function down(): void
    {
        // Data repair is not meaningfully reversible.
    }
};

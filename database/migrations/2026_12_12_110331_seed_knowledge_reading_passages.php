<?php

use Database\Seeders\KnowledgePassageSeeder;
use Illuminate\Database\Migrations\Migration;

/**
 * Child-day audit (2026-12-12): load the knowledge-building Morning Tide passages on deploy
 * (production deploys run migrations, never db:seed). KnowledgePassageSeeder is add-only and
 * idempotent, so it never disturbs passages children have already read.
 */
return new class extends Migration
{
    public function up(): void
    {
        // Tests build their own passages; keep the content load out of the test database.
        if (app()->environment('testing')) {
            return;
        }

        (new KnowledgePassageSeeder)->run();
    }

    public function down(): void
    {
        // Content load: leave the passages in place (children's reading history refers to them).
    }
};

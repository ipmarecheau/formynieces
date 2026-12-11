<?php

use App\Support\TableArchive;
use Illuminate\Database\Migrations\Migration;

/**
 * Feature cleanup 2026-12-10: the school journal (school_journal.feature) is retired.
 * Rows are copied to storage/app/private/archive/feature-cleanup-2026-12-10 first; the
 * uploaded paper images stay where they are on disk.
 */
return new class extends Migration
{
    public function up(): void
    {
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'school_journal_questions');
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'school_strand_signals');
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'school_journal_entries');
        TableArchive::dropColumn('feature-cleanup-2026-12-10', 'daily_plans', 'focus_hint');
    }

    /**
     * Irreversible: the data lives in the archive.
     */
    public function down(): void {}
};

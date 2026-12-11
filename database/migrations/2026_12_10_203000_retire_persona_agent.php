<?php

use App\Support\TableArchive;
use Illuminate\Database\Migrations\Migration;

/**
 * Feature cleanup 2026-12-10: the nightly persona agent (persona_agent.feature) is retired.
 * Runs and findings are copied to storage/app/private/archive/feature-cleanup-2026-12-10 first.
 */
return new class extends Migration
{
    public function up(): void
    {
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'persona_findings');
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'persona_runs');
    }

    /**
     * Irreversible: the data lives in the archive.
     */
    public function down(): void {}
};

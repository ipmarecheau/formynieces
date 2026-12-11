<?php

use App\Support\TableArchive;
use Illuminate\Database\Migrations\Migration;

/**
 * Feature cleanup 2026-12-10: guided user testing (guided_user_testing.feature) is retired.
 * Tester verdicts are copied to storage/app/private/archive/feature-cleanup-2026-12-10 first.
 */
return new class extends Migration
{
    public function up(): void
    {
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'verification_runs');
    }

    /**
     * Irreversible: the data lives in the archive.
     */
    public function down(): void {}
};

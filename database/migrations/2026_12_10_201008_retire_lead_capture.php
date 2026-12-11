<?php

use App\Support\TableArchive;
use Illuminate\Database\Migrations\Migration;

/**
 * Feature cleanup 2026-12-10: the lead magnet (lead_capture.feature) is retired.
 * Rows are copied to storage/app/private/archive/feature-cleanup-2026-12-10 before the drop.
 */
return new class extends Migration
{
    public function up(): void
    {
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'leads');
        TableArchive::dropColumn('feature-cleanup-2026-12-10', 'users', 'trial_ends_at');
    }

    /**
     * Irreversible: the data lives in the archive, not in a schema we can recreate meaningfully.
     */
    public function down(): void {}
};

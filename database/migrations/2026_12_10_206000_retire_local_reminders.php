<?php

use App\Support\TableArchive;
use Illuminate\Database\Migrations\Migration;

/**
 * Feature cleanup 2026-12-10: on-device local reminders (local_reminders.feature) are retired.
 * The per-user opt-out is copied to storage/app/private/archive/feature-cleanup-2026-12-10 first.
 */
return new class extends Migration
{
    public function up(): void
    {
        TableArchive::dropColumn('feature-cleanup-2026-12-10', 'users', 'reminders_opt_out');
    }

    /**
     * Irreversible: the data lives in the archive.
     */
    public function down(): void {}
};

<?php

use App\Support\TableArchive;
use Illuminate\Database\Migrations\Migration;

/**
 * Feature cleanup 2026-12-10: the live chat widget (live_chat.feature) is retired.
 * Transcripts are copied to storage/app/private/archive/feature-cleanup-2026-12-10 first.
 */
return new class extends Migration
{
    public function up(): void
    {
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'chat_messages');
        TableArchive::dropTable('feature-cleanup-2026-12-10', 'chat_conversations');
    }

    /**
     * Irreversible: the data lives in the archive.
     */
    public function down(): void {}
};

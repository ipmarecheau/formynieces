<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Learning loop audit: a re-teach remembers when its lesson part is done (so the proof can't be
 * opened first) and closes itself when she abandons it (so help can trigger again).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('reteach_sessions', function (Blueprint $table): void {
            $table->timestamp('lesson_completed_at')->nullable()->after('left_in_progress_at');
            $table->timestamp('expired_at')->nullable()->after('completed_at');
        });
    }

    public function down(): void
    {
        Schema::table('reteach_sessions', function (Blueprint $table): void {
            $table->dropColumn(['lesson_completed_at', 'expired_at']);
        });
    }
};

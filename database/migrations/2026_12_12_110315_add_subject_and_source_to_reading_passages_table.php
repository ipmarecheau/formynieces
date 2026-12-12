<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Child-day audit (2026-12-12): Morning Tide passages build knowledge — each can carry a
 * subject (news, history, geography, arts, science, nature) and a cited source shown to the child.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('reading_passages', function (Blueprint $table) {
            $table->string('subject', 20)->nullable()->after('reading_level');
            $table->string('source')->nullable()->after('subject');
            $table->string('source_url', 500)->nullable()->after('source');
        });
    }

    public function down(): void
    {
        Schema::table('reading_passages', function (Blueprint $table) {
            $table->dropColumn(['subject', 'source', 'source_url']);
        });
    }
};

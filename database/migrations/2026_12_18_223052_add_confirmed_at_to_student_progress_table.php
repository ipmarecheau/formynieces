<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Learning loop v2, Phase 2 — Learned, then Mastered (LL-60..63). Clearing Tricky makes a level
 * Learned (status "mastered", confirmed_at null); a no-help re-check two days later confirms it
 * as Mastered. Levels mastered before this change keep their star: they are confirmed already.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('student_progress', function (Blueprint $table) {
            $table->timestamp('confirmed_at')->nullable();
        });

        DB::table('student_progress')
            ->whereIn('status', ['mastered', 'mastered_review'])
            ->update(['confirmed_at' => DB::raw('COALESCE(mastered_at, updated_at, CURRENT_TIMESTAMP)')]);
    }

    public function down(): void
    {
        Schema::table('student_progress', function (Blueprint $table) {
            $table->dropColumn('confirmed_at');
        });
    }
};

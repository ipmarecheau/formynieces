<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Learning loop v2, Phase 1 — the stuck ladder (LL-54..58). Per level, per child:
 * how many help rounds she has needed since she last climbed, whether the level is resting
 * until tomorrow, the different way back in it reopens with, and when her grown-up was told.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('student_progress', function (Blueprint $table) {
            $table->unsignedTinyInteger('help_rounds')->default(0);
            $table->timestamp('parked_until')->nullable();
            $table->string('reopen_step', 16)->nullable();   // warmup → examples → null (practice)
            $table->timestamp('stuck_noted_at')->nullable();
            $table->timestamp('last_help_at')->nullable();   // counting boundary for the next stuck signal
        });
    }

    public function down(): void
    {
        Schema::table('student_progress', function (Blueprint $table) {
            $table->dropColumn(['help_rounds', 'parked_until', 'reopen_step', 'stuck_noted_at', 'last_help_at']);
        });
    }
};

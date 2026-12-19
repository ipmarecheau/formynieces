<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Loop v2 audit #2 — a missed re-check tops the level up on Medium WITHOUT taking its star away.
 * topped_up_at marks a level she had learned and is now polishing: the map, the island lock, the
 * practice gate and the week's targets still count it as conquered until she re-climbs Tricky.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('student_progress', function (Blueprint $table) {
            $table->timestamp('topped_up_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('student_progress', function (Blueprint $table) {
            $table->dropColumn('topped_up_at');
        });
    }
};

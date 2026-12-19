<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Learning loop v2, Phase 3 — daily missions (DM-01..05). Today's mission is composed once and
 * kept on the day's plan, so its parts stay the same all day.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('daily_plans', function (Blueprint $table) {
            $table->json('mission')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('daily_plans', function (Blueprint $table) {
            $table->dropColumn('mission');
        });
    }
};

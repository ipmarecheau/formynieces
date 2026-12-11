<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * TC-01 — each reward pops a treasure chest once. Rewards earned before the chest existed are
 * marked celebrated, so a returning child isn't met with a flood of old chests.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('xp_events', function (Blueprint $table) {
            $table->timestamp('celebrated_at')->nullable()->after('awarded_on');
        });

        DB::table('xp_events')->update(['celebrated_at' => now()]);
    }

    public function down(): void
    {
        Schema::table('xp_events', function (Blueprint $table) {
            $table->dropColumn('celebrated_at');
        });
    }
};

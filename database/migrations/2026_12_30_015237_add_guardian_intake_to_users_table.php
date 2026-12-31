<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * PW-04: what the grown-up told us about a child in the parent onboarding wizard — goals, worries,
 * study rhythm, device, pronoun — kept on the child's own row. Guardian-layer only: never shown to
 * the child.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->json('guardian_intake')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('guardian_intake');
        });
    }
};

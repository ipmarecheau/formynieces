<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Loop v2 audit F7 — a say-back that ran out of tries ("idk", key-mashing) finishes the remediation so
 * she is never trapped, but it is recorded here as accepted WITHOUT understanding, and counts as a help round.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('reteach_sessions', function (Blueprint $table) {
            $table->unsignedSmallInteger('sayback_unconfirmed')->default(0);
        });
    }

    public function down(): void
    {
        Schema::table('reteach_sessions', function (Blueprint $table) {
            $table->dropColumn('sayback_unconfirmed');
        });
    }
};

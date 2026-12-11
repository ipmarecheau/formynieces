<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * OV-01..09 — the child onboarding voyage: the name Smooth uses, their boat, their daily
 * reminder time, and when the world reveal played.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('preferred_name', 40)->nullable();
            $table->string('boat_name', 40)->nullable();
            $table->string('boat_colour', 20)->nullable();
            $table->string('reminder_time', 5)->nullable();
            $table->timestamp('world_revealed_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['preferred_name', 'boat_name', 'boat_colour', 'reminder_time', 'world_revealed_at']);
        });
    }
};

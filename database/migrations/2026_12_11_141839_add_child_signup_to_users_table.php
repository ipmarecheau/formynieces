<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * CS-01..13 — a child can sign up themselves. Until their grown-up confirms, the account is
 * pending: guardian_email holds where the confirmation went, pending_since when it started.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('guardian_email')->nullable();
            $table->timestamp('pending_since')->nullable()->index();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['pending_since']);
            $table->dropColumn(['guardian_email', 'pending_since']);
        });
    }
};

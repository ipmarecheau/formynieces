<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Phase 4 — XP-10..13 (an XP ledger that only rises, weekly boards by nickname) and CR-01..05
 * (crews of about six that persist after class, each with a moderated chatroom).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('xp_events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->string('source');            // introduce | answer | mastery | class | homework | drill
            $table->string('reference');         // what earned it, so each action pays once
            $table->unsignedSmallInteger('points');
            $table->date('awarded_on');          // the local (T&T) day, for the weekly boards
            $table->timestamps();
            $table->unique(['student_id', 'source', 'reference']);
            $table->index(['awarded_on', 'student_id']);
        });

        Schema::create('crews', function (Blueprint $table) {
            $table->id();
            $table->string('class_group');
            $table->string('name');
            $table->timestamps();
        });

        Schema::create('crew_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('crew_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->timestamps();
        });

        Schema::create('crew_messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('crew_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->text('body');
            $table->string('status');            // shown | blocked
            $table->string('blocked_reason')->nullable();
            $table->timestamps();
            $table->index(['crew_id', 'created_at']);
        });

        Schema::table('users', function (Blueprint $table) {
            $table->string('nickname')->nullable();
            $table->boolean('leaderboard_opt_out')->default(false);
            $table->boolean('crew_chat_opt_out')->default(false);
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['nickname', 'leaderboard_opt_out', 'crew_chat_opt_out']);
        });
        Schema::dropIfExists('crew_messages');
        Schema::dropIfExists('crew_members');
        Schema::dropIfExists('crews');
        Schema::dropIfExists('xp_events');
    }
};

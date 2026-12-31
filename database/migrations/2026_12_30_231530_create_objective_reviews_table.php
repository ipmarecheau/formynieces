<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * RQ-05..12 — each child's adaptive review schedule, one row per covered MOE objective. It replaces
 * the flat 14-day review for levels whose objectives have real SEA questions (objective_review_since).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('objective_reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->unsignedSmallInteger('sea_objective_id');
            $table->unsignedTinyInteger('box')->default(1);
            $table->timestamp('due_at');
            $table->timestamp('last_seen_at')->nullable();
            $table->boolean('last_correct')->nullable();
            $table->unsignedSmallInteger('right_count')->default(0);
            $table->unsignedSmallInteger('miss_count')->default(0);
            $table->unsignedTinyInteger('misses_in_row')->default(0);
            $table->timestamps();
            $table->unique(['student_id', 'sea_objective_id']);
            $table->index(['student_id', 'due_at']);
            $table->foreign('sea_objective_id')->references('id')->on('sea_objectives')->cascadeOnDelete();
        });

        Schema::table('student_progress', function (Blueprint $table) {
            $table->timestamp('objective_review_since')->nullable();
        });

        Schema::table('past_paper_attempt_items', function (Blueprint $table) {
            $table->timestamp('scheduled_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('past_paper_attempt_items', function (Blueprint $table) {
            $table->dropColumn('scheduled_at');
        });
        Schema::table('student_progress', function (Blueprint $table) {
            $table->dropColumn('objective_review_since');
        });
        Schema::dropIfExists('objective_reviews');
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Homework (HW-01..09): an assignment set for a class, one submission row per child
 * (so the teacher sees who is missing, not only who handed in), and its uploaded pages.
 * Additive only.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('homework_assignments', function (Blueprint $table) {
            $table->id();
            $table->string('class_group');
            $table->string('title');
            $table->text('instructions')->nullable();
            $table->date('due_on');
            $table->string('worksheet_path')->nullable();
            $table->dateTime('reminder_sent_at')->nullable();
            $table->timestamps();
        });

        Schema::create('homework_submissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('homework_assignment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->string('uploaded_by')->nullable(); // student | guardian
            $table->dateTime('submitted_at')->nullable();
            $table->boolean('is_late')->default(false);
            $table->string('mark')->nullable();
            $table->text('comment')->nullable();
            $table->dateTime('marked_at')->nullable();
            $table->text('ai_reading')->nullable();
            $table->string('ai_suggested_mark')->nullable();
            $table->text('ai_suggested_comment')->nullable();
            $table->timestamps();
            $table->unique(['homework_assignment_id', 'student_id']);
        });

        Schema::create('homework_pages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('homework_submission_id')->constrained()->cascadeOnDelete();
            $table->string('path');
            $table->string('mime');
            $table->unsignedSmallInteger('position')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('homework_pages');
        Schema::dropIfExists('homework_submissions');
        Schema::dropIfExists('homework_assignments');
    }
};

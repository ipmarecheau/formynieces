<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Live classes (CL-01..11): the child's class, each evening's session, attendance,
 * the teacher's messages to a child (practice sets and nudges), and live quiz mode.
 * Additive only — no existing column is changed or dropped.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // CL-01: a teacher's placement; null = placed by target_sea_year.
            $table->string('class_group')->nullable()->after('target_sea_year');
            // CL-03: the family's switch for class pushes (billing pushes are unaffected).
            $table->boolean('class_push_opt_out')->default(false)->after('push_opt_out');
        });

        Schema::create('class_sessions', function (Blueprint $table) {
            $table->id();
            $table->string('class_group');
            $table->date('class_date');
            $table->dateTime('starts_at');
            $table->dateTime('ends_at');
            $table->text('covered')->nullable();
            $table->json('groups')->nullable();
            $table->dateTime('reminder_sent_at')->nullable();
            $table->dateTime('absence_checked_at')->nullable();
            $table->dateTime('summary_sent_at')->nullable();
            $table->timestamps();
            $table->unique(['class_group', 'class_date']);
        });

        Schema::create('class_attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('class_session_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->dateTime('joined_at');
            $table->timestamps();
            $table->unique(['class_session_id', 'student_id']);
        });

        Schema::create('class_messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('class_session_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->string('kind'); // practice | nudge
            $table->foreignId('syllabus_module_id')->nullable()->constrained()->nullOnDelete();
            $table->text('body')->nullable();
            $table->dateTime('seen_at')->nullable();
            $table->timestamps();
            $table->index(['student_id', 'seen_at']);
        });

        Schema::create('live_questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('class_session_id')->constrained()->cascadeOnDelete();
            $table->foreignId('practice_question_id')->nullable()->constrained()->nullOnDelete();
            $table->text('prompt');
            $table->json('options');
            $table->unsignedTinyInteger('correct_index');
            $table->string('status')->default('open'); // open | closed | revealed
            $table->dateTime('closes_at')->nullable();
            $table->dateTime('revealed_at')->nullable();
            $table->dateTime('recorded_at')->nullable();
            $table->timestamps();
        });

        Schema::create('live_answers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('live_question_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->unsignedTinyInteger('chosen_index');
            $table->boolean('is_correct');
            $table->timestamps();
            $table->unique(['live_question_id', 'student_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('live_answers');
        Schema::dropIfExists('live_questions');
        Schema::dropIfExists('class_messages');
        Schema::dropIfExists('class_attendances');
        Schema::dropIfExists('class_sessions');
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['class_group', 'class_push_opt_out']);
        });
    }
};

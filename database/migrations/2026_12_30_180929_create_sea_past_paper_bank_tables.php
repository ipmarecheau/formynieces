<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * PB-01..25 — the SEA past paper bank imported from the AntigravityPastPapers repo: MOE objectives
 * and their module mapping, the 16 rendered versions of every question, and online attempts
 * (exam sittings, drills, exam checks) with per-question answers and timing.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sea_objectives', function (Blueprint $table) {
            $table->unsignedSmallInteger('id')->primary();
            $table->string('subject', 16)->default('Math');
            $table->string('strand', 32);
            $table->string('subtopic');
            $table->char('process', 1);
            $table->text('text');
            $table->timestamps();
        });

        Schema::create('sea_objective_module', function (Blueprint $table) {
            $table->unsignedSmallInteger('sea_objective_id');
            $table->foreignId('syllabus_module_id')->constrained('syllabus_modules')->cascadeOnDelete();
            $table->boolean('is_primary')->default(false);
            $table->primary(['sea_objective_id', 'syllabus_module_id']);
            $table->foreign('sea_objective_id')->references('id')->on('sea_objectives')->cascadeOnDelete();
        });

        Schema::table('past_papers', function (Blueprint $table) {
            $table->unsignedSmallInteger('year')->nullable()->after('subject');
            $table->string('exam_code')->nullable()->after('year');
            $table->unsignedSmallInteger('duration_minutes')->nullable()->after('exam_code');
            $table->unsignedSmallInteger('total_marks')->nullable()->after('duration_minutes');
            $table->unsignedSmallInteger('start_page')->nullable()->after('total_marks');
        });

        Schema::table('past_paper_questions', function (Blueprint $table) {
            $table->string('spec_key', 16)->nullable()->after('number');
            $table->unsignedTinyInteger('section')->nullable()->after('spec_key');
            $table->string('answer_type', 24)->nullable()->after('item_type');
            $table->json('answer_meta')->nullable()->after('answer_type');
            $table->longText('render_source')->nullable()->after('answer_meta');
        });

        Schema::create('past_paper_question_objective', function (Blueprint $table) {
            $table->foreignId('past_paper_question_id')->constrained()->cascadeOnDelete();
            $table->unsignedSmallInteger('sea_objective_id');
            $table->unsignedTinyInteger('position')->default(0);
            $table->primary(['past_paper_question_id', 'sea_objective_id']);
            $table->foreign('sea_objective_id')->references('id')->on('sea_objectives')->cascadeOnDelete();
            $table->index('sea_objective_id');
        });

        Schema::create('past_paper_question_versions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('past_paper_question_id')->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('version');
            $table->json('params');
            $table->longText('prompt_html');
            $table->longText('diagram_html');
            $table->json('answer');
            $table->json('sample_text')->nullable();
            $table->longText('solution_html');
            $table->json('solution_steps')->nullable();
            $table->string('steps_status', 16)->nullable();
            $table->timestamps();
            $table->unique(['past_paper_question_id', 'version']);
        });

        Schema::create('past_paper_attempts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->string('mode', 16);
            $table->foreignId('past_paper_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('syllabus_module_id')->nullable()->constrained('syllabus_modules')->nullOnDelete();
            $table->unsignedSmallInteger('sea_objective_id')->nullable();
            $table->string('version_strategy', 16)->default('original');
            $table->unsignedInteger('time_limit_seconds')->nullable();
            $table->timestamp('started_at');
            $table->timestamp('submitted_at')->nullable();
            $table->unsignedInteger('seconds_used')->nullable();
            $table->unsignedSmallInteger('score')->nullable();
            $table->unsignedSmallInteger('auto_marks')->nullable();
            $table->unsignedSmallInteger('open_marks')->nullable();
            $table->json('strand_breakdown')->nullable();
            $table->boolean('passed')->nullable();
            $table->timestamps();
            $table->index(['student_id', 'mode', 'submitted_at']);
        });

        Schema::create('past_paper_attempt_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('past_paper_attempt_id')->constrained()->cascadeOnDelete();
            $table->foreignId('past_paper_question_version_id')->constrained()->cascadeOnDelete();
            $table->unsignedSmallInteger('position');
            $table->json('response')->nullable();
            $table->boolean('is_correct')->nullable();
            $table->unsignedSmallInteger('marks_awarded')->nullable();
            $table->unsignedSmallInteger('max_marks');
            $table->unsignedInteger('seconds_spent')->default(0);
            $table->timestamp('answered_at')->nullable();
            $table->timestamp('checked_at')->nullable();
            $table->timestamps();
            $table->unique(['past_paper_attempt_id', 'position']);
        });

        Schema::table('student_progress', function (Blueprint $table) {
            $table->timestamp('exam_ready_at')->nullable();
            $table->timestamp('exam_check_missed_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('student_progress', function (Blueprint $table) {
            $table->dropColumn(['exam_ready_at', 'exam_check_missed_at']);
        });
        Schema::dropIfExists('past_paper_attempt_items');
        Schema::dropIfExists('past_paper_attempts');
        Schema::dropIfExists('past_paper_question_versions');
        Schema::dropIfExists('past_paper_question_objective');
        Schema::table('past_paper_questions', function (Blueprint $table) {
            $table->dropColumn(['spec_key', 'section', 'answer_type', 'answer_meta', 'render_source']);
        });
        Schema::table('past_papers', function (Blueprint $table) {
            $table->dropColumn(['year', 'exam_code', 'duration_minutes', 'total_marks', 'start_page']);
        });
        Schema::dropIfExists('sea_objective_module');
        Schema::dropIfExists('sea_objectives');
    }
};

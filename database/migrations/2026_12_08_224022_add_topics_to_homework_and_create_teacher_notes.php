<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * HW-11: homework is tied to a plan topic and is either paper (photos, marked by the teacher)
 * or app (a drill on the topic, marked by the app). CP-08: the teacher's weekly note per child.
 * CL-18: practice answers record the chosen option.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('homework_assignments', function (Blueprint $table) {
            $table->foreignId('syllabus_module_id')->nullable()->after('class_group')->constrained('syllabus_modules')->nullOnDelete();
            $table->string('kind')->default('paper')->after('syllabus_module_id');
            $table->unsignedSmallInteger('questions')->default(10)->after('kind');
        });

        // CL-18: which option a child chose, so the teacher's brief can name the commonest wrong answers.
        Schema::table('practice_attempts', function (Blueprint $table) {
            $table->tinyInteger('chosen_index')->nullable()->after('is_correct');
        });

        Schema::create('teacher_notes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->date('week_start');
            $table->text('body');
            $table->foreignId('author_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['student_id', 'week_start']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('teacher_notes');

        Schema::table('practice_attempts', function (Blueprint $table) {
            $table->dropColumn('chosen_index');
        });

        Schema::table('homework_assignments', function (Blueprint $table) {
            $table->dropConstrainedForeignId('syllabus_module_id');
            $table->dropColumn(['kind', 'questions']);
        });
    }
};

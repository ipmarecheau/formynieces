<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * CP-01..06 class plans, CL-15 topic-tagged quick questions, ED-01..04 exam drills.
     */
    public function up(): void
    {
        Schema::create('class_plan_topics', function (Blueprint $table) {
            $table->id();
            $table->string('class_group');
            $table->foreignId('syllabus_module_id')->constrained()->cascadeOnDelete();
            $table->date('class_date');
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();
            $table->unique(['class_group', 'syllabus_module_id']);
            $table->index(['class_group', 'class_date']);
        });

        Schema::table('live_questions', function (Blueprint $table) {
            $table->foreignId('syllabus_module_id')->nullable()->after('practice_question_id')->constrained()->nullOnDelete();
        });

        Schema::create('exam_drills', function (Blueprint $table) {
            $table->id();
            $table->string('class_group');
            $table->date('held_on');
            $table->json('question_ids');
            $table->unsignedSmallInteger('minutes')->default(30);
            $table->timestamps();
            $table->unique(['class_group', 'held_on']);
        });

        Schema::create('exam_drill_attempts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('exam_drill_id')->constrained()->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->json('answers')->nullable();
            $table->unsignedSmallInteger('score')->nullable();
            $table->unsignedSmallInteger('total')->nullable();
            $table->dateTime('started_at');
            $table->dateTime('finished_at')->nullable();
            $table->timestamps();
            $table->unique(['exam_drill_id', 'student_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('exam_drill_attempts');
        Schema::dropIfExists('exam_drills');
        Schema::table('live_questions', function (Blueprint $table) {
            $table->dropConstrainedForeignId('syllabus_module_id');
        });
        Schema::dropIfExists('class_plan_topics');
    }
};

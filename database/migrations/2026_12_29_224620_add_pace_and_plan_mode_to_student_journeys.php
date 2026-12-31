<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * PC + SS — the pace-tailored plan and the SEA Sprint live on the child's journey.
 *
 *  - plan_mode: standard | sprint_3m | sprint_1m (SS-01), with the sprint's chosen topics
 *    snapshotted when the guardian picks it (SS-02) so her route doesn't shift week to week, when it
 *    started (its length sizes the weekly cap) and when it was finished (SS-08).
 *  - plan_changed_by / plan_changed_at: who last changed the plan or daily minutes — guardian, admin
 *    or teacher (AP-xx audit trail; there is no app-wide audit log).
 *  - daily_minutes: the grown-up's planned daily study time (PC-03/PC-08); null = the default.
 *  - the last pace reading (PC-04/PC-06): needed pace, actual pace, the tailored weekly cap, and the
 *    guardian-only pace-gap flag with the grown-up's answer to it. Never shown to the child.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('student_journeys', function (Blueprint $table) {
            $table->string('plan_mode')->default('standard')->after('exam_date');
            $table->json('sprint_module_ids')->nullable()->after('plan_mode');
            $table->date('sprint_started_at')->nullable()->after('sprint_module_ids');
            $table->dateTime('sprint_completed_at')->nullable()->after('sprint_started_at');
            $table->foreignId('plan_changed_by')->nullable()->after('sprint_completed_at')->constrained('users')->nullOnDelete();
            $table->dateTime('plan_changed_at')->nullable()->after('plan_changed_by');
            $table->unsignedSmallInteger('daily_minutes')->nullable()->after('sprint_module_ids');
            $table->decimal('needed_weekly_pace', 6, 2)->nullable()->after('required_pace');
            $table->decimal('actual_weekly_pace', 6, 2)->nullable()->after('needed_weekly_pace');
            $table->unsignedSmallInteger('tailored_weekly_cap')->nullable()->after('actual_weekly_pace');
            $table->boolean('pace_gap_flagged')->default(false)->after('tailored_weekly_cap');
            $table->string('pace_gap_choice')->nullable()->after('pace_gap_flagged');
            $table->dateTime('pace_gap_choice_at')->nullable()->after('pace_gap_choice');
        });
    }

    public function down(): void
    {
        Schema::table('student_journeys', function (Blueprint $table) {
            $table->dropConstrainedForeignId('plan_changed_by');
            $table->dropColumn([
                'plan_mode',
                'sprint_started_at',
                'sprint_completed_at',
                'plan_changed_at',
                'sprint_module_ids',
                'daily_minutes',
                'needed_weekly_pace',
                'actual_weekly_pace',
                'tailored_weekly_cap',
                'pace_gap_flagged',
                'pace_gap_choice',
                'pace_gap_choice_at',
            ]);
        });
    }
};

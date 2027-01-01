<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * UT (2027-01-01): guided user testing returns, loaded from every live scenario in the specs.
 *
 * verification_runs is rebuilt with the shape it had when it was retired (2026-12-10, archived to
 * storage/app/private/archive/feature-cleanup-2026-12-10). scenario_snapshots is new: the tool's
 * memory of every scenario it has seen, so it can say what is new, changed or gone (drift).
 */
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('verification_runs')) {
            Schema::create('verification_runs', function (Blueprint $table) {
                $table->id();
                $table->string('tester_email')->default('');
                $table->string('tester_timezone')->nullable();
                $table->string('tester_name');
                $table->string('feature');
                $table->string('scenario_id');
                $table->string('result');
                $table->string('spec_hash', 12)->nullable();
                $table->string('impl_hash', 12)->nullable();
                $table->string('verified_commit', 40)->nullable();
                $table->string('change_notified_hash', 25)->nullable();
                $table->timestamp('expected_at')->nullable();
                $table->timestamp('first_reminder_sent_at')->nullable();
                $table->timestamp('second_reminder_sent_at')->nullable();
                $table->text('notes')->nullable();
                $table->string('screenshot_path')->nullable();
                $table->timestamps();

                $table->unique(['tester_email', 'scenario_id']);
                $table->index(['scenario_id', 'result']);
                $table->index('feature');
                $table->index(['result', 'expected_at']);
            });
        }

        Schema::create('scenario_snapshots', function (Blueprint $table) {
            $table->id();
            $table->string('scenario_id')->unique();
            $table->string('feature');
            $table->string('title');
            $table->string('spec_hash', 12);
            $table->timestamp('first_seen_at');
            $table->timestamp('spec_changed_at')->nullable();
            $table->timestamp('removed_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('scenario_snapshots');
        Schema::dropIfExists('verification_runs');
    }
};

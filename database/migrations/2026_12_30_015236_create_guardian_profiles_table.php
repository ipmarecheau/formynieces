<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * PW-01: the grown-up's own profile, 1:1 with a guardian user — who they are to the child, how they
 * want to hear from us, and where they are in the parent onboarding wizard.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('guardian_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            // mother / father / grandparent / aunt_uncle / guardian / sibling / tutor / other
            $table->string('relationship', 20)->nullable();
            $table->string('relationship_other', 60)->nullable();
            $table->string('salutation', 60)->nullable();
            $table->json('update_channels')->nullable();
            // needs_me / weekly / daily
            $table->string('digest_frequency', 12)->default('daily');
            $table->unsignedTinyInteger('children_planned')->nullable();
            $table->string('onboarding_step', 20)->nullable();
            $table->string('onboarding_furthest', 20)->nullable();
            $table->json('answered')->nullable();
            $table->timestamp('onboarded_at')->nullable();
            $table->timestamp('reminded_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('guardian_profiles');
    }
};

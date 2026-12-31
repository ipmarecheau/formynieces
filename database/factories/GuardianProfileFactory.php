<?php

namespace Database\Factories;

use App\Models\GuardianProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<GuardianProfile>
 */
class GuardianProfileFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->state(['role' => 'guardian']),
            'relationship' => fake()->randomElement(array_keys(GuardianProfile::RELATIONSHIP_NOUNS)),
            'relationship_other' => null,
            'salutation' => null,
            'update_channels' => ['email'],
            'digest_frequency' => GuardianProfile::DIGEST_DEFAULT,
            'onboarding_step' => null,
            'onboarding_furthest' => null,
            'answered' => [],
            'onboarded_at' => null,
            'reminded_at' => null,
        ];
    }

    /** Went through the whole wizard, every optional step answered. */
    public function onboarded(): static
    {
        return $this->state(fn (): array => [
            'onboarding_step' => 'done',
            'onboarding_furthest' => 'done',
            'answered' => ['goals', 'worries', 'rhythm', 'updates'],
            'onboarded_at' => now(),
        ]);
    }

    /** Finished the required screens but skipped every optional one. */
    public function skippedOptional(): static
    {
        return $this->state(fn (): array => [
            'onboarding_step' => 'done',
            'onboarding_furthest' => 'done',
            'answered' => [],
            'onboarded_at' => now(),
        ]);
    }
}

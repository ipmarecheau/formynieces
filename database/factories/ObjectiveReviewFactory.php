<?php

namespace Database\Factories;

use App\Models\ObjectiveReview;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ObjectiveReview>
 */
class ObjectiveReviewFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'student_id' => User::factory(),
            'sea_objective_id' => 1,
            'box' => 1,
            'due_at' => now()->addDays(3),
        ];
    }

    public function due(): static
    {
        return $this->state(fn (): array => ['due_at' => now()->subDay()]);
    }
}

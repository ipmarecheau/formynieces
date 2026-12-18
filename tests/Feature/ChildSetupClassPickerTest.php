<?php

// tests/Feature/ChildSetupClassPickerTest.php — GO-19: a guardian picks the child's class, not an exam year.

use App\Models\User;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Support\Facades\Mail;

beforeEach(fn () => Mail::fake());

it('asks for the child\'s class, Std 3, 4 or 5, with the live class for each', function () {
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now(), 'age_attested_at' => now()]);

    $this->actingAs($guardian)->get(route('child.setup'))->assertOk()
        ->assertSeeText('Their class')
        ->assertSee('name="standard" value="3"', false)
        ->assertSee('name="standard" value="4"', false)
        ->assertSee('name="standard" value="5"', false)
        ->assertDontSee('name="target_sea_year"', false)
        ->assertSee('data-offer-for="3 4"', false)
        ->assertSee('data-offer-for="5"', false)
        ->assertSeeText(config('classes.groups.accelerated.name'))
        ->assertSeeText(config('classes.groups.foundation.name'));
})->group('scenario:GO-19');

it('works out the SEA year from the class', function () {
    $this->travelTo(now()->setDate(2026, 12, 18));
    $guardian = User::factory()->create(['role' => 'guardian', 'email_verified_at' => now(), 'age_attested_at' => now()]);

    $this->actingAs($guardian)->post(route('child.store'), ['name' => 'Aria Mohammed', 'standard' => 4])
        ->assertRedirect(route('child.setup'));

    $child = User::where('role', 'student')->firstOrFail();
    expect($child->target_sea_year)->toBe(ChildSignup::seaYearFor(4))->toBe(2028);

    $this->actingAs($guardian)->post(route('child.store'), ['name' => 'Zed Ali', 'standard' => 6])
        ->assertSessionHasErrors('standard');
})->group('scenario:GO-19');

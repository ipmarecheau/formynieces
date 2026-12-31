<?php

use App\Models\GuardianProfile;
use App\Models\User;

it('routes a verified guardian with no student to her dashboard', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);

    // She reaches the dashboard, not the verify-email screen (email is verified).
    $this->post('/login', [
        'email' => $guardian->email,
        'password' => 'password',
    ])->assertRedirect(route('dashboard'));

    // PW-02 (2026-12-30): with no child and no finished parent wizard, Home hands her to the wizard.
    $this->actingAs($guardian)->get(route('guardian.dashboard'))->assertRedirect(route('parent.onboard'));
})->group('scenario:GO-03');

it('sends an existing guardian with an UNVERIFIED email to verify-email on login', function () {
    $guardian = User::factory()->unverified()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);

    // Login itself routes toward the dashboard, but the `verified` middleware on
    // the dashboard bounces an unverified email to the verification notice.
    $this->post('/login', [
        'email' => $guardian->email,
        'password' => 'password',
    ]);

    $this->actingAs($guardian)
        ->get(route('guardian.dashboard'))
        ->assertRedirect(route('verification.notice'));
})->group('scenario:GO-02');

it('routes a verified guardian who already has a student to the dashboard', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);
    User::factory()->create(['role' => 'student', 'parent_id' => $guardian->id]);

    $this->post('/login', [
        'email' => $guardian->email,
        'password' => 'password',
    ])->assertRedirect(route('dashboard'));
})->group('scenario:GO-18');

it('shows an Add child empty state on the dashboard for a guardian with no child', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);
    // PW-02: a parent who finished the wizard but has no child now (e.g. removed) sees the empty state.
    GuardianProfile::factory()->onboarded()->create(['user_id' => $guardian->id]);

    // No email re-verification: her verified email opens the dashboard directly.
    $this->actingAs($guardian)
        ->get(route('guardian.dashboard'))
        ->assertOk()
        ->assertSee('Add child')
        ->assertSee(route('child.setup'));
})->group('scenario:GO-18');

it('shows the Add child empty state on every guardian page while she has no child', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);
    GuardianProfile::factory()->onboarded()->create(['user_id' => $guardian->id]);

    // Progress is a separate page from the dashboard sections — it must also
    // show the empty state, not a blank/broken drill-down.
    foreach ([route('guardian.dashboard'), route('guardian.progress')] as $url) {
        $this->actingAs($guardian)
            ->get($url)
            ->assertOk()
            ->assertSee('Add child')
            ->assertSee(route('child.setup'));
    }
})->group('scenario:GO-18');

it('lets a no-child guardian add a child without any email verification step', function () {
    $guardian = User::factory()->create([
        'role' => 'guardian',
        'age_attested_at' => now(),
    ]);

    // Reaches child setup (no verification redirect) and creates the child.
    $this->actingAs($guardian)->get(route('child.setup'))->assertOk();

    $this->actingAs($guardian)->post(route('child.store'), [
        'name' => 'Amara',
        'password' => 'ChildPass123!',
        'password_confirmation' => 'ChildPass123!',
        'target_sea_year' => 2027,
    ])->assertRedirect(route('child.setup'));

    expect($guardian->students()->where('name', 'Amara')->exists())->toBeTrue();
})->group('scenario:GO-18');

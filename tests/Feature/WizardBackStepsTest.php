<?php

// tests/Feature/WizardBackStepsTest.php — CS-22: every sign-up step can be revisited.

use App\Livewire\VoyageOnboarding;
use Livewire\Livewire;

it('has a Back on every step before the pass, and step 1 goes back to "student or parent?"', function () {
    $wizard = Livewire::test(VoyageOnboarding::class)
        ->assertSee('href="'.route('signup.start').'"', false)
        ->assertSeeText('← Back')
        ->set('preferredName', 'Tia')->call('saveName')
        ->assertSeeText('← Back')
        ->call('chooseClass', 4)
        ->set('boatName', 'Gull')->call('saveBoat')
        ->assertSet('stage', 'pin')
        ->call('back')->assertSet('stage', 'boat')
        ->assertSet('boatName', 'Gull')      // earlier answers still filled in
        ->call('back')->call('back')->assertSet('stage', 'name')
        ->assertSet('preferredName', 'Tia');
})->group('scenario:CS-22');

it('follows the phone\'s back button through the steps, never past what the child has reached', function () {
    $wizard = Livewire::test(VoyageOnboarding::class)
        ->set('preferredName', 'Tia')->call('saveName')
        ->call('chooseClass', 4)
        ->assertSet('stage', 'boat');

    // The step lives in the address, so the phone's back steps back through the wizard...
    $wizard->set('stage', 'class')->assertSet('stage', 'class')->assertSet('preferredName', 'Tia');
    // ...and forward again, but never ahead of where the child has been.
    $wizard->set('stage', 'boat')->assertSet('stage', 'boat');
    $wizard->set('stage', 'email')->assertSet('stage', 'boat');
    $wizard->set('stage', 'nonsense')->assertSet('stage', 'boat');

    Livewire::withQueryParams(['step' => 'pass'])->test(VoyageOnboarding::class)->assertSet('stage', 'name');
})->group('scenario:CS-22');

it('shows one stop per step on the progress track', function () {
    $html = Livewire::test(VoyageOnboarding::class)->html();

    expect(substr_count($html, 'class="wz-stop'))->toBe(count(VoyageOnboarding::NEW_CHILD_STAGES));
})->group('scenario:CS-22');

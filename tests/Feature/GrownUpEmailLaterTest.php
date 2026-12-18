<?php

// tests/Feature/GrownUpEmailLaterTest.php — CS-19..21: a child can add their grown-up's email later.

use App\Livewire\VoyageOnboarding;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Livewire\Features\SupportTesting\Testable;
use Livewire\Livewire;

beforeEach(fn () => Mail::fake());

function gelWizardToEmail(): Testable
{
    return Livewire::test(VoyageOnboarding::class)
        ->set('preferredName', 'Tia')->call('saveName')
        ->call('chooseClass', 4)
        ->set('boatName', 'Gull')->call('saveBoat')
        ->call('savePin', '1357')
        ->assertSet('stage', 'email');
}

it('lets a child add their grown-up\'s email later and start sailing straight away', function () {
    $this->travelTo(now()->setDate(2026, 12, 18)->setTime(9, 0));

    $wizard = gelWizardToEmail()
        ->assertSeeText("I'll add it later", false)
        ->call('skipEmail')
        ->assertHasNoErrors()
        ->assertSet('stage', 'pass')
        ->assertSeeText('1357')
        ->assertSeeText("Add your grown-up's email soon", false)
        ->assertDontSeeText("Your login went to your grown-up's email", false);

    $child = User::where('role', 'student')->firstOrFail();
    expect($child->guardian_email)->toBeNull()
        ->and($child->isPendingConfirmation())->toBeTrue()
        ->and($child->pending_since->toDateString())->toBe('2026-12-18'); // the 10 days count from today
    $this->assertAuthenticatedAs($child);
    Mail::assertNothingSent();

    $wizard->call('next')->assertSet('stage', 'chart');
})->group('scenario:CS-19');

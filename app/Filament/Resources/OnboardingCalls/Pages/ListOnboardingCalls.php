<?php

namespace App\Filament\Resources\OnboardingCalls\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\OnboardingCalls\OnboardingCallsResource;
use Filament\Resources\Pages\ListRecords;

class ListOnboardingCalls extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = OnboardingCallsResource::class;

    protected ?string $subheading = 'Welcome calls booked by new families.';
}

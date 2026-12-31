<?php

namespace App\Filament\Resources\SeaObjectives\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\SeaObjectives\SeaObjectiveResource;
use Filament\Resources\Pages\ListRecords;

class ListSeaObjectives extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = SeaObjectiveResource::class;

    protected ?string $subheading = 'MOE objectives, their modules and real questions.';
}

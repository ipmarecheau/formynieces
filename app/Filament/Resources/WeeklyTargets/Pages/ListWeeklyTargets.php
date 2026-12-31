<?php

namespace App\Filament\Resources\WeeklyTargets\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\WeeklyTargets\WeeklyTargetResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListWeeklyTargets extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = WeeklyTargetResource::class;

    protected ?string $subheading = 'This week\'s topics for each child.';

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}

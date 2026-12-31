<?php

namespace App\Filament\Resources\PastPaperAttempts\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\PastPaperAttempts\PastPaperAttemptResource;
use Filament\Resources\Pages\ListRecords;

class ListPastPaperAttempts extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = PastPaperAttemptResource::class;

    protected ?string $subheading = 'Real SEA papers, drills and exam checks.';
}

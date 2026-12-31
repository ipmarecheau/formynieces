<?php

namespace App\Filament\Resources\CapReviews\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\CapReviews\CapReviewResource;
use Filament\Resources\Pages\ListRecords;

class ListCapReviews extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = CapReviewResource::class;

    protected ?string $subheading = 'Children who need more levels a week than their cap.';
}

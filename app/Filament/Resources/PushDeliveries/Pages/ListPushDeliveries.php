<?php

namespace App\Filament\Resources\PushDeliveries\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\PushDeliveries\PushDeliveriesResource;
use Filament\Resources\Pages\ListRecords;

class ListPushDeliveries extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = PushDeliveriesResource::class;

    protected ?string $subheading = 'Every push we tried to send, and what happened.';
}

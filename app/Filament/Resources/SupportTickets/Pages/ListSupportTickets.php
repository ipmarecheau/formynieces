<?php

namespace App\Filament\Resources\SupportTickets\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\SupportTickets\SupportTicketsResource;
use Filament\Resources\Pages\ListRecords;

class ListSupportTickets extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = SupportTicketsResource::class;

    protected ?string $subheading = 'Questions and problems sent from the app.';
}

<?php

namespace App\Filament\Resources\ContactMessages\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\ContactMessages\ContactMessagesResource;
use Filament\Resources\Pages\ListRecords;

class ListContactMessages extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = ContactMessagesResource::class;

    protected ?string $subheading = 'Messages from the website contact form.';
}

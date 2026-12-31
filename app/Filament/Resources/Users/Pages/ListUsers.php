<?php

namespace App\Filament\Resources\Users\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\Users\UserResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListUsers extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = UserResource::class;

    protected ?string $subheading = 'Everyone with an account — children, parents and staff.';

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}

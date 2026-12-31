<?php

namespace App\Filament\Resources\HomeworkAssignments\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\HomeworkAssignments\HomeworkAssignmentResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListHomeworkAssignments extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = HomeworkAssignmentResource::class;

    protected ?string $subheading = 'What each class is set, and what\'s handed in.';

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}

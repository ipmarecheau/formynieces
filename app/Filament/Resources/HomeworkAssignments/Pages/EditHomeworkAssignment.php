<?php

namespace App\Filament\Resources\HomeworkAssignments\Pages;

use App\Filament\Resources\HomeworkAssignments\HomeworkAssignmentResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditHomeworkAssignment extends EditRecord
{
    protected static string $resource = HomeworkAssignmentResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}

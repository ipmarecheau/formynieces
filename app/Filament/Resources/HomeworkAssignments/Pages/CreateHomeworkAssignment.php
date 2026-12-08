<?php

namespace App\Filament\Resources\HomeworkAssignments\Pages;

use App\Filament\Resources\HomeworkAssignments\HomeworkAssignmentResource;
use App\Services\Homework\HomeworkService;
use Filament\Resources\Pages\CreateRecord;

class CreateHomeworkAssignment extends CreateRecord
{
    protected static string $resource = HomeworkAssignmentResource::class;

    /** HW-01: every child in the class gets a submission row, and they and their guardian a push. */
    protected function afterCreate(): void
    {
        app(HomeworkService::class)->enrol($this->getRecord());
    }
}

<?php

namespace App\Filament\Resources\ClassPlanTopics\Pages;

use App\Filament\Resources\ClassPlanTopics\ClassPlanTopicResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditClassPlanTopic extends EditRecord
{
    protected static string $resource = ClassPlanTopicResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}

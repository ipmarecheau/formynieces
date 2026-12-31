<?php

namespace App\Filament\Resources\StudentPlans\Pages;

use App\Filament\Pages\Concerns\HasIconHeading;
use App\Filament\Resources\StudentPlans\StudentPlanResource;
use Filament\Resources\Pages\ListRecords;

class ListStudentPlans extends ListRecords
{
    use HasIconHeading;

    protected static string $resource = StudentPlanResource::class;

    protected ?string $subheading = 'Each child\'s plan, pace and daily minutes.';
}

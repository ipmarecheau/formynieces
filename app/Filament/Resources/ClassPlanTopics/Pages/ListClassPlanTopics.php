<?php

namespace App\Filament\Resources\ClassPlanTopics\Pages;

use App\Filament\Resources\ClassPlanTopics\ClassPlanTopicResource;
use App\Services\Classes\ClassPlan;
use App\Services\Classes\ClassTimetable;
use Carbon\CarbonImmutable;
use Filament\Actions\Action;
use Filament\Actions\CreateAction;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\ListRecords;

class ListClassPlanTopics extends ListRecords
{
    protected static string $resource = ClassPlanTopicResource::class;

    protected function getHeaderActions(): array
    {
        return [
            // CP-01: lay out a class's default plan from a start date (replaces that class's plan).
            Action::make('buildDefault')
                ->label('Build default plan')
                ->schema([
                    Select::make('class_group')
                        ->label('Class')
                        ->options(fn (): array => collect(app(ClassTimetable::class)->groups())->mapWithKeys(fn ($g) => [$g => app(ClassTimetable::class)->name($g)])->all())
                        ->required(),
                    DatePicker::make('from')->label('Starting from')->native(false)->default(now())->required(),
                ])
                ->requiresConfirmation()
                ->modalDescription('This replaces the whole plan for the class you pick.')
                ->action(function (array $data): void {
                    $count = app(ClassPlan::class)->buildDefault($data['class_group'], CarbonImmutable::parse($data['from'], app(ClassTimetable::class)->timezone()));
                    Notification::make()->title("Plan built — {$count} topics placed")->success()->send();
                }),
            CreateAction::make(),
        ];
    }
}

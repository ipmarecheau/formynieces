<?php

namespace App\Filament\Widgets;

use App\Filament\Pages\Gradebook;
use App\Filament\Pages\LiveClass;
use App\Filament\Pages\MarkingInbox;
use App\Filament\Resources\HomeworkAssignments\HomeworkAssignmentResource;
use App\Filament\Resources\StudentPlans\StudentPlanResource;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\TeachingToday;
use Carbon\CarbonImmutable;
use Filament\Widgets\Widget;

/**
 * TD-03 — Smooth greets the teacher, says how much needs her, and shows the next (or live) class
 * with a Join button; quick actions underneath.
 */
class TodayHero extends Widget
{
    protected static bool $isDiscovered = false;

    protected static bool $isLazy = false;

    protected string $view = 'filament.widgets.today-hero';

    protected int|string|array $columnSpan = 'full';

    /** @return array<string, mixed> */
    protected function getViewData(): array
    {
        $today = app(TeachingToday::class);
        $waiting = array_sum($today->needsYou());
        $now = CarbonImmutable::now(app(ClassTimetable::class)->timezone());
        $hour = $now->hour;

        return [
            'greeting' => match (true) {
                $hour < 12 => 'Good morning',
                $hour < 17 => 'Good afternoon',
                default => 'Good evening',
            },
            'date' => $now->format('l j F'),
            'firstName' => str(auth()->user()?->name ?? '')->before(' ')->toString(),
            'waiting' => $waiting,
            'next' => $today->nextClass(),
            'liveClassUrl' => LiveClass::getUrl(),
            'quickActions' => [
                ['label' => 'Mark homework', 'url' => MarkingInbox::getUrl(), 'icon' => 'heroicon-o-inbox-stack'],
                ['label' => 'Gradebook', 'url' => Gradebook::getUrl(), 'icon' => 'heroicon-o-academic-cap'],
                ['label' => 'Set homework', 'url' => HomeworkAssignmentResource::getUrl('create'), 'icon' => 'heroicon-o-pencil-square'],
                ['label' => 'Student plans', 'url' => StudentPlanResource::getUrl(), 'icon' => 'heroicon-o-map'],
            ],
        ];
    }
}

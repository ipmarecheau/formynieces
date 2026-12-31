<?php

namespace App\Filament\Widgets;

use App\Filament\Pages\MarkingInbox;
use App\Filament\Pages\StudentLogs;
use App\Filament\Resources\StudentPlans\StudentPlanResource;
use App\Filament\Resources\SupportTickets\SupportTicketsResource;
use App\Services\Classes\TeachingToday;
use Filament\Widgets\Widget;

/**
 * TD-04 — four numbers that need the teacher, each a link to where she deals with it:
 * papers to mark, pace gaps flagged, children quiet all week, open help tickets.
 */
class NeedsYou extends Widget
{
    protected static bool $isDiscovered = false;

    protected static bool $isLazy = false;

    protected string $view = 'filament.widgets.needs-you';

    protected int|string|array $columnSpan = 'full';

    /** @return array<string, mixed> */
    protected function getViewData(): array
    {
        $counts = app(TeachingToday::class)->needsYou();

        return [
            'tiles' => [
                ['key' => 'marking', 'count' => $counts['marking'], 'label' => 'papers to mark', 'tone' => 'warn', 'icon' => 'heroicon-o-inbox-stack', 'url' => MarkingInbox::getUrl()],
                ['key' => 'gap', 'count' => $counts['gap'], 'label' => 'pace gaps flagged', 'tone' => 'warn', 'icon' => 'heroicon-o-flag', 'url' => StudentPlanResource::getUrl()],
                ['key' => 'quiet', 'count' => $counts['quiet'], 'label' => 'quiet all week', 'tone' => 'info', 'icon' => 'heroicon-o-moon', 'url' => StudentLogs::getUrl(['quiet' => 1])],
                ['key' => 'tickets', 'count' => $counts['tickets'], 'label' => 'open help tickets', 'tone' => 'danger', 'icon' => 'heroicon-o-lifebuoy', 'url' => SupportTicketsResource::getUrl()],
            ],
        ];
    }
}

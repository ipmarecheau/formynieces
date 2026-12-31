<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Services\Content\ContentCoverageService;
use BackedEnum;
use Filament\Actions\Action;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use UnitEnum;

class ContentAudit extends Page
{
    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Content;

    protected static ?int $navigationSort = 9;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedClipboardDocumentCheck;

    protected static ?string $navigationLabel = 'Content audit';

    protected static ?string $title = 'Content audit';

    protected string $view = 'filament.pages.content-audit';

    /** @var array<string, mixed> */
    public array $report = [];

    public function mount(ContentCoverageService $coverage): void
    {
        $this->report = $coverage->report();
    }

    protected function getHeaderActions(): array
    {
        return [Action::make('refresh')->label('Refresh audit')->icon(Heroicon::ArrowPath)->action(function (ContentCoverageService $coverage): void {
            $this->report = $coverage->report();
            Notification::make()->title('Audit refreshed')->success()->send();
        })];
    }
}

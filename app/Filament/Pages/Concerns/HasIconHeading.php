<?php

namespace App\Filament\Pages\Concerns;

use Filament\Resources\Pages\ListRecords;
use Filament\Support\Enums\IconSize;
use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Support\HtmlString;

use function Filament\Support\generate_icon_html;

/**
 * TD-08 — teaching and list pages share one header: the sidebar icon in a sea tile, the sidebar
 * name as the title (so the menu and the page always agree), and the page's one-line $subheading.
 * TD-14 — list pages drop their redundant breadcrumb.
 */
trait HasIconHeading
{
    public function getTitle(): string|Htmlable
    {
        return method_exists(static::class, 'getResource')
            ? static::getResource()::getNavigationLabel()
            : parent::getTitle();
    }

    /**
     * TD-14 — a list page's breadcrumb ("Users > List") only repeats its heading, so it is dropped.
     *
     * @return array<string, string>
     */
    public function getBreadcrumbs(): array
    {
        return $this instanceof ListRecords ? [] : parent::getBreadcrumbs();
    }

    public function getHeading(): string|Htmlable
    {
        $icon = method_exists(static::class, 'getResource')
            ? static::getResource()::getNavigationIcon()
            : static::getNavigationIcon();
        $iconHtml = generate_icon_html($icon, size: IconSize::Large)?->toHtml() ?? '';

        return new HtmlString(
            '<span class="ss-page-heading"><span class="ss-page-heading-icon" aria-hidden="true">'.$iconHtml.'</span>'
            .'<span>'.e($this->getTitle()).'</span></span>'
        );
    }
}

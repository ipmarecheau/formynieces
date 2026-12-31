<?php

namespace App\Filament;

use BackedEnum;
use Filament\Support\Contracts\HasIcon;
use Filament\Support\Contracts\HasLabel;
use Filament\Support\Icons\Heroicon;
use Illuminate\Contracts\Support\Htmlable;

/**
 * TD-02 — the admin sidebar, grouped by job. The case order is the sidebar order: what the
 * teacher needs today first, settings last.
 */
enum NavigationGroup implements HasIcon, HasLabel
{
    case Teaching;

    case Students;

    case Families;

    case Content;

    case System;

    public function getLabel(): string
    {
        return match ($this) {
            self::Teaching => 'Today & teaching',
            self::Students => 'Students',
            self::Content => 'Content',
            self::Families => 'Families & support',
            self::System => 'Settings & system',
        };
    }

    public function getIcon(): string|BackedEnum|Htmlable|null
    {
        return match ($this) {
            self::Teaching => Heroicon::OutlinedSun,
            self::Students => Heroicon::OutlinedUserGroup,
            self::Content => Heroicon::OutlinedBookOpen,
            self::Families => Heroicon::OutlinedChatBubbleLeftRight,
            self::System => Heroicon::OutlinedCog6Tooth,
        };
    }
}

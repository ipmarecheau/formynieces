<?php

namespace App\Filament\Support;

use Filament\Tables\Columns\TextColumn;
use Illuminate\Support\HtmlString;

/**
 * TD-09 — a person's name in a table with her initial in a sea circle, so a list of people reads
 * as people at a glance (on a phone too).
 */
class PersonColumn
{
    public static function make(string $name): TextColumn
    {
        return TextColumn::make($name)
            ->html()
            ->formatStateUsing(fn (?string $state): HtmlString => self::render($state));
    }

    public static function render(?string $name): HtmlString
    {
        $name = trim((string) $name);
        $initial = $name === '' ? '?' : mb_strtoupper(mb_substr($name, 0, 1));

        return new HtmlString(
            '<span class="ss-person-cell"><span class="ss-avatar ss-avatar--sm" aria-hidden="true">'.e($initial).'</span>'
            .'<span class="ss-person-name">'.e($name).'</span></span>'
        );
    }
}

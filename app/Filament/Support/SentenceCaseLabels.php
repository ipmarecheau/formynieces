<?php

namespace App\Filament\Support;

use Illuminate\Support\Str;

/**
 * TD-14 — a resource speaks in sentence case: its breadcrumb is its sidebar name ("Cap review",
 * not "Cap Reviews"), and page titles built from its model label read "Edit user", not "Edit User".
 */
trait SentenceCaseLabels
{
    public static function getBreadcrumb(): string
    {
        return static::getNavigationLabel();
    }

    public static function getTitleCaseModelLabel(): string
    {
        return Str::ucfirst(static::getModelLabel());
    }

    public static function getTitleCasePluralModelLabel(): string
    {
        return Str::ucfirst(static::getPluralModelLabel());
    }
}

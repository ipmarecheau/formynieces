<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Pages\Concerns\HasIconHeading;
use BackedEnum;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use UnitEnum;

/**
 * A workflow guide for admins: how to generate coherent lessons + practice banks with Claude Code from
 * their own source material (textbook chapters, past papers), then import them. Pairs the `lesson-authoring`
 * skill (the rules) with the practical upload-and-generate steps and the per-level question minimum.
 */
class LessonCreationGuide extends Page
{
    use HasIconHeading;

    protected ?string $subheading = 'How to make lessons and question banks with Claude.';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::System;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedSparkles;

    protected static ?string $navigationLabel = 'Guides';

    /** TD-02: "Guides" stays lit on the lesson import guide too. */
    public static function getNavigationItemActiveRoutePattern(): string|array
    {
        return [static::getRouteName(), LessonImportGuide::getRouteName()];
    }

    protected static ?string $title = 'Creating lessons with Claude Code';

    protected static ?int $navigationSort = 5;

    protected string $view = 'filament.pages.lesson-creation-guide';

    /** The per-level practice-question minimum, surfaced in the guide (kept in one place). */
    public int $minQuestionsPerLevel = 15;
}

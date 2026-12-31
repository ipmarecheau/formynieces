<?php

namespace App\Filament\Resources\ContactMessages;

use App\Filament\NavigationGroup;
use App\Filament\Resources\ContactMessages\Pages\ListContactMessages;
use App\Filament\Resources\ContactMessages\Tables\ContactMessagesTable;
use App\Filament\Support\SentenceCaseLabels;
use App\Models\ContactMessage;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

/**
 * CU-03 — the team's inbox for contact-page messages: sender, topic and body at
 * a glance, with a one-click "mark handled".
 */
class ContactMessagesResource extends Resource
{
    use SentenceCaseLabels;

    protected static ?string $model = ContactMessage::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedEnvelope;

    protected static ?string $navigationLabel = 'Contact messages';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Families;

    protected static ?int $navigationSort = 2;

    protected static ?string $modelLabel = 'contact message';

    public static function table(Table $table): Table
    {
        return ContactMessagesTable::configure($table);
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return [
            'index' => ListContactMessages::route('/'),
        ];
    }
}

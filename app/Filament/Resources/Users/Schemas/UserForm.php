<?php

namespace App\Filament\Resources\Users\Schemas;

use App\Services\Classes\ClassTimetable;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class UserForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('email')
                    ->label('Email address')
                    ->email()
                    ->required(),
                DateTimePicker::make('email_verified_at'),
                TextInput::make('password')
                    ->password()
                    ->required(fn (string $operation): bool => $operation === 'create')
                    ->dehydrated(fn ($state): bool => filled($state))
                    ->maxLength(255),
                TextInput::make('role')
                    ->required()
                    ->default('student'),
                Select::make('parent_id')
                    ->relationship('parent', 'name'),
                Select::make('class_group')
                    ->label('Live class')
                    ->options(fn (): array => collect(app(ClassTimetable::class)->groups())->mapWithKeys(fn (string $group): array => [$group => app(ClassTimetable::class)->name($group)])->all())
                    ->placeholder('By SEA year (automatic)')
                    ->helperText('CL-01: leave on automatic to place by SEA year, or move this child to the other class.')
                    ->nullable(),
                TextInput::make('weekly_module_cap_override')
                    ->label('Weekly module cap override')
                    ->helperText('Leave blank to use the global cap. Set a number to override this student\'s weekly module cap.')
                    ->numeric()
                    ->minValue(1)
                    ->maxValue(20)
                    ->nullable(),
            ]);
    }
}

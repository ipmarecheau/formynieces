<?php

namespace App\Filament\Pages\Auth;

use App\Services\UserTesting\ScenarioFixtures;
use Filament\Auth\Pages\Login as BaseLogin;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Component;
use SensitiveParameter;

/**
 * The admin sign-in, which also accepts a test-drive demo username (e.g. PB-01-usr) where demo
 * accounts are switched on — so an admin scenario signs in with the same simple login as the
 * rest of the app. Everywhere else it is Filament's login, unchanged.
 */
class Login extends BaseLogin
{
    protected function getEmailFormComponent(): Component
    {
        $field = TextInput::make('email')
            ->label(__('filament-panels::auth/pages/login.form.email.label'))
            ->required()
            ->autocomplete()
            ->autofocus();

        return config('user_testing.demo_accounts') ? $field : $field->email();
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    protected function getCredentialsFromFormData(#[SensitiveParameter] array $data): array
    {
        $login = trim((string) $data['email']);

        if (config('user_testing.demo_accounts') && ScenarioFixtures::isDemoUsername($login)) {
            $login = ScenarioFixtures::emailFor($login);
        }

        return ['email' => $login, 'password' => $data['password']];
    }
}

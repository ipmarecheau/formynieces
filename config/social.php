<?php

/**
 * Social login provider registry.
 *
 * The onboarding funnel is provider-agnostic: it renders a button for each provider
 * listed here whose credentials are configured in config/services.php. To light up a
 * new provider, add its Socialite driver + a row here, and set its credentials in env.
 * Google ships first; Microsoft, Apple, and Facebook are stubbed for later.
 */
return [

    /*
    |--------------------------------------------------------------------------
    | Providers
    |--------------------------------------------------------------------------
    |
    | Keyed by the Socialite driver name. `label` and `icon` drive the button;
    | `services_key` names the config/services.php entry whose client_id gates
    | whether the provider is enabled (no credentials → the button is hidden).
    |
    */
    'providers' => [
        'google' => [
            'label' => 'Google',
            'icon' => 'google',
            'services_key' => 'google',
        ],
        'facebook' => [
            'label' => 'Facebook',
            'icon' => 'facebook',
            'services_key' => 'facebook',
        ],
        'microsoft' => [
            'label' => 'Microsoft',
            'icon' => 'microsoft',
            'services_key' => 'microsoft',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Coming soon
    |--------------------------------------------------------------------------
    |
    | Providers planned but not yet live. Not shown on the sign-up pages (a dead
    | button is the first thing an iPhone parent would tap); kept as the to-do
    | list. Move a row up into `providers` (and add its driver + creds) to switch it on.
    |
    */
    'coming_soon' => [
        'apple' => [
            'label' => 'Apple',
            'icon' => 'apple',
        ],
    ],

];

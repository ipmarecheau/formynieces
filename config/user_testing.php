<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Auto-login (impersonation) for the guided test-drive
    |--------------------------------------------------------------------------
    |
    | The /user-testing walkthrough embeds the real screens and signs the tester
    | in as a dedicated, seeded test account for each scenario. That auto-login is
    | powerful, so it is HARD-GATED: it only ever logs into accounts flagged
    | is_test, and it is refused entirely in production unless explicitly enabled.
    |
    */

    'impersonation' => (bool) env(
        'USER_TESTING_IMPERSONATION',
        env('APP_ENV') !== 'production',
    ),

    /*
    |--------------------------------------------------------------------------
    | Demo accounts (one small family per scenario, logins like PB-05-usr)
    |--------------------------------------------------------------------------
    |
    | Simple, predictable logins are only acceptable behind these guard rails:
    | off in production unless explicitly enabled, is_test accounts only, a
    | reserved undeliverable domain (RFC 2606 .test), no real personal data,
    | and a purge of unused accounts. When off, the fixtures refuse to build
    | and the short usernames are not recognised at sign-in.
    |
    */

    'demo_accounts' => (bool) env(
        'USER_TESTING_DEMO_ACCOUNTS',
        env('APP_ENV') !== 'production',
    ),

    'email_domain' => 'qa.test',

    // Demo accounts nobody has opened for this many days are deleted by the weekly purge.
    'purge_after_days' => (int) env('USER_TESTING_PURGE_AFTER_DAYS', 30),

    /*
    |--------------------------------------------------------------------------
    | Where the scenarios come from
    |--------------------------------------------------------------------------
    |
    | The test-drive reads every live scenario straight from the specs, and the
    | manual-verification ledger for each one's status. Tests point these at
    | fixtures.
    |
    */

    'features_path' => base_path('formynieces-spec/features'),

    'ledger_path' => base_path('formynieces-spec/verifications.yml'),

    /*
    |--------------------------------------------------------------------------
    | Native dev apps (for device scenarios)
    |--------------------------------------------------------------------------
    |
    | Device features can't be exercised in an embedded web preview, so the
    | walkthrough shows a QR code to sideload the dev APK, then guides the tester
    | through granting permissions and using the app. These are the public dev
    | APK URLs (served un-gated from /apps on the dev host).
    |
    */

    'apps' => [
        'kids' => env('USER_TESTING_APK_KIDS', 'https://dev.smoothseas.org/apps/smoothseas-kids-dev.apk'),
        'parent' => env('USER_TESTING_APK_PARENT', 'https://dev.smoothseas.org/apps/smoothseas-parent-dev.apk'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Web (PWA) fallback entry points
    |--------------------------------------------------------------------------
    |
    | If a tester can't sideload the native app (e.g. an iPhone with no dev
    | account), they can still run the same experience as a Progressive Web App:
    | open this URL in the phone's browser and "Add to Home Screen". These mirror
    | each native app's server.url, so the installed PWA opens to the same place.
    | The only gap is OS-level notifications, which the device scenarios test.
    |
    */

    'app_web' => [
        'kids' => env('USER_TESTING_PWA_KIDS', 'https://smoothseas.org/go'),
        'parent' => env('USER_TESTING_PWA_PARENT', 'https://smoothseas.org/login'),
    ],
];

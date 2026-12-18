<?php

/*
|--------------------------------------------------------------------------
| SmoothSeas native apps — where families get them (LP-15)
|--------------------------------------------------------------------------
|
| The landing page links each store only when its URL is set; a null URL shows
| "Coming soon" instead of a dead link. Android builds are also side-loadable
| as signed APKs while the Google Play listing is pending. Until the App Store
| listing is live, a public TestFlight link (APP_*_TESTFLIGHT_URL) is offered as
| the iPhone beta; with neither set, iPhone families are pointed to the web app.
|
*/

return [

    'parent' => [
        'name' => 'SmoothSeas Parent',
        'app_store' => env('APP_PARENT_APP_STORE_URL'),
        'testflight' => env('APP_PARENT_TESTFLIGHT_URL'),
        'play_store' => env('APP_PARENT_PLAY_STORE_URL'),
        'apk' => env('APP_PARENT_APK_URL', 'https://dev.smoothseas.org/apps/smoothseas-parent.apk'),
    ],

    'kids' => [
        'name' => 'SmoothSeas Kids',
        'app_store' => env('APP_KIDS_APP_STORE_URL'),
        'testflight' => env('APP_KIDS_TESTFLIGHT_URL'),
        'play_store' => env('APP_KIDS_PLAY_STORE_URL'),
        'apk' => env('APP_KIDS_APK_URL', 'https://dev.smoothseas.org/apps/smoothseas-kids.apk'),
    ],

];

<?php

/*
|--------------------------------------------------------------------------
| SmoothSeas native apps — where families get them (LP-15)
|--------------------------------------------------------------------------
|
| The landing page links each store only when its URL is set; a null URL shows
| "Coming soon" instead of a dead link. Android builds are also side-loadable
| as signed APKs while the Google Play listing is pending.
|
*/

return [

    'parent' => [
        'name' => 'SmoothSeas Parent',
        'app_store' => env('APP_PARENT_APP_STORE_URL'),
        'play_store' => env('APP_PARENT_PLAY_STORE_URL'),
        'apk' => env('APP_PARENT_APK_URL', 'https://dev.smoothseas.org/apps/smoothseas-parent.apk'),
    ],

    'kids' => [
        'name' => 'SmoothSeas Kids',
        'app_store' => env('APP_KIDS_APP_STORE_URL'),
        'play_store' => env('APP_KIDS_PLAY_STORE_URL'),
        'apk' => env('APP_KIDS_APK_URL', 'https://dev.smoothseas.org/apps/smoothseas-kids.apk'),
    ],

];

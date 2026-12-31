<?php

/*
|--------------------------------------------------------------------------
| Live class timetable (LP-16)
|--------------------------------------------------------------------------
|
| The two live classes, three evenings a week. The landing page and the FAQ
| render straight from here, so a time or day change is a one-line edit.
| Times are 24-hour, Trinidad & Tobago time. Prices are per child per month
| and are read by the landing page, the FAQ and the SEO description.
|
*/

return [

    'days' => ['Monday', 'Wednesday', 'Friday'],

    'timezone_label' => 'Trinidad & Tobago time',

    /* CL-13: agreed days with no class (holidays). The teacher can also cancel one class in the portal. */
    'days_off' => ['2026-12-25', '2027-01-01', '2027-02-08', '2027-03-26', '2027-03-29'],

    /* The clock the timetable is written in (the app runs on the same clock). */
    'timezone' => 'America/Port_of_Spain',

    /* CL-02/03/04: the Join button opens this early; the reminder and the "hasn't joined" alert fire at these offsets. */
    'join_opens_minutes_before' => 15,
    'reminder_minutes_before' => 15,
    'absent_after_minutes' => 10,

    /* CL-05: a child is "stuck" after this many misses in a row, or this long idle during class. */
    'stuck_misses_in_a_row' => 3,
    'stuck_idle_minutes' => 3,

    /* Monthly price per child, all three subjects (Math, ELA, Writing). Effective 2026-12-08. */
    'currency' => 'TTD',

    'groups' => [

        'foundation' => [
            'name' => 'Standards 3 & 4',
            'for' => 'Sitting SEA in 2028 or later',
            'start' => '17:15',
            'end' => '18:15',
            'accelerated' => false,
            'price' => 600,
            /* WT-06: the 12-month plan — about 2 new topics a week, at most 3 set in one week. */
            'required_pace' => 2,
            'weekly_cap' => 3,
            /* Pacing audit: however close the exam, a child in this class is never set more than this many levels a week. */
            'weekly_max' => 4,
            /* CP-01: new topics the class plan pins to each week. */
            'topics_per_week' => 2,
        ],

        'accelerated' => [
            'name' => 'Standard 5 — Accelerated',
            'for' => 'Sitting SEA in 2027',
            'start' => '18:30',
            'end' => '20:00',
            'accelerated' => true,
            'price' => 800,
            /* CP-01: new topics the class plan pins to each week (3 class days, one each). */
            'topics_per_week' => 3,
            /* Pacing audit: the weekly pace rises as the exam nears, but never past this many levels a week. */
            'weekly_max' => 8,
            /* PC: with the pace-tailored cap on, this class is never set fewer than this many levels a week. */
            'tailored_floor' => 4,
            /* CL-01: children sitting SEA in this year or earlier are placed here; later years go to foundation. */
            'sea_year' => 2027,
        ],

    ],

];

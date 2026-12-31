<?php

use App\Services\Diagnostic\MasteryInference;

/*
|--------------------------------------------------------------------------
| Pace-tailored plan (PC) and SEA Sprint (SS)
|--------------------------------------------------------------------------
|
| The defaults for every number the pace calculator and the sprint planner
| use. Admins can override the runtime ones from Pacing Settings (stored as
| Setting rows "pacing.<key>" and read through App\Support\PacingConfig);
| this file stays the fallback. Guardian/admin layer only: none of these ever
| reach the child as a number.
|
*/

return [

    /* PC-04: the kill switch for the pace-tailored cap on the full-syllabus plan. OFF by default —
       run `php artisan pacing:cap-report` on prod first. A child on a sprint always gets the
       sprint-sized cap (her grown-up chose it). */
    'tailored_cap' => (bool) env('PACE_TAILORED_CAP', false),

    /* SS-01 / M-3: whether grown-ups (and admins/teachers) may put a child on a sprint. OFF until
       Isaac turns it on (Pacing Settings → SEA Sprint, or PACE_SPRINTS_ENABLED). */
    'sprints_enabled' => (bool) env('PACE_SPRINTS_ENABLED', false),

    /* PC-01: the final weeks before the exam kept for review and mock papers, per plan mode. */
    'buffer_weeks' => [
        'standard' => 2,
        'sprint_3m' => 3,
        'sprint_1m' => 1,
    ],

    /* PC-02: actual pace = levels mastered per active (unpaused) week over this many recent weeks. */
    'velocity_weeks' => 3,

    /* PC-06: the grown-up is told when the needed pace is more than this × her actual pace. */
    'gap_ratio' => 1.3,

    /* PC-08: any answer to the pace note puts it away for this many weeks. */
    'gap_snooze_weeks' => 4,

    /* PC-03: the tailored weekly cap is never below this many new levels a week (a class standard's
       classes.groups.*.tailored_floor wins) — unless her study time fits fewer, which always wins. */
    'min_weekly' => 2,

    /* PC-03: the study-time ceiling. A new level takes about this many minutes (lesson, worked
       examples, the climb), across this many study days a week, at the planned daily minutes
       (default_daily_minutes until a grown-up changes it; never past the 2-hour guided-time cap). */
    'minutes_per_level' => 60,
    'study_days_per_week' => 6,
    'default_daily_minutes' => 60,

    /* PC-08: "more study time" adds this many minutes a day (up to the guided-time cap). */
    'more_time_step_minutes' => 15,

    /* SS-07: in a sprint's final review weeks new levels drop to this many a week and her day's
       mission carries this many exam-style questions (every other child keeps 2). */
    'exam_window_weekly' => 1,
    'exam_window_mix_size' => 5,

    /* SS-02/SS-09: sprint sizes, lengths, when each may be chosen (weeks before the exam) and the
       most new levels a week. */
    'sprints' => [
        'sprint_3m' => ['label' => '3-month sprint', 'topics' => 60, 'weeks' => 13, 'eligible_weeks' => 16, 'max_weekly' => null],
        'sprint_1m' => ['label' => '1-month sprint', 'topics' => 25, 'weeks' => 4, 'eligible_weeks' => 6, 'max_weekly' => 8],
    ],

    /* SS-02/SS-03: share of a typical SEA paper's marks by subject (GuardianDashboard::PAPER_WEIGHTS).
       Sprints fill per-subject quotas by these weights. Writing is the writing modules below. */
    'paper_weights' => [
        'Math' => 50,
        'ELA' => 30,
        'Writing' => 20,
    ],
    'writing_module_ids' => MasteryInference::WRITING_NODES,

    /* SS-03: past-paper marks mapped to modules are used for exam yield once a subject has at least
       this many mapped marks; below it, configured per-module weights, else an even split.
       TODO(Isaac): map past_paper_questions.syllabus_module_id across the real papers (or set
       per-module weights under 'module_yield' => [module_id => weight]). */
    'min_mapped_marks' => 40,
    'module_yield' => [],

    /* SS-06: the forecast shows "about N% of a typical paper's weight" only once this many approved
       past-paper marks are mapped to modules in total. Below it the share is hidden. */
    'share_display_min_marks' => 150,

    /* SS-02: how weak a topic is, by her progress status (higher = more to gain). Mastered topics are
       never picked. */
    'weakness' => [
        'needs_work' => 1.0,
        'not_started' => 0.8,
        'inferred_mastered' => 0.4,
    ],

];

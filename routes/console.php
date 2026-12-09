<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// FR-01: staging runs the production image (and so the scheduler) on a copy of production
// data, device tokens included — it must never send real pushes or emails, so it schedules nothing.
if (app()->environment('staging')) {
    return;
}

// RR-10: sweep for guardian reconciliations left unanswered for three days and
// auto-proceed them so a student's progress is never halted by an absent guardian.
Schedule::command('reconciliation:auto-proceed')->daily();

// QB-12/13: daily snapshot of the practice question bank, pruning backups older
// than 30 days so the last month is always restorable.
Schedule::command('questions:backup')->dailyAt('02:00');

// LG-10: the weekly "SEA Question of the Week" nurture email to opted-in leads.
Schedule::command('funnel:weekly-question')->weeklyOn(1, '08:00');

// LL-17: the weekly review that slips a mastered level to "mastered_review" when
// its maintenance window + grace passed without a re-mastery, making it eligible
// for a future weekly target again.
Schedule::command('practice:decay-maintenance')->weekly();

// WT-03: the once-a-week recalculation of every active student's pace and
// progress. Runs Sunday at 01:00 — the start of the pacing week — so the
// guardian dashboard opens Monday on a freshly recalculated, stably-dated report.
Schedule::command('pace:weekly-recalculation')->weeklyOn(0, '01:00');

// PN-06: nightly check that pushes the guardian of any child who has drifted away
// (no practice for 3+ days), once, subject to the notifier's cooldown and quiet hours.
Schedule::command('push:re-engage')->dailyAt('14:30');

// PA-01..03: nightly persona simulations (anxious parent + child's full day) within the
// monthly budget, recording findings for the team to review in the admin panel.
Schedule::command('personas:run')->dailyAt('02:30');

// /user-testing: send the before/after reminder emails for deferred (waiting) checks on
// delayed-feedback scenarios, so testers are nudged around the expected notification time.
Schedule::command('verification:send-reminders')->everyFiveMinutes();

// /user-testing: once a day, email testers to re-test any scenario whose BDD definition or
// implementation changed since their verdict. Daily, so a busy day of commits never floods them.
Schedule::command('verification:flag-changes')->dailyAt('09:00');

// CL-03/04/11: live classes — reminder 15 min before, "hasn't joined" 10 min in, summary after.
Schedule::command('classes:tick')->everyMinute()->withoutOverlapping();

// HW-07: 6 pm the evening before homework is due (the app runs on Trinidad & Tobago time).
Schedule::command('homework:remind')->dailyAt('18:00');

// PN-01/02, FR-10: tell each guardian how today went — once the plan is done, or once the child
// has gone quiet with work left. At most once a day per child; email plus a Parent app push.
Schedule::command('students:daily-summary')->everyTenMinutes()->between('15:00', '21:00')->environments(['production']);

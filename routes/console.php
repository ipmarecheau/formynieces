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

// #21: one reminder to the grown-up the day before a self-signed-up child's grace period ends.
// Daily at a fixed time so each pending child lands in the 24-hour window exactly once.
Schedule::command('children:remind-unconfirmed')->dailyAt('16:00');

// CS-09: delete child accounts a grown-up never confirmed, a year on.
Schedule::command('children:prune-unconfirmed')->dailyAt('03:30');

// QB-12/13: daily snapshot of the practice question bank, pruning backups older
// than 30 days so the last month is always restorable.
Schedule::command('questions:backup')->dailyAt('02:00');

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

// /user-testing: send the before/after reminder emails for deferred (waiting) checks on
// delayed-feedback scenarios, so testers are nudged around the expected notification time.
Schedule::command('verification:send-reminders')->everyFiveMinutes();

// /user-testing: once a day, record spec drift (new / changed / removed scenarios) and email
// testers to re-test anything whose spec or implementation changed since their verdict.
Schedule::command('user-testing:drift --record')->dailyAt('08:55');
Schedule::command('verification:flag-changes')->dailyAt('09:00');

// /user-testing: delete demo families nobody has opened for a month.
Schedule::command('user-testing:demo-accounts --purge')->weeklyOn(0, '03:30');

// CL-03/04/11: live classes — reminder 15 min before, "hasn't joined" 10 min in, summary after.
Schedule::command('classes:tick')->everyMinute()->withoutOverlapping();

// HW-07: 6 pm the evening before homework is due (the app runs on Trinidad & Tobago time).
Schedule::command('homework:remind')->dailyAt('18:00');

// PN-01/02, FR-10: tell each guardian how today went — once the plan is done, or once the child
// has gone quiet with work left. At most once a day per child; email plus a Parent app push.
Schedule::command('students:daily-summary')->everyTenMinutes()->between('15:00', '21:00')->environments(['production']);

// The weekly parent digest: Sunday evening, one email per guardian, a section per child.
Schedule::command('guardians:weekly-digest')->weeklyOn(0, '18:00')->environments(['production']);

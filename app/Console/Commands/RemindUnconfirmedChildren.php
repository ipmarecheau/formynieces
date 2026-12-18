<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Console\Command;

/**
 * CS-16 — the grown-up of a self-signed-up child is reminded on days 1, 3, 7 and 9 of the child's
 * free days (CS-08 holds the child after PENDING_GRACE_DAYS). Run once a day: on each run a pending
 * child falls in at most one [day, day + 1) window, so no "already reminded" flag is needed.
 */
class RemindUnconfirmedChildren extends Command
{
    /** The days after sign-up on which the grown-up is reminded. */
    public const REMINDER_DAYS = [1, 3, 7, 9];

    protected $signature = 'children:remind-unconfirmed';

    protected $description = 'Remind grown-ups to confirm a self-signed-up child through the free days';

    public function handle(ChildSignup $signup): int
    {
        $reminded = 0;

        foreach (self::REMINDER_DAYS as $day) {
            User::where('role', 'student')
                ->whereNotNull('pending_since')
                ->whereNotNull('guardian_email')
                ->where('pending_since', '<=', now()->subDays($day))
                ->where('pending_since', '>', now()->subDays($day + 1))
                ->each(function (User $child) use ($signup, $day, &$reminded): void {
                    $signup->sendConfirmation($child, isReminder: true, daysLeft: User::PENDING_GRACE_DAYS - $day);
                    $reminded++;
                });
        }

        $this->info("Reminded {$reminded} grown-up(s).");

        return self::SUCCESS;
    }
}

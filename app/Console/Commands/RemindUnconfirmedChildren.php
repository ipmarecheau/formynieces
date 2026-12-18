<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Services\Onboarding\ChildSignup;
use Illuminate\Console\Command;

/**
 * #21 — the grown-up of a self-signed-up child gets one reminder the day before the grace period
 * ends (CS-08 holds the child after PENDING_GRACE_DAYS). Run once a day: each pending child falls
 * in the [grace - 1, grace) day window on exactly one run, so no "already reminded" flag is needed.
 */
class RemindUnconfirmedChildren extends Command
{
    protected $signature = 'children:remind-unconfirmed';

    protected $description = 'Remind grown-ups to confirm a self-signed-up child the day before the grace period ends';

    public function handle(ChildSignup $signup): int
    {
        $reminded = 0;

        User::where('role', 'student')
            ->whereNotNull('pending_since')
            ->whereNotNull('guardian_email')
            ->where('pending_since', '<=', now()->subDays(User::PENDING_GRACE_DAYS - 1))
            ->where('pending_since', '>', now()->subDays(User::PENDING_GRACE_DAYS))
            ->each(function (User $child) use ($signup, &$reminded): void {
                $signup->sendConfirmation($child, isReminder: true);
                $reminded++;
            });

        $this->info("Reminded {$reminded} grown-up(s).");

        return self::SUCCESS;
    }
}

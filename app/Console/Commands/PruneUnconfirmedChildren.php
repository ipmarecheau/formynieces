<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

/**
 * CS-09 — delete self-signed-up child accounts whose grown-up never confirmed within a year.
 */
class PruneUnconfirmedChildren extends Command
{
    protected $signature = 'children:prune-unconfirmed';

    protected $description = 'Delete child accounts left unconfirmed by a grown-up for a year (CS-09)';

    public function handle(): int
    {
        $deleted = 0;

        User::where('role', 'student')
            ->whereNotNull('pending_since')
            ->where('pending_since', '<=', now()->subDays(User::PENDING_DELETE_DAYS))
            ->each(function (User $child) use (&$deleted): void {
                $child->delete();
                $deleted++;
            });

        $this->info("Deleted {$deleted} unconfirmed child account(s).");

        return self::SUCCESS;
    }
}

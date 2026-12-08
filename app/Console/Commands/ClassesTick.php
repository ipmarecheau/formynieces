<?php

namespace App\Console\Commands;

use App\Services\Classes\ClassScheduler;
use Illuminate\Console\Command;

/** CL-03/04/11: class reminders, "hasn't joined" alerts and after-class summaries. Runs every minute. */
class ClassesTick extends Command
{
    protected $signature = 'classes:tick';

    protected $description = 'Send live-class reminders, absence alerts and after-class summaries when due';

    public function handle(ClassScheduler $scheduler): int
    {
        $sent = $scheduler->tick();

        if (array_sum($sent) > 0) {
            $this->info("Class pushes: {$sent['reminders']} reminders, {$sent['absences']} absence alerts, {$sent['summaries']} summaries.");
        }

        return self::SUCCESS;
    }
}

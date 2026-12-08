<?php

namespace App\Console\Commands;

use App\Services\Homework\HomeworkService;
use Illuminate\Console\Command;

/** HW-07: the evening-before reminder for homework not yet handed in. */
class HomeworkRemind extends Command
{
    protected $signature = 'homework:remind';

    protected $description = 'Remind children and guardians about homework due tomorrow that has not been handed in';

    public function handle(HomeworkService $homework): int
    {
        $this->info("Homework reminders sent for {$homework->sendReminders()} children.");

        return self::SUCCESS;
    }
}

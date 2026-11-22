<?php

namespace App\Console\Commands;

use App\Mail\DeferredCheckReminder;
use App\Models\VerificationRun;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;

/**
 * Sweeps deferred test-drive checks and sends their two reminder emails: the "watch your
 * device" nudge just before the expected notification, and the "did it arrive?" follow-up
 * after. Each email is stamped so it goes out exactly once, so the sweep is safe to run on a
 * schedule (every few minutes) and idempotent across overlapping runs.
 */
class SendVerificationReminders extends Command
{
    protected $signature = 'verification:send-reminders';

    protected $description = 'Email testers the before/after reminders for deferred (waiting) test-drive checks';

    public function handle(): int
    {
        $now = now();
        $sent = 0;
        $failed = 0;

        $waiting = VerificationRun::where('result', VerificationRun::RESULT_WAITING)
            ->whereNotNull('expected_at')
            ->get();

        foreach ($waiting as $run) {
            // "Watch for it" — once the lead window before the event has opened.
            if ($run->first_reminder_sent_at === null && $run->firstReminderAt()?->lte($now)) {
                $this->deliver($run, DeferredCheckReminder::PHASE_BEFORE, 'first_reminder_sent_at', $now, $sent, $failed);
            }

            // "Did it arrive?" — once the event plus its grace period has passed.
            if ($run->second_reminder_sent_at === null && $run->secondReminderAt()?->lte($now)) {
                $this->deliver($run, DeferredCheckReminder::PHASE_AFTER, 'second_reminder_sent_at', $now, $sent, $failed);
            }
        }

        $this->info("Sent {$sent} deferred-check reminder(s).".($failed > 0 ? " Skipped {$failed} that failed to send." : ''));

        return self::SUCCESS;
    }

    /**
     * Send one reminder and stamp it, isolating failures so a single bad recipient
     * (e.g. a transport-rejected address) cannot abort the whole sweep.
     */
    private function deliver(VerificationRun $run, string $phase, string $stampColumn, Carbon $now, int &$sent, int &$failed): void
    {
        try {
            Mail::to($run->tester_email)->send(new DeferredCheckReminder($run, $phase));
            $run->forceFill([$stampColumn => $now])->save();
            $sent++;
        } catch (\Throwable $e) {
            $failed++;
            report($e);
            $this->warn("Reminder to {$run->tester_email} (run {$run->id}) failed: {$e->getMessage()}");
        }
    }
}

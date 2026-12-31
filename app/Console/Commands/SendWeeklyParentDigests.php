<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Notifications\WeeklyParentDigestNotification;
use App\Services\Guardian\ChildProgressReport;
use App\Services\Guardian\NotificationRouting;
use App\Services\Push\PushMessage;
use App\Services\Push\PushSender;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;

/**
 * The weekly parent digest (Isaac, 2026-12-17): every guardian with a child gets one email a week,
 * a section per child built from that child's own progress report. Runs Sunday evening, so the
 * week (Monday–Sunday) is complete. At most one per guardian per week, even if run twice.
 */
class SendWeeklyParentDigests extends Command
{
    protected $signature = 'guardians:weekly-digest';

    protected $description = "Email each guardian a weekly digest of their children's progress";

    public function handle(ChildProgressReport $reports): int
    {
        $weekStart = Carbon::today()->startOfWeek()->toDateString();
        $sent = 0;

        User::query()
            ->where('role', 'guardian')
            ->where('is_test', false)
            ->whereHas('students')
            ->with('students')
            ->each(function (User $guardian) use ($reports, $weekStart, &$sent): void {
                if (! Cache::add("weekly-digest:{$guardian->id}:{$weekStart}", true, now()->addDays(8))) {
                    return; // already sent this week
                }

                $guardian->notify(new WeeklyParentDigestNotification(
                    $guardian->students->map(fn (User $child): array => $reports->for($child))->values()->all(),
                ));
                $sent++;

                // PU-10: the digest also as an app push for a parent who chose it.
                if (NotificationRouting::chose($guardian, NotificationRouting::WEEKLY_DIGEST, 'push')) {
                    app(PushSender::class)->send(PushMessage::standard(
                        userId: $guardian->id,
                        type: 'weekly.digest',
                        title: 'Your week on SmoothSeas',
                        body: 'Tap to see how the week went.',
                        data: ['deep_link' => '/guardian/dashboard'],
                    ));
                }
            });

        $this->info("Sent {$sent} weekly digest(s).");

        return self::SUCCESS;
    }
}

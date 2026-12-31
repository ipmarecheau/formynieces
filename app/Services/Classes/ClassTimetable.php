<?php

namespace App\Services\Classes;

use App\Models\ClassSession;
use App\Models\Setting;
use App\Models\User;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;

/**
 * The live class timetable as the app understands it (CL-01..04): which class a child is
 * in, when that class next runs (the timetable is written in Trinidad & Tobago time, the
 * app runs on UTC), whether the Join button is open, and each evening's session row.
 * Everything reads config/classes.php, so the public timetable and the app never disagree.
 */
class ClassTimetable
{
    /** @return array<int, string> the class keys, e.g. ['foundation', 'accelerated'] */
    public function groups(): array
    {
        return array_keys((array) config('classes.groups', []));
    }

    public function exists(?string $group): bool
    {
        return $group !== null && in_array($group, $this->groups(), true);
    }

    /** @return array<string, mixed> */
    public function group(string $group): array
    {
        return (array) config("classes.groups.{$group}", []);
    }

    public function name(string $group): string
    {
        return (string) ($this->group($group)['name'] ?? $group);
    }

    /**
     * CL-01: the teacher's placement wins; otherwise a child sitting SEA in the accelerated
     * year (or earlier) is in the accelerated class and everyone later is in foundation.
     */
    public function groupFor(User $student): ?string
    {
        if ($this->exists($student->class_group)) {
            return $student->class_group;
        }

        if ($student->target_sea_year === null) {
            return null;
        }

        return (int) $student->target_sea_year <= $this->acceleratedSeaYear() ? 'accelerated' : 'foundation';
    }

    /** Every student in a class, applying the same placement rule as groupFor(). */
    public function studentsIn(string $group): Builder
    {
        $acceleratedYear = $this->acceleratedSeaYear();

        return User::query()
            ->where('role', 'student')
            ->where(function (Builder $query) use ($group, $acceleratedYear): void {
                $query->where('class_group', $group)
                    ->orWhere(function (Builder $unplaced) use ($group, $acceleratedYear): void {
                        $unplaced->where(fn (Builder $q) => $q->whereNull('class_group')->orWhereNotIn('class_group', $this->groups()))
                            ->whereNotNull('target_sea_year')
                            ->where('target_sea_year', $group === 'accelerated' ? '<=' : '>', $acceleratedYear);
                    });
            });
    }

    /**
     * TD-12 — the children the teacher actually teaches in a class: the placement rule above,
     * minus QA accounts, paused children and self sign-ups still awaiting their grown-up.
     */
    public function activeStudentsIn(string $group): Builder
    {
        return $this->studentsIn($group)->inClass();
    }

    /** @return array<int, string> e.g. ['Monday', 'Wednesday', 'Friday'] */
    public function days(): array
    {
        return (array) config('classes.days', []);
    }

    /**
     * The class that is running now, or the next one to start (UTC instants).
     *
     * @return array{starts_at: CarbonImmutable, ends_at: CarbonImmutable}
     */
    public function nextOccurrence(string $group, ?CarbonInterface $now = null): array
    {
        $now = CarbonImmutable::instance($now ?? now());
        $localDay = $now->setTimezone($this->timezone())->startOfDay();

        for ($offset = 0; $offset <= 42; $offset++) {
            $occurrence = $this->occurrenceOn($group, $localDay->addDays($offset));

            if ($occurrence !== null && $now->lessThan($occurrence['ends_at'])) {
                return $occurrence;
            }
        }

        throw new \RuntimeException("Class {$group} has no days in config/classes.php.");
    }

    /**
     * The class on a given local date, if that date is a class day.
     *
     * @return array{starts_at: CarbonImmutable, ends_at: CarbonImmutable}|null
     */
    public function occurrenceOn(string $group, CarbonInterface $localDate): ?array
    {
        $localDate = CarbonImmutable::instance($localDate)->setTimezone($this->timezone())->startOfDay();

        if (! in_array($localDate->englishDayOfWeek, $this->days(), true) || $this->isDayOff($group, $localDate)) {
            return null;
        }

        $config = $this->group($group);
        [$startHour, $startMinute] = array_map('intval', explode(':', (string) $config['start']));
        [$endHour, $endMinute] = array_map('intval', explode(':', (string) $config['end']));

        return [
            'starts_at' => $localDate->setTime($startHour, $startMinute)->setTimezone(config('app.timezone')),
            'ends_at' => $localDate->setTime($endHour, $endMinute)->setTimezone(config('app.timezone')),
        ];
    }

    /**
     * CL-13: no class on an agreed day off (config/classes.php days_off) or on a date the
     * teacher cancelled for this class.
     */
    public function isDayOff(string $group, CarbonInterface $localDate): bool
    {
        $date = CarbonImmutable::instance($localDate)->setTimezone($this->timezone())->toDateString();

        if (in_array($date, (array) config('classes.days_off', []), true)) {
            return true;
        }

        return ClassSession::query()
            ->where('class_group', $group)
            ->whereDate('class_date', $date)
            ->whereNotNull('cancelled_at')
            ->exists();
    }

    /**
     * CL-13: the teacher cancels one class. Families are told, and no reminder, absence
     * alert or summary is sent for it.
     */
    public function cancel(string $group, CarbonInterface $localDate, ?string $reason = null): ClassSession
    {
        $date = CarbonImmutable::instance($localDate)->setTimezone($this->timezone())->startOfDay();
        $config = $this->group($group);
        [$startHour, $startMinute] = array_map('intval', explode(':', (string) $config['start']));
        [$endHour, $endMinute] = array_map('intval', explode(':', (string) $config['end']));

        $session = ClassSession::firstOrCreate(
            ['class_group' => $group, 'class_date' => $date->toDateString()],
            [
                'starts_at' => $date->setTime($startHour, $startMinute)->setTimezone(config('app.timezone')),
                'ends_at' => $date->setTime($endHour, $endMinute)->setTimezone(config('app.timezone')),
            ],
        );

        $session->update(['cancelled_at' => now(), 'cancel_reason' => $reason]);

        return $session;
    }

    /** CL-02: how many minutes before the start the Join button turns live. */
    public function joinOpensMinutesBefore(): int
    {
        return (int) config('classes.join_opens_minutes_before', 15);
    }

    /** CL-02: the Join button is open from a few minutes before the start until the end. */
    public function isJoinable(string $group, ?CarbonInterface $now = null): bool
    {
        $now = CarbonImmutable::instance($now ?? now());
        $next = $this->nextOccurrence($group, $now);

        return $now->greaterThanOrEqualTo($next['starts_at']->subMinutes($this->joinOpensMinutesBefore()));
    }

    /** The session row for this group's class on the local day of $now (created on demand), or null on a non-class day. */
    public function sessionOn(string $group, ?CarbonInterface $now = null): ?ClassSession
    {
        $now = CarbonImmutable::instance($now ?? now());
        $occurrence = $this->occurrenceOn($group, $now->setTimezone($this->timezone()));

        if ($occurrence === null) {
            return null;
        }

        return ClassSession::firstOrCreate(
            ['class_group' => $group, 'class_date' => $occurrence['starts_at']->setTimezone($this->timezone())->toDateString()],
            ['starts_at' => $occurrence['starts_at'], 'ends_at' => $occurrence['ends_at']],
        );
    }

    /** The session a child can be in right now (join window open), or null. */
    public function joinableSession(string $group, ?CarbonInterface $now = null): ?ClassSession
    {
        return $this->isJoinable($group, $now) ? $this->sessionOn($group, $now) : null;
    }

    /**
     * Orders re-audit 2: a Join button is only offered when tapping it really opens the class —
     * the join window is open AND a meeting link is set. A late teacher (no link yet) never
     * leaves a button that bounces her home.
     */
    public function canJoinNow(string $group, ?CarbonInterface $now = null): bool
    {
        return $this->joinableSession($group, $now) !== null && $this->meetingUrl($group) !== null;
    }

    /** CL-02: the meeting link the teacher set in the portal, falling back to config. */
    public function meetingUrl(string $group): ?string
    {
        $url = Setting::get("class_meeting_url_{$group}") ?: ($this->group($group)['meeting_url'] ?? null);

        return $url !== null && $url !== '' ? (string) $url : null;
    }

    public function setMeetingUrl(string $group, ?string $url): void
    {
        Setting::put("class_meeting_url_{$group}", (string) $url);
    }

    /** ZM-07: the Zoom meeting number read from the class's meeting link, or null if it has none. */
    public function meetingNumber(string $group): ?string
    {
        return ZoomMeetingSdk::meetingNumberFrom($this->meetingUrl($group));
    }

    /**
     * ZM-07: the plain meeting passcode the teacher typed beside the link. The pwd= in a Zoom
     * invite link is encrypted, and the web SDK cannot join with it.
     */
    public function meetingPasscode(string $group): ?string
    {
        $passcode = Setting::get("class_meeting_passcode_{$group}");

        return $passcode !== null && $passcode !== '' ? (string) $passcode : null;
    }

    public function setMeetingPasscode(string $group, ?string $passcode): void
    {
        Setting::put("class_meeting_passcode_{$group}", (string) $passcode);
    }

    /** "5:15 pm" in the timetable's own clock. */
    public function localTime(CarbonInterface $instant): string
    {
        return CarbonImmutable::instance($instant)->setTimezone($this->timezone())->format('g:i a');
    }

    /** "Monday 5:15 pm" / "Today 5:15 pm" in the timetable's own clock. */
    public function localDayAndTime(CarbonInterface $instant, ?CarbonInterface $now = null): string
    {
        $local = CarbonImmutable::instance($instant)->setTimezone($this->timezone());
        $today = CarbonImmutable::instance($now ?? now())->setTimezone($this->timezone())->toDateString();

        return ($local->toDateString() === $today ? 'Today' : $local->englishDayOfWeek).' '.$local->format('g:i a');
    }

    public function timezone(): string
    {
        return (string) config('classes.timezone', 'America/Port_of_Spain');
    }

    private function acceleratedSeaYear(): int
    {
        return (int) config('classes.groups.accelerated.sea_year', 2027);
    }
}

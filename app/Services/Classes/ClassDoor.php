<?php

namespace App\Services\Classes;

use App\Models\ClassSession;
use App\Models\User;

/**
 * CL-02/04/17 + ZM-04 — the one check every way into class goes through (Join class, the
 * in-app class page, Open in Zoom): a child of this class, not paused, inside the join
 * window, with a meeting set. Anyone else is turned away with the same message Join class
 * has always given, so the meeting details never reach them.
 */
class ClassDoor
{
    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly ZoomMeetingSdk $sdk,
    ) {}

    /**
     * @return array{group: ?string, session: ?ClassSession, refusal: ?string}
     */
    public function open(User $student): array
    {
        $group = $this->timetable->groupFor($student);

        // CL-17: a paused family's child cannot open the class meeting.
        if ($student->isPaused()) {
            return $this->refuse($group, 'Your account is paused — your parent can resume it any time.');
        }

        if ($group === null) {
            return $this->refuse(null, 'You are not in a live class yet — your parent can ask us to add you.');
        }

        $session = $this->timetable->joinableSession($group);

        if ($session === null) {
            $next = $this->timetable->localDayAndTime($this->timetable->nextOccurrence($group)['starts_at']);

            return $this->refuse($group, "Your next class is {$next}.");
        }

        if ($this->timetable->meetingUrl($group) === null) {
            return $this->refuse($group, 'Your teacher is opening the class — try again in a minute.');
        }

        return ['group' => $group, 'session' => $session, 'refusal' => null];
    }

    /** ZM-01/05: the class can run inside the app — SDK keys on this server, a meeting number and its passcode. */
    public function inAppReady(string $group): bool
    {
        return $this->sdk->isConfigured()
            && $this->timetable->meetingNumber($group) !== null
            && $this->timetable->meetingPasscode($group) !== null;
    }

    /** @return array{group: ?string, session: null, refusal: string} */
    private function refuse(?string $group, string $message): array
    {
        return ['group' => $group, 'session' => null, 'refusal' => $message];
    }
}

<?php

namespace App\Services\Crews;

use App\Models\Crew;
use App\Models\CrewMessage;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Safety\ChildSafetyModerator;
use DomainException;

/**
 * CW-02..05 — a crew's chatroom. Every message is screened by the child-safety moderator, which
 * fails closed and raises a flag for a trusted adult when a message is concerning. Text only:
 * no links, email addresses or phone numbers. Open 3 pm to 8 pm T&T time. No private messages —
 * only the crew room. The teacher sees every message, blocked ones included. A parent can
 * switch chat off for their child.
 */
class CrewChat
{
    public const OPENS = 15;

    public const CLOSES = 20;

    public const MAX_LENGTH = 300;

    private const CONTACT_PATTERN = '~(https?://|www\.|\b[\w.-]+\.(com|net|org|tt|co|io|me|ly|gg)\b|@[\w-]+\.|\b(?:\d[\s().-]?){7,})~i';

    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly CrewBuilder $crews,
        private readonly ChildSafetyModerator $moderator,
    ) {}

    public function isOpen(): bool
    {
        $hour = now()->setTimezone($this->timetable->timezone())->hour;

        return $hour >= self::OPENS && $hour < self::CLOSES;
    }

    /** Why this child cannot chat right now, or null when they can. */
    public function closedReason(User $student): ?string
    {
        return match (true) {
            $student->isPendingConfirmation() => 'Chat opens when your grown-up says yes.', // CS-05
            $student->crew_chat_opt_out => 'Crew chat is switched off for you.',
            $this->crews->crewOf($student) === null => 'You are not in a crew yet.',
            ! $this->isOpen() => 'Crew chat is open from 3 pm to 8 pm.',
            default => null,
        };
    }

    /** Post a message. A message that breaks the rules is kept (blocked) for the teacher, never shown. */
    public function send(User $student, string $body): CrewMessage
    {
        $body = trim($body);

        if ($reason = $this->closedReason($student)) {
            throw new DomainException($reason);
        }

        if ($body === '' || mb_strlen($body) > self::MAX_LENGTH) {
            throw new DomainException('Messages can be up to '.self::MAX_LENGTH.' characters.');
        }

        $crew = $this->crews->crewOf($student);

        if (preg_match(self::CONTACT_PATTERN, $body) === 1) {
            return $this->store($crew, $student, $body, CrewMessage::BLOCKED, 'link or contact details');
        }

        $verdict = $this->moderator->moderate($body, $student->id);

        return $verdict->safe
            ? $this->store($crew, $student, $body, CrewMessage::SHOWN)
            : $this->store($crew, $student, $body, CrewMessage::BLOCKED, $verdict->category ?? 'not checked');
    }

    private function store(Crew $crew, User $student, string $body, string $status, ?string $reason = null): CrewMessage
    {
        return $crew->messages()->create(['student_id' => $student->id, 'body' => $body, 'status' => $status, 'blocked_reason' => $reason]);
    }
}

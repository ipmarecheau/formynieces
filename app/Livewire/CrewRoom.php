<?php

namespace App\Livewire;

use App\Models\CrewMessage;
use App\Services\Classes\ClassTimetable;
use App\Services\Crews\CrewBuilder;
use App\Services\Crews\CrewChat;
use App\Services\Crews\Leaderboards;
use DomainException;
use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * CR-02..05 + XP-11..13 — the child's crew: who is in it, the crew chat, and this week's
 * individual and crew boards (inside the app only, by nickname). Phone-first.
 */
#[Layout('components.layouts.diagnostic')]
class CrewRoom extends Component
{
    public string $message = '';

    public string $notice = '';

    public function send(CrewChat $chat): void
    {
        try {
            $sent = $chat->send(auth()->user(), $this->message);
            $this->notice = $sent->status === CrewMessage::BLOCKED
                ? 'That message wasn\'t sent. Links, phone numbers and unkind words can\'t be shared in crew chat.'
                : '';
            $this->message = '';
        } catch (DomainException $e) {
            $this->notice = $e->getMessage();
        }
    }

    public function render(CrewBuilder $crews, CrewChat $chat, Leaderboards $boards, ClassTimetable $timetable)
    {
        $student = auth()->user();
        $crew = $crews->crewOf($student);
        $group = $timetable->groupFor($student);
        $showBoards = $group !== null && ! $student->leaderboard_opt_out;

        return view('livewire.crew-room', [
            'crew' => $crew,
            'members' => $crew?->members()->orderBy('name')->get() ?? collect(),
            'messages' => $crew && ! $student->crew_chat_opt_out
                ? $crew->messages()->with('student')->where('status', CrewMessage::SHOWN)->latest('id')->limit(50)->get()->reverse()
                : collect(),
            'closedReason' => $chat->closedReason($student),
            'showBoards' => $showBoards,
            'individual' => $showBoards ? $boards->individual($group, $student) : collect(),
            'crewBoard' => $showBoards ? $boards->crews($group, $student) : collect(),
            'weeklyXp' => $boards->weeklyXp($student),
            'lifetimeXp' => $boards->lifetimeXp($student),
        ]);
    }
}

<?php

namespace App\Livewire;

use App\Models\CrewMessage;
use App\Services\Classes\ClassTimetable;
use App\Services\Crews\CrewBuilder;
use App\Services\Crews\CrewChat;
use App\Services\Crews\Leaderboards;
use App\Services\Crews\XpLedger;
use DomainException;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Livewire\Attributes\Layout;
use Livewire\Component;

/**
 * CW-02..05 + XP-11..13 — the child's crew: who is in it, the crew chat, and this week's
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
        $individual = $showBoards ? $boards->individual($group, $student) : collect();

        return view('livewire.crew-room', [
            'crew' => $crew,
            'members' => $crew?->members()->orderBy('name')->get() ?? collect(),
            'messages' => $crew && ! $student->crew_chat_opt_out
                ? $crew->messages()->with('student')->where('status', CrewMessage::SHOWN)->latest('id')->limit(50)->get()->reverse()
                : collect(),
            'closedReason' => $chat->closedReason($student),
            'showBoards' => $showBoards,
            // Journey audit: rows at 0 XP are not shown to everyone (her own row always is), and the
            // board names a goal instead of only a rank.
            'individual' => $individual->filter(fn (array $row): bool => $row['xp'] > 0 || $row['me'])->values(),
            'notYetSailed' => $individual->filter(fn (array $row): bool => $row['xp'] === 0 && ! $row['me'])->count(),
            'boardGoal' => self::boardGoal($individual),
            'crewBoard' => $showBoards ? $boards->crews($group, $student) : collect(),
            'weeklyXp' => $boards->weeklyXp($student),
            'lifetimeXp' => $boards->lifetimeXp($student),
        ]);
    }

    /**
     * What to aim for on this week's board: the XP to catch the sailor just ahead, in lessons.
     *
     * @param  Collection<int, array{rank: int, name: string, xp: int, me: bool}>  $board
     */
    public static function boardGoal(Collection $board): ?string
    {
        $mine = $board->search(fn (array $row): bool => $row['me']);
        if ($mine === false) {
            return null;
        }

        if ($mine === 0) {
            return $board[0]['xp'] > 0 ? "You're leading this week! ⭐" : null;
        }

        $ahead = $board[$mine - 1];
        $gap = $ahead['xp'] - $board[$mine]['xp'] + 1;
        $lessons = (int) ceil($gap / XpLedger::POINTS['introduce']);

        return "{$gap} XP to catch {$ahead['name']} — about {$lessons} ".Str::plural('lesson', $lessons).'.';
    }
}

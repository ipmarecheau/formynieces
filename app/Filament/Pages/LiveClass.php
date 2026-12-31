<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Pages\Concerns\HasIconHeading;
use App\Models\ClassAttendance;
use App\Models\ClassSession;
use App\Models\Crew;
use App\Models\LiveQuestion;
use App\Models\PracticeQuestion;
use App\Models\SyllabusModule;
use App\Models\User;
use App\Services\Classes\ClassBrief;
use App\Services\Classes\ClassPlan;
use App\Services\Classes\ClassTimetable;
use App\Services\Classes\LiveClassroom;
use App\Services\Classes\LiveQuiz;
use App\Services\Classes\ZoomMeetingSdk;
use App\Services\Push\Notifications\ClassNotifier;
use BackedEnum;
use Carbon\CarbonImmutable;
use Closure;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Collection;
use InvalidArgumentException;
use UnitEnum;

/**
 * CL-05..09 — the teacher's live class view. One screen for up to 40 children: who has
 * joined, what each is working on and how it is going, who is stuck; suggested groups and
 * the practice sent to each; private nudges; and live quiz mode with an instant tally.
 * It refreshes itself every few seconds while open.
 */
class LiveClass extends Page
{
    use HasIconHeading;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedVideoCamera;

    protected static ?string $navigationLabel = 'Live class';

    protected static ?string $title = 'Live class';

    protected ?string $subheading = 'Who\'s in, who\'s stuck, and quick questions — live.';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Teaching;

    protected static ?int $navigationSort = 1;

    protected string $view = 'filament.pages.live-class';

    public string $group = 'foundation';

    public string $meetingUrl = '';

    /** ZM-07: the plain meeting passcode — the pwd= in an invite link is encrypted. */
    public string $meetingPasscode = '';

    public string $covered = '';

    public string $cancelDate = '';

    public string $cancelReason = '';

    public bool $stuckFirst = true;

    /** @var array<int, array{label: string, module_id: ?int, student_ids: array<int, int>}> */
    public array $groups = [];

    public bool $groupsConfirmed = false;

    public ?int $nudgeStudentId = null;

    public string $nudgeBody = '';

    public string $quickPrompt = '';

    public ?int $quickModuleId = null;

    /** @var array<int, string> */
    public array $quickOptions = ['', '', '', ''];

    public int $quickCorrect = 0;

    public ?int $bankQuestionId = null;

    public ?int $seconds = 60;

    public function mount(ClassTimetable $timetable): void
    {
        // Open on whichever class is running (or next), so the teacher lands in the right room.
        $next = collect($timetable->groups())
            ->sortBy(fn (string $group) => $timetable->nextOccurrence($group)['starts_at'])
            ->first();

        $this->group = $next ?? 'foundation';
        $this->loadGroup();
    }

    public function updatedGroup(): void
    {
        $this->loadGroup();
    }

    /** @return array<string, string> */
    public function classOptions(): array
    {
        $timetable = app(ClassTimetable::class);

        return collect($timetable->groups())->mapWithKeys(fn (string $group): array => [$group => $timetable->name($group)])->all();
    }

    public function classSession(): ?ClassSession
    {
        return app(ClassTimetable::class)->sessionOn($this->group);
    }

    public function nextClassLabel(): string
    {
        $timetable = app(ClassTimetable::class);

        return $timetable->localDayAndTime($timetable->nextOccurrence($this->group)['starts_at']);
    }

    /**
     * CL-18: the brief for the class's next (or current) session's topics.
     *
     * @return array<string, mixed>
     */
    public function brief(): array
    {
        return app(ClassBrief::class)->for($this->group);
    }

    /** @return Collection<int, array<string, mixed>> */
    public function tiles(): Collection
    {
        $session = $this->classSession();

        return $session ? app(LiveClassroom::class)->tiles($session, $this->stuckFirst) : collect();
    }

    public function currentQuestion(): ?LiveQuestion
    {
        $session = $this->classSession();

        return $session ? app(LiveQuiz::class)->currentFor($session) : null;
    }

    /** @return array<string, mixed>|null */
    public function tally(): ?array
    {
        $question = $this->currentQuestion();

        return $question ? app(LiveQuiz::class)->tally($question) : null;
    }

    /** @return array<int, string> */
    public function studentNames(): array
    {
        return app(ClassTimetable::class)->activeStudentsIn($this->group)->orderBy('name')->pluck('name', 'id')->all();
    }

    public function saveMeetingUrl(): void
    {
        $this->validate([
            'meetingUrl' => ['nullable', 'url', 'max:500', function (string $attribute, mixed $value, Closure $fail): void {
                // ZM-07: only a Zoom meeting link — the in-app class needs its meeting number.
                if (filled($value) && ZoomMeetingSdk::meetingNumberFrom((string) $value) === null) {
                    $fail('That is not a Zoom meeting link. Copy the "Join Zoom Meeting" link — it has /j/ and the meeting number.');
                }
            }],
            'meetingPasscode' => ['nullable', 'string', 'max:20'],
        ]);
        $timetable = app(ClassTimetable::class);
        $timetable->setMeetingUrl($this->group, $this->meetingUrl);
        $timetable->setMeetingPasscode($this->group, trim($this->meetingPasscode));
        Notification::make()->title('Meeting link saved')->success()->send();
    }

    /** CL-13: cancel one class for this group and tell every family in it. */
    public function cancelClass(): void
    {
        $this->validate(['cancelDate' => ['required', 'date', 'after_or_equal:today'], 'cancelReason' => ['nullable', 'string', 'max:120']]);

        $timetable = app(ClassTimetable::class);
        $date = CarbonImmutable::parse($this->cancelDate, $timetable->timezone());

        if ($timetable->occurrenceOn($this->group, $date) === null) {
            Notification::make()->title('There is no class on that date')->warning()->send();

            return;
        }

        $session = $timetable->cancel($this->group, $date, trim($this->cancelReason) ?: null);
        $when = $date->isSameDay(now($timetable->timezone())) ? 'tonight' : 'on '.$date->format('l j F');
        $notifier = app(ClassNotifier::class);

        foreach ($timetable->activeStudentsIn($this->group)->get() as $student) {
            $notifier->cancelled($student, $when, $session->cancel_reason);
        }

        $this->reset('cancelDate', 'cancelReason');
        Notification::make()->title('Class cancelled — families told')->success()->send();
    }

    public function saveCovered(): void
    {
        $session = $this->requireSession();

        if ($session) {
            $session->update(['covered' => trim($this->covered)]);
            Notification::make()->title('Saved — families who missed class will see this')->success()->send();
        }
    }

    /** CL-06 */
    public function suggestGroups(): void
    {
        $session = $this->requireSession();

        if ($session) {
            $this->groups = app(LiveClassroom::class)->suggestGroups($session);
            $this->groupsConfirmed = false;
        }
    }

    /** CW-01: breakouts start from the class's crews; the teacher can still split by topic. */
    public function groupsFromCrews(): void
    {
        $session = $this->requireSession();

        if ($session === null) {
            return;
        }

        $joined = ClassAttendance::where('class_session_id', $session->id)->pluck('student_id');

        $this->groups = Crew::with('members')->where('class_group', $this->group)->orderBy('id')->get()
            ->map(fn (Crew $crew): array => [
                'label' => 'The '.$crew->name,
                'module_id' => null,
                'student_ids' => $crew->members->pluck('id')->intersect($joined)->values()->all(),
            ])
            ->filter(fn (array $group): bool => $group['student_ids'] !== [])
            ->values()->all();
        $this->groupsConfirmed = false;
    }

    public function moveStudent(int $studentId, int $toGroup): void
    {
        $this->groups = app(LiveClassroom::class)->moveStudent($this->groups, $studentId, $toGroup);
        $this->groupsConfirmed = false;
    }

    public function confirmGroups(): void
    {
        $session = $this->requireSession();

        if ($session) {
            $session->update(['groups' => $this->groups]);
            $this->groupsConfirmed = true;
            Notification::make()->title('Groups confirmed')->success()->send();
        }
    }

    public function sendGroup(int $index): void
    {
        $session = $this->requireSession();

        if (! $session || ! $this->groupsConfirmed || ! isset($this->groups[$index])) {
            return;
        }

        $sent = app(LiveClassroom::class)->sendPractice($session, $this->groups[$index]);
        Notification::make()->title("Practice sent to {$sent} children")->success()->send();
    }

    /** CL-07 */
    public function sendNudge(): void
    {
        $this->validate(['nudgeStudentId' => ['required', 'integer'], 'nudgeBody' => ['required', 'string', 'max:300']]);
        $session = $this->requireSession();
        $student = User::find($this->nudgeStudentId);

        if ($session && $student && array_key_exists($student->id, $this->studentNames())) {
            app(LiveClassroom::class)->nudge($session, $student, $this->nudgeBody);
            $this->reset('nudgeBody', 'nudgeStudentId');
            Notification::make()->title("Sent to {$student->name} only")->success()->send();
        }
    }

    public function nudgeStudent(int $studentId): void
    {
        $this->nudgeStudentId = $studentId;
    }

    /** CL-08 */
    /**
     * CL-15: topics to tag a quick question with — today's plan topics first, then the syllabus.
     *
     * @return array<int, string>
     */
    public function topicOptions(): array
    {
        $today = app(ClassPlan::class)->topicsOn($this->group, now())->mapWithKeys(fn ($t) => [$t->syllabus_module_id => '★ '.$t->module->topic]);

        return $today->union(SyllabusModule::orderBy('subject')->orderBy('pacing_week')->pluck('topic', 'id'))->all();
    }

    public function launchBankQuestion(): void
    {
        $this->validate(['bankQuestionId' => ['required', 'integer', 'exists:practice_questions,id']]);
        $session = $this->requireSession();

        if ($session) {
            app(LiveQuiz::class)->launchFromBank($session, PracticeQuestion::findOrFail($this->bankQuestionId), $this->seconds ?: null);
            Notification::make()->title('Question launched')->success()->send();
        }
    }

    public function launchQuickQuestion(): void
    {
        $session = $this->requireSession();

        if (! $session) {
            return;
        }

        try {
            app(LiveQuiz::class)->launchQuick($session, $this->quickPrompt, $this->quickOptions, $this->quickCorrect, $this->seconds ?: null, $this->quickModuleId ?: null);
        } catch (InvalidArgumentException $e) {
            Notification::make()->title($e->getMessage())->danger()->send();

            return;
        }

        $this->reset('quickPrompt', 'quickOptions', 'quickCorrect', 'quickModuleId');
        Notification::make()->title('Question launched')->success()->send();
    }

    public function closeQuestion(): void
    {
        if ($question = $this->currentQuestion()) {
            app(LiveQuiz::class)->close($question);
        }
    }

    public function revealAnswer(): void
    {
        if ($question = $this->currentQuestion()) {
            app(LiveQuiz::class)->reveal($question);
        }
    }

    private function loadGroup(): void
    {
        $timetable = app(ClassTimetable::class);
        $this->meetingUrl = (string) $timetable->meetingUrl($this->group);
        $this->meetingPasscode = (string) $timetable->meetingPasscode($this->group);
        $session = $this->classSession();
        $this->covered = (string) $session?->covered;
        $this->groups = $session?->groups ?? [];
        $this->groupsConfirmed = $this->groups !== [];
    }

    private function requireSession(): ?ClassSession
    {
        $session = $this->classSession();

        if ($session === null) {
            Notification::make()->title("No class today — next class {$this->nextClassLabel()}")->warning()->send();
        }

        return $session;
    }
}

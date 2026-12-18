<?php

namespace App\Livewire;

use App\Models\HomeworkPage;
use App\Models\HomeworkSubmission;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Guardian\ChildContext;
use App\Services\Homework\HomeworkService;
use App\Services\Motivation\TodaysOrders;
use DomainException;
use Illuminate\Support\Carbon;
use Livewire\Attributes\Locked;
use Livewire\Component;
use Livewire\Features\SupportFileUploads\TemporaryUploadedFile;
use Livewire\WithFileUploads;

/**
 * HW-02/03/04/06/08 — homework in the app, for the child (/homework) and for their guardian
 * (/guardian/students/{student}/homework). Each page is stored the moment it is picked, so a
 * dropped connection only loses the page in flight and coming back picks up where it left
 * off. Pages can be reordered, removed and previewed, then handed in. The child's screen never
 * shows "missing" or anything like a penalty; the guardian sees the honest status.
 * The layout is chosen in render(): the parent app for guardians (PH-07), the diagnostic shell for children.
 */
class HomeworkPanel extends Component
{
    use WithFileUploads;

    /** Audit r2 N1: set on the server only — a client can never point the panel at another child. */
    #[Locked]
    public int $studentId;

    #[Locked]
    public bool $asGuardian = false;

    public ?int $openId = null;

    /** @var array<int, TemporaryUploadedFile> */
    public array $uploads = [];

    public string $note = '';

    public function mount(?User $student = null): void
    {
        $user = auth()->user();

        if ($student !== null && $student->exists) {
            abort_unless($user->isGuardian() && $student->parent_id === $user->id, 403);
            $this->studentId = $student->id;
            $this->asGuardian = true;
            app(ChildContext::class)->choose($user, $student->id); // PH-02: the top-bar child follows
        } else {
            abort_unless($user->role === 'student', 403);
            $this->studentId = $user->id;
        }

        $this->openId = request()->integer('open') ?: null;
    }

    /**
     * Audit r2 N1: re-checked on every request, not just mount — the signed-in guardian must own the
     * child, or the signed-in child must be the child.
     */
    private function student(): User
    {
        $user = auth()->user();
        $student = User::findOrFail($this->studentId);

        $allowed = $this->asGuardian
            ? $user->isGuardian() && $student->parent_id === $user->id
            : $user->role === 'student' && $student->id === $user->id;

        abort_unless($allowed, 403);

        return $student;
    }

    public function open(int $submissionId): void
    {
        $this->openId = $this->submission($submissionId)?->id;
        $this->note = '';
    }

    public function close(): void
    {
        $this->openId = null;
    }

    /** HW-02/04: each picked file is validated and stored straight away. */
    public function updatedUploads(HomeworkService $homework): void
    {
        $this->validate(
            ['uploads.*' => HomeworkService::UPLOAD_RULES],
            ['uploads.*.mimes' => HomeworkService::UPLOAD_MESSAGE, 'uploads.*.max' => HomeworkService::UPLOAD_MESSAGE, 'uploads.*.file' => HomeworkService::UPLOAD_MESSAGE],
        );

        $submission = $this->openSubmission();

        if ($submission === null || $submission->submitted_at !== null) {
            $this->reset('uploads');

            return;
        }

        foreach ($this->uploads as $file) {
            $homework->addPage($submission, $file);
        }

        $this->reset('uploads');
    }

    public function movePage(int $pageId, int $direction, HomeworkService $homework): void
    {
        if ($page = $this->draftPage($pageId)) {
            $homework->movePage($page, $direction > 0 ? 1 : -1);
        }
    }

    public function removePage(int $pageId, HomeworkService $homework): void
    {
        if ($page = $this->draftPage($pageId)) {
            $homework->removePage($page);
        }
    }

    public function handIn(HomeworkService $homework): void
    {
        $submission = $this->openSubmission();

        if ($submission === null || $submission->submitted_at !== null) {
            return;
        }

        try {
            $homework->submit($submission, $this->asGuardian ? 'guardian' : 'student');
            $this->note = $this->asGuardian ? 'Handed in for your child.' : 'Handed in! Great work. 🎉';
        } catch (DomainException $e) {
            $this->addError('uploads', $e->getMessage());
        }
    }

    public function render()
    {
        $student = $this->student();
        app(HomeworkService::class)->settleAppHomework($student); // HW-11: app homework marks itself
        $submissions = HomeworkSubmission::query()
            ->where('student_id', $this->studentId)
            ->with(['assignment', 'pages'])
            ->get()
            ->sortByDesc(fn (HomeworkSubmission $s) => $s->assignment->due_on)
            ->values();

        return view('livewire.homework-panel', [
            'student' => $student,
            'submissions' => $submissions,
            'current' => $this->openSubmission(),
            'emptyHelp' => $submissions->isEmpty() && ! $this->asGuardian ? $this->emptyHelp($student) : null,
        ])->layout($this->asGuardian ? 'layouts.guardian' : 'components.layouts.diagnostic'); // PH-01: parents stay in the parent app
    }

    /**
     * Child-day audit: with no homework, don't dead-end — say when the next class is and offer
     * a level to practise in the meantime.
     *
     * @return array{nextClass: ?string, level: ?array{topic: string, url: string}}
     */
    private function emptyHelp(User $student): array
    {
        $timetable = app(ClassTimetable::class);
        $group = $timetable->groupFor($student);
        // CO-32: the same "Today 6:30 pm" / "Thursday 6:30 pm" wording as Captain's Orders.
        $nextClass = $group !== null
            ? $timetable->localDayAndTime($timetable->nextOccurrence($group)['starts_at'])
            : null;

        // CO-18: the same "next" lesson as Captain's Orders and the Continue card.
        $next = app(TodaysOrders::class)->nextLesson($student, Carbon::today());

        return [
            'nextClass' => $nextClass,
            'level' => $next !== null ? ['topic' => $next['title'], 'url' => route('practice.enter', $next['id'])] : null,
        ];
    }

    /** The label a viewer sees: the child never sees "missing" (HW-08). */
    public function label(HomeworkSubmission $submission): string
    {
        $status = $submission->status();

        if (! $this->asGuardian && $status === HomeworkSubmission::STATUS_MISSING) {
            return 'Not handed in yet';
        }

        if (! $this->asGuardian && $status === HomeworkSubmission::STATUS_LATE) {
            return 'Handed in';
        }

        return HomeworkSubmission::statusLabel($status);
    }

    private function openSubmission(): ?HomeworkSubmission
    {
        return $this->openId ? $this->submission($this->openId) : null;
    }

    private function submission(int $id): ?HomeworkSubmission
    {
        $this->student();

        return HomeworkSubmission::where('id', $id)->where('student_id', $this->studentId)->with(['assignment', 'pages'])->first();
    }

    private function draftPage(int $pageId): ?HomeworkPage
    {
        $this->student();
        $page = HomeworkPage::with('submission')->find($pageId);

        return $page && $page->submission->student_id === $this->studentId && $page->submission->submitted_at === null ? $page : null;
    }
}

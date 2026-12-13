<?php

namespace App\Livewire;

use App\Models\HomeworkPage;
use App\Models\HomeworkSubmission;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Homework\HomeworkService;
use App\Services\Motivation\DailyPlanComposer;
use App\Services\Pacing\AdventureMapBuilder;
use DomainException;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\Features\SupportFileUploads\TemporaryUploadedFile;
use Livewire\WithFileUploads;

/**
 * HW-02/03/04/06/08 — homework in the app, for the child (/homework) and for their guardian
 * (/guardian/students/{student}/homework). Each page is stored the moment it is picked, so a
 * dropped connection only loses the page in flight and coming back picks up where it left
 * off. Pages can be reordered, removed and previewed, then handed in. The child's screen never
 * shows "missing" or anything like a penalty; the guardian sees the honest status.
 */
#[Layout('components.layouts.diagnostic')]
class HomeworkPanel extends Component
{
    use WithFileUploads;

    public int $studentId;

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
        } else {
            abort_unless($user->role === 'student', 403);
            $this->studentId = $user->id;
        }

        $this->openId = request()->integer('open') ?: null;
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
        $student = User::findOrFail($this->studentId);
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
        ]);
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
        $nextClass = $group !== null
            ? $timetable->nextOccurrence($group)['starts_at']->setTimezone($timetable->timezone())->format('l \a\t g:i a')
            : null;

        $task = collect(app(DailyPlanComposer::class)->todaysLessonTasks($student->id, Carbon::today()))
            ->first(fn (array $t): bool => ! $t['done']);

        // Journey audit: with no paced task today, suggest the level she is on.
        $current = $task === null ? app(AdventureMapBuilder::class)->currentLevel($student) : null;

        return [
            'nextClass' => $nextClass,
            'level' => match (true) {
                $task !== null => ['topic' => (string) $task['topic'], 'url' => (string) $task['url']],
                $current !== null => ['topic' => Str::after($current['topic'], ': '), 'url' => route('practice.enter', $current['id'])],
                default => null,
            },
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
        return HomeworkSubmission::where('id', $id)->where('student_id', $this->studentId)->with(['assignment', 'pages'])->first();
    }

    private function draftPage(int $pageId): ?HomeworkPage
    {
        $page = HomeworkPage::with('submission')->find($pageId);

        return $page && $page->submission->student_id === $this->studentId && $page->submission->submitted_at === null ? $page : null;
    }
}

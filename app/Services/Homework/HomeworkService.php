<?php

namespace App\Services\Homework;

use App\Models\HomeworkAssignment;
use App\Models\HomeworkPage;
use App\Models\HomeworkSubmission;
use App\Models\PracticeAttempt;
use App\Models\User;
use App\Services\Classes\ClassTimetable;
use App\Services\Push\Notifications\HomeworkNotifier;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use DomainException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;

/**
 * Homework end to end (HW-01..08): the teacher sets it for a class, every child (and their
 * guardian) hears about it, pages are uploaded from the app as they are picked — so a dropped
 * connection only ever loses the page in flight — and handed in, the teacher marks it, and the
 * mark comes home. Files live on the private disk; only the child, their guardian and the
 * teacher can open them.
 */
class HomeworkService
{
    /** HW-04: what can be uploaded — images and PDFs, up to 25 MB each. */
    public const UPLOAD_RULES = ['required', 'file', 'mimes:jpg,jpeg,png,webp,heic,pdf', 'max:25600'];

    public const UPLOAD_MESSAGE = 'You can upload photos (JPG, PNG, WEBP or HEIC) or a PDF, up to 25 MB each.';

    public function __construct(
        private readonly ClassTimetable $timetable,
        private readonly HomeworkNotifier $notifier,
        private readonly HomeworkReader $reader,
    ) {}

    /**
     * HW-01: set homework for a class — a submission row for every child in it, and a push
     * to each child and guardian.
     *
     * @param  array{class_group: string, syllabus_module_id?: ?int, kind?: string, questions?: int, title: string, instructions?: ?string, due_on: string, worksheet_path?: ?string}  $data
     */
    public function assign(array $data): HomeworkAssignment
    {
        $assignment = HomeworkAssignment::create($data);
        $this->enrol($assignment);

        return $assignment;
    }

    /** Create the missing submission rows for an assignment and tell each new child + guardian. */
    public function enrol(HomeworkAssignment $assignment): void
    {
        $existing = $assignment->submissions()->pluck('student_id');

        $this->timetable->studentsIn($assignment->class_group)
            ->whereNotIn('id', $existing)
            ->get()
            ->each(function (User $student) use ($assignment): void {
                $assignment->submissions()->create(['student_id' => $student->id]);
                $this->notifier->assigned($student, $assignment);
            });
    }

    /** HW-02/03: store one picked page straight away, as a draft on the submission. */
    public function addPage(HomeworkSubmission $submission, UploadedFile $file): HomeworkPage
    {
        $path = $file->store("homework/{$submission->homework_assignment_id}/{$submission->student_id}", 'local');

        return $submission->pages()->create([
            'path' => $path,
            'mime' => (string) $file->getMimeType(),
            'position' => (int) $submission->pages()->max('position') + 1,
        ]);
    }

    public function removePage(HomeworkPage $page): void
    {
        Storage::disk('local')->delete($page->path);
        $page->delete();
    }

    /** Move a page one place up (-1) or down (+1). */
    public function movePage(HomeworkPage $page, int $direction): void
    {
        $pages = $page->submission->pages()->get()->values();
        $index = $pages->search(fn (HomeworkPage $p): bool => $p->id === $page->id);
        $swapWith = $pages->get($index + $direction);

        if ($swapWith === null) {
            return;
        }

        foreach ($pages as $position => $p) {
            $p->position = $position;
        }
        [$page->position, $swapWith->position] = [$index + $direction, $index];

        $pages->each->save();
        $page->save();
        $swapWith->save();
    }

    /** HW-02/03/08: hand it in — late after the due day, never refused. */
    public function submit(HomeworkSubmission $submission, string $uploadedBy): HomeworkSubmission
    {
        if (! $submission->pages()->exists()) {
            throw new DomainException('Add at least one page before handing in.');
        }

        $submission->update([
            'submitted_at' => now(),
            'is_late' => now()->greaterThan($submission->assignment->dueAt()),
            'uploaded_by' => $uploadedBy,
        ]);

        // HW-09: a suggestion for the teacher only — nothing is sent home until they mark it.
        $this->reader->suggest($submission);

        return $submission->refresh();
    }

    /** HW-06: the teacher's mark and comment go to the child and the guardian. */
    public function mark(HomeworkSubmission $submission, string $mark, ?string $comment): void
    {
        $submission->update(['mark' => $mark, 'comment' => $comment, 'marked_at' => now()]);
        $this->notifier->marked($submission->student, $submission->assignment);
    }

    /**
     * HW-07: at 6 pm the evening before it is due, remind each child (and guardian) who has
     * not handed it in. Each assignment is reminded once. Returns how many children were reminded.
     */
    public function sendReminders(?CarbonInterface $now = null): int
    {
        $local = CarbonImmutable::instance($now ?? now())->setTimezone($this->timetable->timezone());

        if ($local->hour < 18) {
            return 0;
        }

        $sent = 0;

        HomeworkAssignment::query()
            ->whereNull('reminder_sent_at')
            ->where('due_on', $local->addDay()->toDateString())
            ->get()
            ->each(function (HomeworkAssignment $assignment) use (&$sent): void {
                $assignment->submissions()->whereNull('submitted_at')->with('student.guardian')->get()
                    ->each(function (HomeworkSubmission $submission) use ($assignment, &$sent): void {
                        $this->notifier->reminder($submission->student, $assignment);
                        $sent++;
                    });

                $assignment->update(['reminder_sent_at' => now()]);
            });

        return $sent;
    }

    /**
     * HW-11: app homework marks itself. Once the child has answered the set number of questions
     * on the topic since it was set, it is handed in and marked with their score on those
     * questions — no marking for the teacher. Returns how many were settled.
     */
    public function settleAppHomework(User $student): int
    {
        $settled = 0;

        HomeworkSubmission::with('assignment')
            ->where('student_id', $student->id)
            ->whereNull('marked_at')
            ->whereHas('assignment', fn ($q) => $q->where('kind', HomeworkAssignment::KIND_APP)->whereNotNull('syllabus_module_id'))
            ->get()
            ->each(function (HomeworkSubmission $submission) use ($student, &$settled): void {
                $assignment = $submission->assignment;
                $answers = $this->appAnswers($submission);

                if ($answers->count() < $assignment->questions) {
                    return;
                }

                $right = $answers->where('is_correct', true)->count();
                $submission->update([
                    'submitted_at' => now(),
                    'is_late' => now()->greaterThan($assignment->dueAt()),
                    'uploaded_by' => 'app',
                    'mark' => "{$right}/{$assignment->questions}",
                    'comment' => 'Marked by the app.',
                    'marked_at' => now(),
                ]);
                $this->notifier->marked($student, $assignment);
                $settled++;
            });

        return $settled;
    }

    /**
     * HW-11: the child's answers that count towards app homework — the first N on the topic
     * since the homework was set.
     *
     * @return Collection<int, PracticeAttempt>
     */
    public function appAnswers(HomeworkSubmission $submission): Collection
    {
        $assignment = $submission->assignment;

        return PracticeAttempt::where('student_id', $submission->student_id)
            ->where('module_id', $assignment->syllabus_module_id)
            ->where('created_at', '>=', $assignment->created_at)
            ->orderBy('id')
            ->limit($assignment->questions)
            ->get();
    }

    /** HW-04: the child, their guardian (or co-parent) and the teacher — nobody else. */
    public function canView(User $user, HomeworkSubmission $submission): bool
    {
        if ($user->role === 'admin' || $user->id === $submission->student_id) {
            return true;
        }

        $student = $submission->student;

        return $student !== null && $user->isGuardian() && $student->parent_id === $user->id;
    }
}

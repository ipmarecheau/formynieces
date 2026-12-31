<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Pages\Concerns\HasIconHeading;
use App\Models\HomeworkSubmission;
use App\Services\Classes\TeachingToday;
use App\Services\Homework\HomeworkService;
use BackedEnum;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use UnitEnum;

/**
 * HW-12 — every handed-in paper homework in one queue, oldest first. The AI's draft mark and
 * comment (HW-09) are filled in; the teacher approves or edits, and only then does the mark go
 * to the child and the parent. App homework marks itself and writing is marked by the AI tutor,
 * so neither is in this queue.
 */
class MarkingInbox extends Page
{
    use HasIconHeading;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedInboxStack;

    protected static ?string $navigationLabel = 'Marking inbox';

    protected static ?string $title = 'Marking inbox';

    protected ?string $subheading = 'Paper homework waiting for your mark, oldest first.';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Teaching;

    protected static ?int $navigationSort = 2;

    protected string $view = 'filament.pages.marking-inbox';

    /** @var array<int, string> */
    public array $marks = [];

    /** @var array<int, string> */
    public array $comments = [];

    public static function getNavigationBadge(): ?string
    {
        $waiting = self::waiting()->count();

        return $waiting > 0 ? (string) $waiting : null;
    }

    public static function getNavigationBadgeColor(): string
    {
        return 'warning';
    }

    public static function getNavigationBadgeTooltip(): string
    {
        return 'Papers waiting for a mark';
    }

    public function mount(): void
    {
        $this->fillDrafts();
    }

    /** @return Collection<int, HomeworkSubmission> */
    public function queue(): Collection
    {
        return self::waiting()->with(['assignment.module', 'student', 'pages'])->get();
    }

    public function approve(int $submissionId, HomeworkService $homework): void
    {
        $submission = self::waiting()->find($submissionId);
        $mark = trim($this->marks[$submissionId] ?? '');

        if ($submission === null) {
            return;
        }

        if ($mark === '') {
            Notification::make()->title('Give a mark first')->warning()->send();

            return;
        }

        $comment = trim($this->comments[$submissionId] ?? '');
        $homework->mark($submission, $mark, $comment === '' ? null : $comment);
        unset($this->marks[$submissionId], $this->comments[$submissionId]);

        Notification::make()->title("Sent to {$submission->student->name} and their parent")->success()->send();
    }

    /** @return Builder<HomeworkSubmission> */
    private static function waiting()
    {
        return TeachingToday::markingWaiting()->orderBy('submitted_at');
    }

    private function fillDrafts(): void
    {
        foreach (self::waiting()->get() as $submission) {
            $this->marks[$submission->id] ??= (string) $submission->ai_suggested_mark;
            $this->comments[$submission->id] ??= (string) $submission->ai_suggested_comment;
        }
    }
}

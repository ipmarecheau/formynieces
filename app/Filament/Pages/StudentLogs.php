<?php

namespace App\Filament\Pages;

use App\Filament\NavigationGroup;
use App\Filament\Pages\Concerns\HasIconHeading;
use App\Models\User;
use App\Services\Admin\ActivityEvent;
use App\Services\Admin\StudentActivityLog;
use App\Services\Classes\TeachingToday;
use BackedEnum;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Livewire\Attributes\Url;
use UnitEnum;

/**
 * AL-01..03 — a read-only, per-student activity timeline for the team: pick a child and see
 * their recent journey (practice, mastery, essays, day-completions, help tickets) newest
 * first, to catch problems early. Composed from existing records; no new capture.
 */
class StudentLogs extends Page
{
    use HasIconHeading;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedClipboardDocumentList;

    protected static ?string $navigationLabel = 'Student logs';

    protected static ?string $title = 'Student logs';

    protected ?string $subheading = 'One child\'s recent activity, newest first.';

    protected static string|UnitEnum|null $navigationGroup = NavigationGroup::Students;

    protected static ?int $navigationSort = 5;

    protected string $view = 'filament.pages.student-logs';

    public ?int $studentId = null;

    /** TD-04: opened from Today's "quiet all week" tile — show those children first. */
    #[Url]
    public bool $quiet = false;

    /**
     * @return array<int, string> the children Today counts as quiet all week
     */
    public function quietStudents(): array
    {
        return $this->quiet ? TeachingToday::quietStudents()->orderBy('name')->pluck('name', 'id')->all() : [];
    }

    /**
     * @return array<int, string>
     */
    public function students(): array
    {
        return User::query()
            ->where('role', 'student')
            ->orderBy('name')
            ->pluck('name', 'id')
            ->all();
    }

    /**
     * @return list<ActivityEvent>
     */
    public function events(): array
    {
        if ($this->studentId === null) {
            return [];
        }

        $student = User::find($this->studentId);

        return $student ? app(StudentActivityLog::class)->forStudent($student) : [];
    }
}

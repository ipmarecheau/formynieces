<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * One child's homework for one assignment (HW-02..09). The row exists from the moment the
 * homework is set; pages are attached as drafts until the child (or guardian) hands it in.
 */
class HomeworkSubmission extends Model
{
    public const STATUS_NOT_HANDED_IN = 'not_handed_in';

    public const STATUS_HANDED_IN = 'handed_in';

    public const STATUS_LATE = 'late';

    public const STATUS_MARKED = 'marked';

    public const STATUS_MISSING = 'missing';

    protected $fillable = [
        'homework_assignment_id',
        'student_id',
        'uploaded_by',
        'submitted_at',
        'is_late',
        'mark',
        'comment',
        'marked_at',
        'ai_reading',
        'ai_suggested_mark',
        'ai_suggested_comment',
    ];

    protected function casts(): array
    {
        return [
            'submitted_at' => 'datetime',
            'is_late' => 'boolean',
            'marked_at' => 'datetime',
        ];
    }

    public function assignment(): BelongsTo
    {
        return $this->belongsTo(HomeworkAssignment::class, 'homework_assignment_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function pages(): HasMany
    {
        return $this->hasMany(HomeworkPage::class)->orderBy('position');
    }

    /**
     * Where it stands. "missing" is the honest guardian/teacher word for not handed in after
     * the due date; the child's own screen never shows it (HW-08).
     */
    public function status(): string
    {
        if ($this->marked_at !== null) {
            return self::STATUS_MARKED;
        }

        if ($this->submitted_at !== null) {
            return $this->is_late ? self::STATUS_LATE : self::STATUS_HANDED_IN;
        }

        return now()->greaterThan($this->assignment->dueAt())
            ? self::STATUS_MISSING
            : self::STATUS_NOT_HANDED_IN;
    }

    public static function statusLabel(string $status): string
    {
        return match ($status) {
            self::STATUS_MARKED => 'Marked',
            self::STATUS_HANDED_IN => 'Handed in',
            self::STATUS_LATE => 'Handed in late',
            self::STATUS_MISSING => 'Missing',
            default => 'Not handed in',
        };
    }
}

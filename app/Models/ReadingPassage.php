<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ReadingPassage extends Model
{
    protected $fillable = [
        'title',
        'body',
        'reading_level',
        'subject',
        'source',
        'source_url',
        'word_count',
        'questions',
        'is_active',
    ];

    protected $casts = [
        'reading_level' => 'integer',
        'word_count' => 'integer',
        'questions' => 'array',
        'is_active' => 'boolean',
    ];

    /** Friendly labels for a passage's subject, shown on the Morning Tide card. */
    public const SUBJECT_LABELS = [
        'news' => '📰 In the news',
        'history' => '🏛️ History',
        'geography' => '🗺️ Geography',
        'arts' => '🎭 The arts',
        'science' => '🔬 Science',
        'nature' => '🌿 Nature',
    ];

    public function vocabularyWords(): HasMany
    {
        return $this->hasMany(VocabularyWord::class, 'passage_id');
    }
}

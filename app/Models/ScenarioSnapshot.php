<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * The test-drive's memory of one BDD scenario: when it first appeared, when its Gherkin last
 * changed and when it left the specs. `user-testing:drift --record` keeps it in step daily, so
 * the tool can say what is new, changed or gone since the last look (spec drift).
 */
class ScenarioSnapshot extends Model
{
    protected $fillable = ['scenario_id', 'feature', 'title', 'spec_hash', 'first_seen_at', 'spec_changed_at', 'removed_at'];

    protected function casts(): array
    {
        return [
            'first_seen_at' => 'datetime',
            'spec_changed_at' => 'datetime',
            'removed_at' => 'datetime',
        ];
    }
}

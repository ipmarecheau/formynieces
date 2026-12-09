<?php

use App\Models\User;
use Illuminate\Support\Facades\DB;

/**
 * The one-off data migration for the UTC → Trinidad & Tobago clock switch (2026-12-08):
 * every stored date-time moves back 4 hours so it names the same instant; dates are untouched.
 */
it('shifts stored UTC date-times to the Trinidad clock and leaves dates and nulls alone', function () {
    $user = User::factory()->create(['paused_at' => null]);
    DB::table('users')->where('id', $user->id)->update(['created_at' => '2026-12-08 20:00:00']);
    DB::table('student_journeys')->insert([
        'student_id' => $user->id, 'journey_start' => '2026-09-01', 'exam_date' => '2027-05-13',
        'created_at' => '2026-12-08 02:30:00', 'updated_at' => '2026-12-08 02:30:00',
    ]);

    $migration = require database_path('migrations/2026_12_08_200609_shift_stored_times_to_trinidad_clock.php');
    $migration->up();

    $row = DB::table('users')->where('id', $user->id)->first();
    $journey = DB::table('student_journeys')->where('student_id', $user->id)->first();

    expect($row->created_at)->toBe('2026-12-08 16:00:00')
        ->and($row->paused_at)->toBeNull()
        ->and($journey->created_at)->toBe('2026-12-07 22:30:00')
        ->and($journey->journey_start)->toBe('2026-09-01')
        ->and($user->fresh()->created_at->utc()->toDateTimeString())->toBe('2026-12-08 20:00:00');

    $migration->down();
    expect(DB::table('users')->where('id', $user->id)->value('created_at'))->toBe('2026-12-08 20:00:00');
});

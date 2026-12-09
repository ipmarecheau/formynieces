<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * The app clock moved from UTC to Trinidad & Tobago time (UTC−4, no daylight saving) on
 * 2026-12-08. Date-times already stored were written as UTC wall-clock strings, and the app
 * now reads them as local time — 4 hours late. This shifts every stored date-time back by
 * 4 hours so each one names the same instant on the new clock. Date-only columns are untouched.
 */
return new class extends Migration
{
    /** Framework tables that store integer timestamps or nothing worth shifting. */
    private const SKIP = ['migrations', 'sessions', 'cache', 'cache_locks', 'jobs', 'job_batches', 'failed_jobs'];

    public function up(): void
    {
        $this->shift('-4 hours');
    }

    public function down(): void
    {
        $this->shift('+4 hours');
    }

    private function shift(string $modifier): void
    {
        if (DB::getDriverName() !== 'sqlite') {
            return;
        }

        foreach (Schema::getTables() as $table) {
            $name = $table['name'];

            if (in_array($name, self::SKIP, true) || str_starts_with($name, 'sqlite_')) {
                continue;
            }

            foreach (Schema::getColumns($name) as $column) {
                if (! in_array(strtolower($column['type_name']), ['datetime', 'timestamp'], true)) {
                    continue;
                }

                $col = $column['name'];

                // Only plain 'Y-m-d H:i:s' strings — anything else is left exactly as it is.
                DB::statement(
                    "UPDATE \"{$name}\" SET \"{$col}\" = strftime('%Y-%m-%d %H:%M:%S', \"{$col}\", ?) "
                    ."WHERE \"{$col}\" GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9] [0-9][0-9]:[0-9][0-9]:[0-9][0-9]*'",
                    [$modifier],
                );
            }
        }
    }
};

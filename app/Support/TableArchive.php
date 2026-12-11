<?php

declare(strict_types=1);

namespace App\Support;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

/**
 * TableArchive — copy-then-drop for retired features.
 *
 * Before a removal migration drops a table or column, it writes the rows to
 * storage/app/private/archive/{batch}/{name}.json (storage is a persistent volume on prod),
 * so nothing is lost when a feature is retired. Safe to call when the table or
 * column is already gone.
 */
final class TableArchive
{
    /** Archive every row of a table, then drop it. */
    public static function dropTable(string $batch, string $table): void
    {
        if (! Schema::hasTable($table)) {
            return;
        }

        self::write($batch, $table, DB::table($table)->get()->all());
        Schema::drop($table);
    }

    /** Archive one column (keyed by id) from a table, then drop the column. */
    public static function dropColumn(string $batch, string $table, string $column): void
    {
        if (! Schema::hasTable($table) || ! Schema::hasColumn($table, $column)) {
            return;
        }

        $rows = DB::table($table)->whereNotNull($column)->get(['id', $column])->all();
        self::write($batch, "{$table}.{$column}", $rows);

        Schema::table($table, fn ($blueprint) => $blueprint->dropColumn($column));
    }

    /**
     * @param  array<int, object>  $rows
     */
    private static function write(string $batch, string $name, array $rows): void
    {
        Storage::disk('local')->put(
            "archive/{$batch}/{$name}.json",
            json_encode($rows, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
        );
    }
}

<?php

declare(strict_types=1);

namespace App\Support;

/**
 * Learning loop audit (Polish): one number style across the loop. The bank mixes "45 306" in
 * options with "45,306" in prompts and worked steps; options are shown with commas so a child
 * sees the same number written the same way everywhere.
 */
final class NumberFormat
{
    /** Turn space-grouped thousands ("45 306", "1 250 000") into comma-grouped ("45,306"). */
    public static function groups(string $text): string
    {
        return (string) preg_replace('/(?<=\d)[ \x{00A0}\x{202F}](?=\d{3}(?!\d))/u', ',', $text);
    }
}

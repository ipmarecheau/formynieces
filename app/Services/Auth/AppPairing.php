<?php

namespace App\Services\Auth;

use App\Models\AppPairCode;
use App\Models\User;
use Illuminate\Support\Facades\DB;

/**
 * FR-05: pairs the Kids app with a child using a 6-digit code from the parent, instead of
 * typing a login ID and password. Works on another device (the child types the code) and on
 * the same phone (the Parent app hands the code straight to the Kids app).
 */
class AppPairing
{
    public const MINUTES = 15;

    /** Issue a fresh code for the child; any earlier unused code for them stops working. */
    public function issue(User $child, User $guardian): AppPairCode
    {
        return DB::transaction(function () use ($child, $guardian) {
            AppPairCode::where('student_id', $child->id)->whereNull('used_at')->delete();

            do {
                $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
            } while (AppPairCode::active()->where('code', $code)->exists());

            return AppPairCode::create([
                'student_id' => $child->id,
                'created_by' => $guardian->id,
                'code' => $code,
                'expires_at' => now()->addMinutes(self::MINUTES),
            ]);
        });
    }

    /** The child the code signs in, marking it used; null when wrong, used or expired. */
    public function redeem(string $code): ?User
    {
        $code = preg_replace('/\D/', '', $code) ?? '';

        if (strlen($code) !== 6) {
            return null;
        }

        return DB::transaction(function () use ($code) {
            $pair = AppPairCode::active()->where('code', $code)->lockForUpdate()->first();

            if ($pair === null || ! $pair->student?->isStudent()) {
                return null;
            }

            $pair->update(['used_at' => now()]);

            return $pair->student;
        });
    }
}

<?php

declare(strict_types=1);

namespace App\Services\Onboarding;

use App\Http\Controllers\ChildSetupController;
use App\Mail\ChildAccountCreated;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

/**
 * GO-04 / PW-04 — make a child's login for a guardian: a generated username and a strong,
 * child-typeable password (stored hashed, and encrypted so the guardian can reveal or reset it).
 * Used by the old one-page child setup and by the parent onboarding wizard alike.
 */
class GuardianChildCreator
{
    public const STUDENT_EMAIL_DOMAIN = '@smoothseas.org';

    /** Marker on a child's intake: their login mail waits for the parent's email to be verified. */
    public const MAIL_HELD = 'login_mail_held';

    /** Send the login mails held while the parent's email was unverified (called on verification). */
    public static function sendHeldLoginMails(User $guardian): void
    {
        if (! $guardian->isGuardian() || ! $guardian->hasVerifiedEmail()) {
            return;
        }

        $creator = app(self::class);
        foreach ($guardian->students()->get() as $child) {
            $intake = $child->guardian_intake ?? [];
            if (! empty($intake[self::MAIL_HELD])) {
                unset($intake[self::MAIL_HELD]);
                $child->forceFill(['guardian_intake' => $intake])->save();
                $creator->sendLoginMail($guardian, $child);
            }
        }
    }

    private function sendLoginMail(User $guardian, User $student): void
    {
        try {
            Mail::to($guardian->email)->send(new ChildAccountCreated($student, $student->email, route('guardian.children')));
        } catch (\Throwable $e) {
            report($e); // never block account creation on mail delivery
        }
    }

    /**
     * @param  array<int, string>  $knownWeakAreas
     * @return array{student: User, username: string, login_id: string, password: string}
     */
    public function create(User $guardian, string $name, int $targetSeaYear, array $knownWeakAreas = []): array
    {
        $username = $this->generateUsername($name);
        $email = $username.self::STUDENT_EMAIL_DOMAIN;
        $password = ChildSetupController::generatePassword();

        $student = User::create([
            'name' => $name,
            'email' => $email,
            'password' => Hash::make($password),
            'role' => 'student',
            'parent_id' => $guardian->id,
            'target_sea_year' => $targetSeaYear,
            'known_weak_areas' => $knownWeakAreas,
            // onboarding_completed_at intentionally left null.
        ]);
        $student->child_password_enc = $password;
        $student->save();

        // Email the guardian the login ID as a record (never the password) — but only to an address
        // that is verified. Until then the mail is held and sent on verification (H1: no mail to an
        // unproven address).
        if ($guardian->hasVerifiedEmail()) {
            $this->sendLoginMail($guardian, $student);
        } else {
            $student->forceFill(['guardian_intake' => [...($student->guardian_intake ?? []), self::MAIL_HELD => true]])->save();
        }

        return ['student' => $student, 'username' => $username, 'login_id' => $email, 'password' => $password];
    }

    /**
     * The login username from the child's name: the first initial plus the first four letters of
     * the last name (lowercased, ASCII, a–z0–9 only), with a numeric suffix until it is unique.
     */
    public function generateUsername(string $name): string
    {
        $parts = preg_split('/\s+/', trim($name), -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $first = $parts[0] ?? '';
        $last = count($parts) > 1 ? (string) end($parts) : $first;

        $base = preg_replace(
            '/[^a-z0-9]/',
            '',
            Str::lower(Str::ascii(mb_substr($first, 0, 1).mb_substr($last, 0, 4)))
        );

        if ($base === '') {
            $base = 'student';
        }

        $username = $base;
        $suffix = 1;
        while (User::where('email', $username.self::STUDENT_EMAIL_DOMAIN)->exists()) {
            $username = $base.$suffix;
            $suffix++;
        }

        return $username;
    }
}

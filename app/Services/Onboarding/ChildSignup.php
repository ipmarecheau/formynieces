<?php

namespace App\Services\Onboarding;

use App\Mail\ChildSignupConfirmation;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * CS-01..11 — a child signs up themselves with a PIN and their grown-up's email. The account is
 * pending until the grown-up confirms from the email; billing starts only then.
 */
class ChildSignup
{
    /** Children's logins all end in this domain (FR-04: a bare username is enough to sign in). */
    public const STUDENT_DOMAIN = '@smoothseas.org';

    /** CS-12: sign-up emails one grown-up address can receive in a day. */
    public const EMAILS_PER_ADDRESS = 5;

    /** CS-12: child accounts one device/network can create in a day. */
    public const ACCOUNTS_PER_NETWORK = 3;

    /**
     * CS-12: count one sign-up against today's limits, or refuse it.
     *
     * @throws ValidationException
     */
    public function guardLimits(?string $guardianEmail, ?string $ip, string $errorField): void
    {
        $emailKey = $guardianEmail !== null ? self::emailLimitKey($guardianEmail) : null;
        $networkKey = 'cs-network:'.$ip;

        if (($emailKey !== null && RateLimiter::tooManyAttempts($emailKey, self::EMAILS_PER_ADDRESS)) || RateLimiter::tooManyAttempts($networkKey, self::ACCOUNTS_PER_NETWORK)) {
            throw ValidationException::withMessages([
                $errorField => 'Too many new sailors today. Ask your grown-up to help you, or try again tomorrow.',
            ]);
        }

        if ($emailKey !== null) {
            RateLimiter::hit($emailKey, 86400);
        }
        RateLimiter::hit($networkKey, 86400);
    }

    /** CS-12: the per-address key for today's sign-up email limit. */
    public static function emailLimitKey(string $guardianEmail): string
    {
        return 'cs-email:'.sha1(mb_strtolower(trim($guardianEmail)));
    }

    /**
     * Create the pending child and email their grown-up (CS-19: unless the email is added later).
     *
     * @param  array{name: string, standard: int, pin: string, guardian_email: ?string}  $data
     */
    public function create(array $data): User
    {
        $username = $this->username($data['name']);

        $child = User::create([
            'name' => trim($data['name']),
            'email' => $username.self::STUDENT_DOMAIN,
            'password' => $data['pin'],
            'role' => 'student',
            'target_sea_year' => self::seaYearFor((int) $data['standard']),
            'guardian_email' => filled($data['guardian_email']) ? Str::lower(trim($data['guardian_email'])) : null,
            'pending_since' => now(),
        ]);
        $child->child_password_enc = $data['pin']; // the grown-up can reveal or reset it later
        $child->save();

        if ($child->guardian_email !== null) {
            $this->sendConfirmation($child);
        }

        return $child;
    }

    /** The bare username a child signs in with. */
    public static function usernameOf(User $child): string
    {
        return Str::before($child->email, '@');
    }

    public function sendConfirmation(User $child, bool $isReminder = false, ?int $daysLeft = null): void
    {
        Mail::to($child->guardian_email)->send(new ChildSignupConfirmation(
            $child,
            URL::temporarySignedRoute('family.confirm', now()->addDays(User::PENDING_DELETE_DAYS), ['child' => $child->id]),
            URL::temporarySignedRoute('family.not-mine', now()->addDays(User::PENDING_DELETE_DAYS), ['child' => $child->id]),
            $isReminder,
            $daysLeft,
        ));
    }

    /**
     * CS-06/07/11 — link a pending child to the grown-up who confirmed. Their first bill falls at the
     * end of the child's free days (or today, if those have run out); the parent portal stays open.
     */
    public function confirm(User $child, User $guardian, ?int $seaYear = null): void
    {
        $freeDaysEnd = $child->pending_since?->copy()->addDays(User::PENDING_GRACE_DAYS);
        $firstBill = $freeDaysEnd !== null && $freeDaysEnd->isFuture() ? $freeDaysEnd : now();

        $child->forceFill([
            'parent_id' => $guardian->id,
            'pending_since' => null,
            'target_sea_year' => $seaYear ?? $child->target_sea_year,
        ])->save();

        if ($guardian->first_bill_at === null) {
            $guardian->forceFill(['first_bill_at' => $firstBill])->save();
        }
    }

    /**
     * The SEA year from the child's class: SEA is sat in Standard 5, in the school year that
     * ends in the summer (a school year runs September to July).
     */
    public static function seaYearFor(int $standard, ?\DateTimeInterface $on = null): int
    {
        $on = $on ?? now();
        $schoolYearEnds = (int) $on->format('n') >= 9 ? (int) $on->format('Y') + 1 : (int) $on->format('Y');

        return $schoolYearEnds + (5 - $standard);
    }

    /** A first-name username with two digits, e.g. "maya27": easy to say, unique. */
    private function username(string $name): string
    {
        $base = Str::limit(preg_replace('/[^a-z]/', '', Str::lower(Str::ascii(Str::before(trim($name).' ', ' ')))) ?: 'sailor', 10, '');

        $tries = 0;
        do {
            $username = $base.(++$tries > 20 ? random_int(100, 9999) : random_int(10, 99));
        } while (User::where('email', $username.self::STUDENT_DOMAIN)->exists());

        return $username;
    }
}

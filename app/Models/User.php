<?php

namespace App\Models;

use App\Notifications\VerifyEmailWithCode;
use Carbon\CarbonInterface;
use Filament\Models\Contracts\FilamentUser;
use Filament\Panel;
use Illuminate\Auth\Events\Verified;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class User extends Authenticatable implements FilamentUser, MustVerifyEmail
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'phone_verified_at',
        'password',
        'social_provider',
        'social_id',
        'role',
        'parent_id',
        'onboarding_completed_at', // Slice 1
        'welcomed_at', // TR-01: first welcome + joining bonus fired
        'tour_stage', // TR-07: cross-page interactive tour position
        'guardian_reconciled_at', // RR-04 reconciliation decision
        'paused_at', // Pause/resume: null = active
        'age_attested_at',
        'terms_accepted_at',
        'terms_version',
        'target_sea_year',
        'class_group', // CL-01: teacher's class placement (null = by SEA year)
        'class_push_opt_out', // CL-03: family switched class pushes off
        'nickname', // XP-12: the playful name shown on the weekly boards
        'leaderboard_opt_out', // XP-13: the parent kept this child off the boards
        'crew_chat_opt_out', // CW-04: the parent switched crew chat off
        'known_weak_areas',
        'learning_profile', // AG-08: compact derived tags for AI tutor tailoring
        'weekly_module_cap_override', // Weekly targets: per-student cap override
        'seen_guides', // Smooth's guide: dismissed how-to screens (SG-01/02)
        'plan', // Billing: subscription plan (free at launch)
        'first_bill_at', // Billing: when the first charge is scheduled (display-only)
        'birth_year', // Child metadata (optional)
        'current_school', // Child metadata (optional)
        'is_test', // Synthetic QA/agent account — excluded from real analytics
        'push_opt_out', // PN-03: suppress non-critical pushes
        'quiet_hours_start', // PN-03: "HH:MM" start of quiet window
        'quiet_hours_end', // PN-03: "HH:MM" end of quiet window
        'preferred_name', // OV-01: the name Smooth calls the child
        'boat_name', // OV-02
        'boat_colour', // OV-02
        'reminder_time', // OV-08: "HH:MM" daily reminder
        'world_revealed_at', // OV-06: the world reveal played
        'guardian_email', // CS-01: where a self-signed-up child's confirmation email went
        'pending_since', // CS-01: set while a self-signed-up child awaits their grown-up
        'guardian_intake', // PW-04: what the grown-up told the parent wizard about this child
    ];

    protected $hidden = [
        'password',
        'child_password_enc',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'phone_verified_at' => 'datetime',
            'email_verification_code_expires_at' => 'datetime',
            'password' => 'hashed',
            'child_password_enc' => 'encrypted', // recoverable copy of a child's generated password (guardian reveal/reset)
            'onboarding_completed_at' => 'datetime', // Slice 1
            'welcomed_at' => 'datetime', // TR-01: first welcome + joining bonus
            'world_revealed_at' => 'datetime', // OV-06
            'pending_since' => 'datetime', // CS-01
            'guardian_reconciled_at' => 'datetime', // RR-04 reconciliation decision
            'paused_at' => 'datetime', // Pause/resume
            'age_attested_at' => 'datetime',
            'terms_accepted_at' => 'datetime',
            'known_weak_areas' => 'array',
            'learning_profile' => 'array',
            'weekly_module_cap_override' => 'integer',
            'push_opt_out' => 'boolean', // PN-03
            'class_push_opt_out' => 'boolean', // CL-03
            'leaderboard_opt_out' => 'boolean', // XP-13
            'crew_chat_opt_out' => 'boolean', // CW-04
            'seen_guides' => 'array',
            'guardian_intake' => 'array', // PW-04
            'first_bill_at' => 'datetime',
            'is_test' => 'boolean',
        ];
    }

    /**
     * Real (non-synthetic) accounts only — use in analytics/reporting so QA and
     * agent activity never pollutes real family metrics.
     */
    public function scopeReal(Builder $query): Builder
    {
        return $query->where('is_test', false);
    }

    /**
     * TD-12 — children a teacher should see in her class: real accounts, not paused by their
     * grown-up and not still waiting for a grown-up to confirm a self sign-up. Today, Live class,
     * the Gradebook and class cancellations all count through this one rule.
     */
    public function scopeInClass(Builder $query): Builder
    {
        return $query->where('is_test', false)
            ->whereNull('paused_at')
            ->whereNull('pending_since');
    }

    /**
     * Send the verification email with a fresh code alongside the signed link.
     * Fired by the Registered event and by "resend" requests.
     */
    public function sendEmailVerificationNotification(): void
    {
        $code = $this->generateEmailVerificationCode();
        $this->notify(new VerifyEmailWithCode($code));
    }

    public function hasVerifiedPhone(): bool
    {
        return $this->phone_verified_at !== null;
    }

    public function markPhoneAsVerified(): bool
    {
        return $this->forceFill(['phone_verified_at' => now()])->save();
    }

    /**
     * A phone is on file, verification is switched on, and it is not yet
     * confirmed. When phone verification is off (the free launch default) this
     * is always false — the number is captured but never gates onboarding.
     */
    public function needsPhoneVerification(): bool
    {
        return config('services.phone_verification.enabled')
            && $this->phone !== null
            && ! $this->hasVerifiedPhone();
    }

    /**
     * Email confirmed and no outstanding phone verification — the gate into
     * onboarding. Accounts with no phone on file (pre-existing) are not held for
     * a phone step.
     */
    public function isFullyVerified(): bool
    {
        return $this->hasVerifiedEmail() && ! $this->needsPhoneVerification();
    }

    /**
     * Generate a fresh 6-digit email verification code, store it hashed with a
     * short expiry, and return the plaintext to send. The companion to Breeze's
     * signed link — either verifies the email.
     */
    public function generateEmailVerificationCode(int $ttlMinutes = 30): string
    {
        $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        $this->forceFill([
            'email_verification_code' => Hash::make($code),
            'email_verification_code_expires_at' => now()->addMinutes($ttlMinutes),
        ])->save();

        return $code;
    }

    /**
     * Verify a submitted email code. On success, marks the email verified and
     * clears the stored code. Returns false when missing, expired, or wrong.
     */
    public function verifyEmailCode(string $code): bool
    {
        if ($this->email_verification_code === null
            || $this->email_verification_code_expires_at === null
            || $this->email_verification_code_expires_at->isPast()) {
            return false;
        }

        if (! Hash::check($code, $this->email_verification_code)) {
            return false;
        }

        $this->forceFill([
            'email_verification_code' => null,
            'email_verification_code_expires_at' => null,
        ])->save();

        if (! $this->hasVerifiedEmail()) {
            $this->markEmailAsVerified();
            event(new Verified($this));
        }

        return true;
    }

    /** Has this student already been welcomed aboard (welcome + joining bonus)? (TR-01) */
    /** OV-01: the name Smooth calls the child: the one they chose, else their first name. */
    public function displayName(): string
    {
        return $this->preferred_name ?: Str::before(trim($this->name).' ', ' ');
    }

    /**
     * #19: where a guardian goes once verified — the dashboard when a child is already added
     * (FR-08 lets the first child come before verification), else on to adding one.
     */
    public function homeAfterVerification(): string
    {
        return $this->students()->exists() ? route('guardian.dashboard') : route('parent.onboard');
    }

    /**
     * #13: a readable stand-in name from an email, used until the parent gives their own:
     * "funnel.parent+1797@x.com" → "Funnel Parent".
     */
    public static function nameFromEmail(string $email): string
    {
        $local = Str::before(Str::before($email, '@'), '+');
        $name = Str::title(trim(preg_replace('/[._\-\d]+/', ' ', $local) ?? ''));

        return $name !== '' ? $name : $local;
    }

    /** True while the guardian's name is still the stand-in made from their email at sign-up. */
    public function hasPlaceholderName(): bool
    {
        return $this->name === self::nameFromEmail($this->email)
            || $this->name === Str::before($this->email, '@');
    }

    /** CS-05: a self-signed-up child has full use of the app, live classes included, for this many days before confirmation. */
    public const PENDING_GRACE_DAYS = 10;

    /** CS-09: an unconfirmed child account is deleted after this many days. */
    public const PENDING_DELETE_DAYS = 365;

    /** CS-01: a self-signed-up child whose grown-up has not confirmed yet. */
    public function isPendingConfirmation(): bool
    {
        return $this->pending_since !== null;
    }

    /** CS-21: from this day of the free days (day 1 = sign-up day), a child without a grown-up's email is held until they add it. */
    public const GROWNUP_EMAIL_HOLD_DAY = 3;

    /** CS-19: a self-signed-up child who chose to add their grown-up's email later. */
    public function needsGrownUpEmail(): bool
    {
        return $this->isStudent() && $this->isPendingConfirmation() && blank($this->guardian_email);
    }

    /** CS-21: day 3 onwards without the grown-up's email — the child must add it to carry on. */
    public function mustAddGrownUpEmail(): bool
    {
        return $this->needsGrownUpEmail()
            && $this->pending_since->copy()->startOfDay()->diffInDays(now()->startOfDay()) >= self::GROWNUP_EMAIL_HOLD_DAY - 1;
    }

    /** CS-08: pending past the grace period — suspended until the grown-up confirms. */
    public function isSuspendedPendingConfirmation(): bool
    {
        return $this->isPendingConfirmation()
            && $this->pending_since->lte(now()->subDays(self::PENDING_GRACE_DAYS));
    }

    public function hasBeenWelcomed(): bool
    {
        return $this->welcomed_at !== null;
    }

    /** Has this student already dismissed the named Smooth guide? (SG-02) */
    public function hasSeenGuide(string $key): bool
    {
        return in_array($key, $this->seen_guides ?? [], true);
    }

    /** Remember that this student has dismissed the named Smooth guide. (SG-01/02) */
    public function markGuideSeen(string $key): void
    {
        $seen = $this->seen_guides ?? [];
        if (! in_array($key, $seen, true)) {
            $seen[] = $key;
            $this->seen_guides = $seen;
            $this->save();
        }
    }

    // A student belongs to a guardian (column stays parent_id for now).
    public function parent(): BelongsTo
    {
        return $this->belongsTo(User::class, 'parent_id');
    }

    // Alias reading better against the spec's "guardian" vocabulary.
    public function guardian(): BelongsTo
    {
        return $this->belongsTo(User::class, 'parent_id');
    }

    // A guardian has many students.
    public function students(): HasMany
    {
        return $this->hasMany(User::class, 'parent_id');
    }

    // A guardian's billing history.
    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class);
    }

    // Registered push tokens across this user's devices (PN-01).
    public function deviceTokens(): HasMany
    {
        return $this->hasMany(DeviceToken::class);
    }

    /**
     * Whether a standard (non-critical) push should be held back right now because the
     * user opted out or it is inside their quiet hours. Critical pushes ignore this (PN-03/PN-07).
     */
    public function suppressesStandardPush(?CarbonInterface $at = null): bool
    {
        if ($this->push_opt_out) {
            return true;
        }

        return $this->isWithinQuietHours($at ?? now());
    }

    /**
     * True when the given moment falls inside the user's quiet-hours window, handling a
     * window that wraps past midnight (e.g. 20:45–07:00).
     */
    public function isWithinQuietHours(CarbonInterface $at): bool
    {
        if (empty($this->quiet_hours_start) || empty($this->quiet_hours_end)) {
            return false;
        }

        $now = $at->format('H:i');
        $start = $this->quiet_hours_start;
        $end = $this->quiet_hours_end;

        if ($start <= $end) {
            return $now >= $start && $now < $end;
        }

        // Wraps midnight: inside if after start OR before end.
        return $now >= $start || $now < $end;
    }

    /**
     * The account that carries billing for this user — a student's guardian pays for
     * them, so a child's plan access follows their parent. Guardians answer for themselves.
     */
    public function billingAccount(): self
    {
        if ($this->role === 'student' && $this->parent_id !== null) {
            return $this->relationLoaded('parent')
                ? ($this->parent ?? $this)
                : ($this->parent()->first() ?? $this);
        }

        return $this;
    }

    /**
     * Whether this user's billing account unlocks the full product.
     *
     * The product is now a single paid tuition offer: there is no free tier and no trial,
     * so every account is a full-access (enrolled) family. Retained as a stable predicate
     * for the surfaces that used to gate, which now always pass.
     */
    public function hasPaidAccess(): bool
    {
        return true;
    }

    /** Legacy predicate — no free tier exists, so no user is ever limited. */
    public function onFreePlan(): bool
    {
        return false;
    }

    // A guardian's co-parents (the other parent(s) invited to the family).
    public function coParents(): HasMany
    {
        return $this->hasMany(CoParent::class, 'guardian_id');
    }

    public function progress(): HasMany
    {
        return $this->hasMany(StudentProgress::class, 'student_id');
    }

    public function weeklyTargets(): HasMany
    {
        return $this->hasMany(WeeklyTarget::class, 'student_id');
    }

    /** PW-01: the grown-up's own profile (relationship, updates, wizard progress). */
    public function guardianProfile(): HasOne
    {
        return $this->hasOne(GuardianProfile::class);
    }

    /**
     * PW-02: a guardian who started the parent wizard but hasn't finished its required screens (name,
     * who they are, a child's first name and Standard) goes back to it; so does a brand-new guardian
     * with no child yet. Parents who had a child before the wizard existed are never forced — they
     * get the short catch-up from Home (PW-09).
     */
    public function needsParentOnboarding(): bool
    {
        if (! $this->isGuardian()) {
            return false;
        }

        $profile = $this->guardianProfile;

        return $profile !== null ? $profile->onboarded_at === null : ! $this->students()->exists();
    }

    public function studentJourney(): HasOne
    {
        return $this->hasOne(StudentJourney::class, 'student_id');
    }

    // Slice 1: a student has many diagnostic sessions.
    public function diagnosticSessions(): HasMany
    {
        return $this->hasMany(DiagnosticSession::class, 'student_id');
    }

    public function isStudent(): bool
    {
        return $this->role === 'student';
    }

    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    public function canAccessPanel(Panel $panel): bool
    {
        return $this->isAdmin();
    }

    /**
     * Spec vocabulary is "guardian", never "parent". We accept the legacy
     * 'parent' role value during transition so existing seeded users still
     * resolve; new accounts should be created with role 'guardian'.
     */
    public function isGuardian(): bool
    {
        return in_array($this->role, ['guardian', 'parent'], true);
    }

    /** @deprecated use isGuardian() — kept so existing callers don't break. */
    public function isParent(): bool
    {
        return $this->isGuardian();
    }

    // Slice 1: has this student finished onboarding (diagnostic + reveal)?
    public function hasCompletedOnboarding(): bool
    {
        return $this->onboarding_completed_at !== null;
    }

    /** Whether this student is currently paused by her guardian. */
    public function isPaused(): bool
    {
        return $this->paused_at !== null;
    }
}

<?php

namespace App\Livewire;

use App\Models\GuardianProfile;
use App\Services\Guardian\ChildContext;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password as PasswordBroker;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Validate;
use Livewire\Component;

/**
 * Your account, under Family (PH-05, PU-04): how the parent hears from us (PU-10), their profile,
 * password, an honest billing summary, and account deletion (GA-01..06). Pause and retake moved to the
 * child's Progress.
 */
class GuardianAccount extends Component
{
    #[Validate('required|string|max:255')]
    public string $name = '';

    #[Validate('required|string|lowercase|email|max:255')]
    public string $email = '';

    #[Validate('nullable|string|regex:/^\+[1-9]\d{7,14}$/')]
    public string $phone = '';

    public string $current_password = '';

    public string $password = '';

    public string $password_confirmation = '';

    public string $delete_password = '';

    /** PH-05: parents who signed up with Google confirm a deletion by typing DELETE. */
    public string $delete_confirm = '';

    public ?string $flash = null;

    /** @var array<int, string> PU-10: how the parent wants updates. */
    public array $channels = ['email'];

    public string $frequency = GuardianProfile::DIGEST_DEFAULT;

    public string $quietStart = '';

    public string $quietEnd = '';

    public function mount(): void
    {
        $user = Auth::user();
        $this->name = $user->name;
        $this->email = $user->email;
        $this->phone = $user->phone ?? '';
        // H2: start from what the parent has now, so saving with no change changes nothing.
        $this->channels = array_values(array_intersect(GuardianProfile::currentChannels($user), array_keys(GuardianProfile::offeredChannels())));
        $this->frequency = $user->guardianProfile?->frequency() ?? GuardianProfile::DIGEST_DEFAULT;
        $this->quietStart = (string) $user->quiet_hours_start;
        $this->quietEnd = (string) $user->quiet_hours_end;
    }

    public function toggleChannel(string $channel): void
    {
        if (array_key_exists($channel, GuardianProfile::offeredChannels())) {
            $this->channels = in_array($channel, $this->channels, true)
                ? array_values(array_diff($this->channels, [$channel]))
                : [...$this->channels, $channel];
        }
    }

    /** PU-10: save the channels, cadence and quiet hours the guardian notifications follow. */
    public function saveUpdates(): void
    {
        $this->validate([
            'channels' => ['array', 'min:1'],
            'channels.*' => [Rule::in(array_keys(GuardianProfile::offeredChannels()))],
            'frequency' => ['required', Rule::in(array_keys(GuardianProfile::DIGEST_FREQUENCIES))],
            'quietStart' => ['nullable', 'required_with:quietEnd', 'date_format:H:i'],
            'quietEnd' => ['nullable', 'required_with:quietStart', 'date_format:H:i'],
        ], ['channels.min' => 'Pick at least one way to hear from us.']);

        $user = Auth::user();
        $user->forceFill([
            'quiet_hours_start' => $this->quietStart !== '' ? $this->quietStart : null,
            'quiet_hours_end' => $this->quietEnd !== '' ? $this->quietEnd : null,
            'push_opt_out' => ! in_array('push', $this->channels, true),
        ])->save();

        $profile = $user->guardianProfile()->firstOrCreate([], ['answered' => ['catchup'], 'onboarded_at' => now()]);
        $profile->update_channels = array_values($this->channels);
        $profile->digest_frequency = $this->frequency;
        $profile->markAnswered('updates');
        $profile->save();

        $this->flash = 'Updates saved.';
    }

    /**
     * Update the guardian's profile. Changing the email address re-triggers email
     * verification so the new address is confirmed.
     */
    public function updateProfile(): void
    {
        $user = Auth::user();

        // Audit r2 N13: the placeholder "+1 868 555 1234" saves — spaces, dashes and brackets are dropped.
        $this->phone = (string) preg_replace('/[\s\-().]/', '', $this->phone);

        $validated = $this->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:users,email,'.$user->id],
            // PH-05: the phone is optional everywhere (the setup wizard says so too).
            'phone' => ['nullable', 'string', 'regex:/^\+[1-9]\d{7,14}$/'],
        ], [
            'phone.regex' => 'Enter the phone number in full international format, e.g. +18685551234.',
        ]);

        $emailChanged = $validated['email'] !== $user->email;

        $validated['phone'] = ($validated['phone'] ?? '') !== '' ? $validated['phone'] : null;
        $user->fill($validated);

        if ($emailChanged) {
            $user->email_verified_at = null;
        }

        $user->save();

        if ($emailChanged) {
            $user->sendEmailVerificationNotification();
            $this->flash = 'Profile saved. Confirm your new email — we just sent a link.';

            return;
        }

        $this->flash = 'Profile saved.';
    }

    /**
     * Change the guardian's password after confirming the current one.
     */
    public function updatePassword(): void
    {
        $validated = $this->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'confirmed', Password::defaults()],
        ], [
            'current_password.current_password' => 'That does not match your current password.',
        ]);

        Auth::user()->update(['password' => Hash::make($validated['password'])]);

        $this->reset('current_password', 'password', 'password_confirmation');
        $this->flash = 'Password updated.';
    }

    /**
     * PH-05 — a parent who signed up with Google never chose a password. Email them a link to set
     * one (the standard reset flow), rather than asking for a current password they don't have.
     */
    public function sendPasswordLink(): void
    {
        PasswordBroker::sendResetLink(['email' => Auth::user()->email]);

        $this->flash = 'We emailed you a link to set a password. It works for 60 minutes.';
    }

    /**
     * Permanently delete the account. Email sign-ups re-enter their password; Google sign-ups, who
     * never set one, type DELETE instead.
     */
    public function deleteAccount(): RedirectResponse|Redirector|null
    {
        if (Auth::user()->social_provider !== null) {
            if (trim($this->delete_confirm) !== 'DELETE') {
                $this->addError('delete_confirm', 'Type DELETE in capitals to confirm.');

                return null;
            }
        } else {
            $this->validate([
                'delete_password' => ['required', 'current_password'],
            ], [
                'delete_password.current_password' => 'That does not match your current password.',
            ]);
        }

        $user = Auth::user();

        Auth::logout();

        // Remove every linked child, then the guardian herself.
        $user->students()->delete();
        $user->delete();

        session()->invalidate();
        session()->regenerateToken();

        return redirect('/');
    }

    #[Layout('layouts.guardian')]
    public function render()
    {
        $user = Auth::user();

        $invoices = $user->invoices()->latest('issued_at')->get();

        $children = $user->students()->orderBy('name')->get(['id', 'name']);

        return view('livewire.guardian-account', [
            'user' => $user,
            'childId' => app(ChildContext::class)->current($user)?->id,
            'childNames' => $children->map(fn ($child): string => explode(' ', trim($child->name))[0])->all(),
            'invoices' => $invoices,
            'isSocial' => $user->social_provider !== null,
            'billing' => $this->billing($user, $invoices),
        ]);
    }

    /**
     * PH-05 — the billing summary, read from the account rather than hard-coded: the real plan, and a
     * status that says what has actually happened (no bills yet, next bill, last bill and its state).
     *
     * @return array{plan: string, status: string, tone: string, next: ?string, method: string}
     */
    private function billing($user, $invoices): array
    {
        $latest = $invoices->first();
        $first = $user->first_bill_at;

        $status = match (true) {
            $latest !== null => 'Last bill '.ucfirst((string) $latest->status),
            $first !== null && $first->isFuture() => 'No bills yet',
            default => 'Billing has not started',
        };

        return [
            'plan' => match ($user->plan) {
                'premium', 'paid', 'enrolled' => 'Full programme',
                default => 'No paid plan yet',
            },
            'status' => $status,
            'tone' => $latest?->status === 'paid' ? 'good' : ($latest?->status === 'due' ? 'warn' : ''),
            'next' => $first !== null && $first->isFuture() ? $first->format('j M Y') : null,
            'method' => 'Paid by invoice, billed monthly by our team — no card is stored here',
        ];
    }
}

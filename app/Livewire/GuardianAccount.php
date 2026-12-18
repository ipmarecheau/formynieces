<?php

namespace App\Livewire;

use App\Services\Guardian\ChildContext;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password as PasswordBroker;
use Illuminate\Validation\Rules\Password;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Validate;
use Livewire\Component;

/**
 * Settings (PH-05): the chosen child's learning controls, links to children and logins, then the
 * parent's own profile, password, an honest billing summary, and account deletion (GA-01..06).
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

    public function mount(): void
    {
        $user = Auth::user();
        $this->name = $user->name;
        $this->email = $user->email;
        $this->phone = $user->phone ?? '';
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

<?php

namespace App\Livewire;

use App\Models\GuardianProfile;
use App\Models\User;
use App\Notifications\CoParentInvitation;
use App\Services\Pacing\AdventureMapBuilder;
use App\Services\Pacing\ExamDateResolver;
use App\Support\VoyageIslands;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Attributes\Url;
use Livewire\Component;

/**
 * The Family tab (GF-01..06, PU-04): each child's details (essential fields plus optional metadata —
 * birth year, current school), the other parent, and links to the parent's own account — profile,
 * updates and billing — which used to sit under Settings.
 */
class GuardianFamily extends Component
{
    /**
     * Editable per-child fields, keyed by student id.
     *
     * @var array<int, array{name: string, birth_year: ?string, current_school: ?string, target_sea_year: ?string}>
     */
    public array $children = [];

    public string $coName = '';

    public string $coEmail = '';

    public string $coRelationship = '';

    public ?string $flash = null;

    /** Fix pass: the child being edited — a bottom sheet; deep-linkable as ?edit={id} (Home's "Set the SEA year"). */
    #[Url(as: 'edit')]
    public ?int $editing = null;

    /** Polish pass: a ?edit= deep link (Home's "Set the SEA year") opens the sheet on the SEA year field. */
    public bool $focusSeaYear = false;

    /** Fix pass: the "invite the other parent" sheet. */
    public bool $inviting = false;

    public function edit(int $childId): void
    {
        $this->focusSeaYear = false;
        $this->editing = Auth::user()->students()->whereKey($childId)->exists() ? $childId : null;
    }

    public function invite(): void
    {
        $this->inviting = true;
    }

    public function closeSheet(): void
    {
        $this->focusSeaYear = false;
        $this->editing = null;
        $this->inviting = false;
        $this->resetValidation();
    }

    public function mount(): void
    {
        foreach (Auth::user()->students()->orderBy('name')->get() as $child) {
            $this->children[$child->id] = [
                'name' => $child->name,
                'birth_year' => $child->birth_year ? (string) $child->birth_year : '',
                'current_school' => $child->current_school ?? '',
                'target_sea_year' => $child->target_sea_year ? (string) $child->target_sea_year : '',
            ];
        }

        $this->focusSeaYear = $this->editing !== null && isset($this->children[$this->editing]);
    }

    /**
     * Save one child's details. Only the name is mandatory; the rest is optional
     * metadata a guardian can fill in over time.
     */
    public function saveChild(int $childId): void
    {
        $child = Auth::user()->students()->findOrFail($childId);

        $validated = $this->validate([
            "children.{$childId}.name" => ['required', 'string', 'max:255'],
            "children.{$childId}.birth_year" => ['nullable', 'integer', 'min:2005', 'max:'.now()->year],
            "children.{$childId}.current_school" => ['nullable', 'string', 'max:255'],
            "children.{$childId}.target_sea_year" => ['nullable', 'integer', 'min:2025', 'max:2035'],
        ]);

        $data = $validated['children'][$childId];

        $child->update([
            'name' => $data['name'],
            'birth_year' => $data['birth_year'] !== '' ? $data['birth_year'] : null,
            'current_school' => $data['current_school'] !== '' ? $data['current_school'] : null,
            'target_sea_year' => $data['target_sea_year'] !== '' ? $data['target_sea_year'] : null,
        ]);

        // PH-04: a new SEA year moves the plan's deadline with it, so a passed exam date never lingers.
        $journey = $child->studentJourney;
        if ($journey !== null && $child->target_sea_year !== null) {
            $journey->update(['exam_date' => app(ExamDateResolver::class)->resolve((int) $child->target_sea_year)->toDateString()]);
        }

        $this->editing = null;
        $this->flash = "{$child->name}'s details saved.";
    }

    /**
     * Invite the other parent. Name and email are essential; the relationship is
     * optional. An invitation email is sent so they can join with that address.
     */
    public function addCoParent(): void
    {
        $guardian = Auth::user();

        // Only one other parent/guardian may be added.
        if ($guardian->coParents()->exists()) {
            $this->addError('coEmail', 'You can add only one other parent. Remove the current one first.');

            return;
        }

        $validated = $this->validate([
            'coName' => ['required', 'string', 'max:255'],
            'coEmail' => ['required', 'email', 'max:255'],
            // PW-01: the same vocabulary as the guardian's own profile (older free text stays readable).
            'coRelationship' => ['nullable', 'string', Rule::in(array_keys(GuardianProfile::RELATIONSHIPS))],
        ]);

        $coParent = $guardian->coParents()->create([
            'name' => $validated['coName'],
            'email' => $validated['coEmail'],
            'relationship' => $validated['coRelationship'] ?: null,
            'status' => 'invited',
            'invited_at' => now(),
        ]);

        Notification::route('mail', $coParent->email)
            ->notify(new CoParentInvitation($guardian, $coParent->name));

        $this->reset('coName', 'coEmail', 'coRelationship', 'inviting');
        $this->flash = "Invitation sent to {$coParent->name}.";
    }

    public function removeCoParent(int $coParentId): void
    {
        Auth::user()->coParents()->whereKey($coParentId)->delete();
        $this->flash = 'Co-parent removed.';
    }

    #[Layout('layouts.guardian')]
    public function render()
    {
        $guardian = Auth::user();

        $students = $guardian->students()->orderBy('name')->get();
        if ($this->editing !== null && ! $students->contains('id', $this->editing)) {
            $this->editing = null;
        }

        return view('livewire.guardian-family', [
            'guardian' => $guardian,
            'students' => $students,
            'cards' => $students->mapWithKeys(fn (User $child): array => [$child->id => $this->card($child)])->all(),
            'coParent' => $guardian->coParents()->latest()->first(),
        ]);
    }

    /**
     * A child's card: islands conquered of 13 for the ring, the Standard and SEA year chips.
     *
     * @return array{conquered: int, total: int, standard: ?int, sea: ?int}
     */
    private function card(User $child): array
    {
        $islands = $child->studentJourney !== null ? app(AdventureMapBuilder::class)->buildVoyage($child) : [];

        return [
            'conquered' => collect($islands)->where('state', 'mastered')->count(),
            'total' => VoyageIslands::COUNT,
            'standard' => isset($child->guardian_intake['standard']) ? (int) $child->guardian_intake['standard'] : null,
            'sea' => $child->target_sea_year ? (int) $child->target_sea_year : null,
        ];
    }
}

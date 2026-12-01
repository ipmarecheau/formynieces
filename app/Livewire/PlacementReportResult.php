<?php

namespace App\Livewire;

use App\Models\Lead;
use App\Services\Funnel\AdminNotifier;
use Livewire\Component;

/**
 * The finished placement report shown on-screen (LG-04): the readiness band, the three
 * weakest strands and the one next step, a shareable "SEA-Ready" card the parent can
 * share themselves (LG-06), and the call to action — enquire about enrolling. There is
 * no free trial: the parent registers interest and the team follows up to enrol them.
 */
class PlacementReportResult extends Component
{
    public int $leadId;

    public bool $weeklyOptIn = false;

    public function mount(int $leadId): void
    {
        $this->leadId = $leadId;
        $this->weeklyOptIn = (bool) ($this->lead?->weekly_opt_in ?? false);
    }

    /** Opt into / out of the weekly SEA Question nurture email (LG-10). */
    public function updatedWeeklyOptIn(bool $value): void
    {
        $this->lead?->update(['weekly_opt_in' => $value]);
    }

    public function getLeadProperty(): ?Lead
    {
        return Lead::find($this->leadId);
    }

    /** Register the parent's interest in enrolling and alert the team to follow up (LG-07). */
    public function claimTrial(AdminNotifier $notifier)
    {
        $lead = $this->lead;

        if ($lead === null) {
            return null;
        }

        if ($lead->converted_at === null) {
            $lead->forceFill(['converted_at' => now()])->save();
            $notifier->leadConverted($lead);
        }

        session()->flash('trial_started', "Thanks — we've noted your interest and the SmoothSeas team will reach out to {$lead->email} to get {$lead->child_name} enrolled.");

        return $this->redirect(route('contact'), navigate: true);
    }

    public function render()
    {
        return view('livewire.placement-report-result', ['lead' => $this->lead]);
    }
}

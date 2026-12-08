<div class="pr-root">
    <style>
        .pr-perks { list-style: none; display: grid; gap: 8px; margin-bottom: 20px; }
        .pr-perks li { padding-left: 28px; position: relative; font-weight: 600; }
        .pr-perks li::before { content: '✓'; position: absolute; left: 0; top: 1px; width: 20px; height: 20px; border-radius: 50%;
            display: grid; place-items: center; background: var(--teal-soft); color: var(--teal-deep); font-size: .75rem; font-weight: 800; }
        .pr-syllabus { margin-top: 14px; }
        .pr-hero h1 em { font-style: normal; background: linear-gradient(90deg, #ffd25e, var(--gold)); -webkit-background-clip: text; background-clip: text; color: transparent; }
    </style>

    @if ($phase === 'capture')
        <section class="ui-hero pr-hero">
            <div class="ui-wrap ui-narrow">
                <span class="ui-eyebrow">Free · for SEA 2027 families</span>
                <h1>Will your child make their <em>first-choice school</em>?</h1>
                <p class="ui-lede">Take a free SEA mock and get a personalised <strong>first-choice placement report</strong> — where they stand, the three strands to fix first, and the one next step. Built for the T&amp;T SEA syllabus.</p>
                <span class="ui-chip pr-syllabus">🇹🇹 Built for the T&amp;T SEA syllabus</span>
            </div>
        </section>

        <section class="ui-band"><div class="ui-wrap ui-narrow">
        <div class="ui-card ui-lift">
            <ul class="pr-perks">
                <li>A short, AI-graded SEA mock</li>
                <li>Your child's projected first-choice readiness</li>
                <li>Their 3 weakest strands + the one next step</li>
                <li>Emailed to you — and on WhatsApp if you like</li>
            </ul>

            <form wire:submit="beginMock">
                <div class="ui-field">
                    <label class="ui-label" for="pr-email">Your email</label>
                    <input class="ui-input" id="pr-email" type="email" wire:model="email" placeholder="you@example.com" autocomplete="email">
                    @error('email') <p class="ui-error">{{ $message }}</p> @enderror
                </div>
                <div class="ui-field">
                    <label class="ui-label" for="pr-level">Your child's class</label>
                    <select class="ui-input" id="pr-level" wire:model="childLevel">
                        <option value="">Choose a class…</option>
                        <option value="Standard 3">Standard 3</option>
                        <option value="Standard 4">Standard 4</option>
                        <option value="Standard 5">Standard 5</option>
                        <option value="Not sure yet">Not sure yet</option>
                    </select>
                    @error('childLevel') <p class="ui-error">{{ $message }}</p> @enderror
                </div>
                <div class="ui-field">
                    <label class="ui-label" for="pr-wa">WhatsApp number <span class="opt">(optional — we'll send the report there too)</span></label>
                    <input class="ui-input" id="pr-wa" type="tel" wire:model="whatsapp" placeholder="+1 868 …" autocomplete="tel">
                    @error('whatsapp') <p class="ui-error">{{ $message }}</p> @enderror
                </div>
                <div class="ui-actions"><button type="submit" class="ui-btn ui-btn--primary" style="width:100%">Start the free mock →</button></div>
            </form>
            <p class="ui-help">No card. No spam. Your child's report is ready in minutes.</p>
        </div>
        <p class="ui-help">Ready to start properly? <a href="{{ route('register') }}"><strong>Create your account</strong></a> — your child can begin today.</p>
        </div></section>

    @elseif ($phase === 'mock')
        <section class="ui-hero">
            <div class="ui-wrap ui-narrow">
                <span class="ui-eyebrow">Step 2 of 3 · the mock</span>
                <h1>Let's see where they stand.</h1>
                <p class="ui-lede">A short, timed SEA mock. Answer honestly — this is what powers the placement report.</p>
            </div>
        </section>
        <section class="ui-band"><div class="ui-wrap ui-narrow">
            <div class="ui-card ui-lift">
                @livewire('placement-mock', ['leadId' => $leadId], key('mock-'.$leadId))
            </div>
        </div></section>

    @elseif ($phase === 'report')
        <section class="ui-hero">
            <div class="ui-wrap ui-narrow">
                <span class="ui-eyebrow">Step 3 of 3 · your report</span>
                <h1>Here's where your child stands.</h1>
            </div>
        </section>
        <section class="ui-band"><div class="ui-wrap ui-narrow">
            <div class="ui-card ui-lift">
                @livewire('placement-report-result', ['leadId' => $leadId], key('report-'.$leadId))
            </div>
        </div></section>
    @endif
</div>

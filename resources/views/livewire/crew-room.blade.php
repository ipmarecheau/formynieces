{{-- CR-02..05 + XP-11..13 — the child's crew, crew chat and this week's boards. Phone-first. --}}
<div class="hw" wire:poll.6s>
    <livewire:smooth-guide guide="crew" :fab="false" :chat="false" wire:key="guide-crew" />
    <style>
        .hw { max-width: 640px; margin: 0 auto; padding: 16px 14px 60px; font-family: 'Nunito', system-ui, sans-serif; color: #0b1b24; }
        .hw h1 { font-size: 1.5rem; font-weight: 900; margin: 4px 0 14px; color: #fff; }
        .hw-back { display: inline-flex; align-items: center; min-height: 44px; color: #7fd3dd; font-weight: 800; text-decoration: none; }
        .hw-card { background: #fff; border-radius: 18px; padding: 16px; margin-bottom: 12px; box-shadow: 0 8px 24px -16px rgba(7,29,39,.45); }
        .hw-card h2 { font-size: 1.05rem; font-weight: 900; margin: 0 0 8px; }
        .hw-muted { color: #56697a; font-size: .92rem; }
        .cr-xp { display: flex; gap: 10px; }
        .cr-xp div { flex: 1; background: #e3f3f5; border-radius: 14px; padding: 10px 12px; }
        .cr-xp b { display: block; font-size: 1.5rem; color: #086773; }
        .cr-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .cr-chips span { background: #f3efe6; border-radius: 99px; padding: 5px 10px; font-weight: 700; font-size: .9rem; }
        .cr-chat { display: grid; gap: 8px; max-height: 340px; overflow-y: auto; margin-bottom: 10px; }
        .cr-msg { background: #f7f5f0; border-radius: 12px; padding: 8px 10px; }
        .cr-msg.me { background: #e3f3f5; }
        .cr-msg b { font-size: .82rem; color: #086773; }
        .cr-form { display: flex; gap: 8px; }
        .cr-form input { flex: 1; min-height: 46px; border: 2px solid #e6e1d7; border-radius: 12px; padding: 0 12px; font: inherit; }
        .cr-form button { min-height: 46px; border: 0; border-radius: 12px; padding: 0 16px; background: #0d8796; color: #fff; font-weight: 800; }
        .cr-board { width: 100%; border-collapse: collapse; }
        .cr-board td { padding: 6px 4px; border-top: 1px solid #f0ece3; }
        .cr-board tr.me td { font-weight: 900; color: #086773; }
        .cr-board td:last-child { text-align: right; }
    </style>

    <a class="hw-back" href="{{ route('student.voyage') }}">← Back to the Voyage</a>
    <h1>{{ $crew ? 'The '.$crew->name : 'My crew' }}</h1>

    <div class="hw-card">
        <div class="cr-xp">
            <div><span class="hw-muted">This week</span><b>{{ $weeklyXp }} XP</b></div>
            <div><span class="hw-muted">All time</span><b>{{ $lifetimeXp }} XP</b></div>
        </div>
        <p class="hw-muted" style="margin-top:8px;">You earn XP for learning before class, coming to class, answering, mastering topics, homework and exam drills. It never goes down.</p>
    </div>

    @if ($crew)
        <div class="hw-card">
            <h2>Your crew</h2>
            <div class="cr-chips">@foreach ($members as $member)<span>{{ explode(' ', trim($member->name))[0] }}</span>@endforeach</div>
        </div>

        <div class="hw-card">
            <h2>Crew chat</h2>
            @if ($closedReason)
                <p class="hw-muted">{{ $closedReason }}</p>
            @endif
            @unless (auth()->user()->crew_chat_opt_out)
                <div class="cr-chat">
                    @forelse ($messages as $msg)
                        <div class="cr-msg {{ $msg->student_id === auth()->id() ? 'me' : '' }}" wire:key="m-{{ $msg->id }}">
                            <b>{{ explode(' ', trim($msg->student->name))[0] }}</b>
                            <div>{{ $msg->body }}</div>
                        </div>
                    @empty
                        <p class="hw-muted">No messages yet. Say hello to your crew!</p>
                    @endforelse
                </div>
                @unless ($closedReason)
                    <form class="cr-form" wire:submit="send">
                        <input type="text" wire:model="message" maxlength="300" placeholder="Message your crew" aria-label="Message your crew">
                        <button type="submit">Send</button>
                    </form>
                @endunless
                @if ($notice)
                    <p class="hw-muted" style="margin-top:8px;">{{ $notice }}</p>
                @endif
                <p class="hw-muted" style="margin-top:8px;">Your teacher can see crew chat. Be kind, and keep links and phone numbers out.</p>
            @endunless
        </div>
    @else
        <div class="hw-card"><p class="hw-muted">Your teacher hasn't put you in a crew yet.</p></div>
    @endif

    @if ($showBoards)
        <div class="hw-card">
            <h2>This week's board</h2>
            <table class="cr-board">
                @foreach ($individual as $row)
                    <tr class="{{ $row['me'] ? 'me' : '' }}"><td>{{ $row['rank'] }}.</td><td>{{ $row['name'] }}{{ $row['me'] ? ' (you)' : '' }}</td><td>{{ $row['xp'] }} XP</td></tr>
                @endforeach
            </table>
            <p class="hw-muted" style="margin-top:8px;">Everyone starts again on Monday.</p>
        </div>
        @if ($crewBoard->isNotEmpty())
            <div class="hw-card">
                <h2>Crew board</h2>
                <table class="cr-board">
                    @foreach ($crewBoard as $row)
                        <tr class="{{ $row['mine'] ? 'me' : '' }}"><td>{{ $row['rank'] }}.</td><td>The {{ $row['name'] }}</td><td>{{ $row['xp'] }} XP</td></tr>
                    @endforeach
                </table>
                <p class="hw-muted" style="margin-top:8px;">A crew's score is its members' average.</p>
            </div>
        @endif
    @endif
</div>

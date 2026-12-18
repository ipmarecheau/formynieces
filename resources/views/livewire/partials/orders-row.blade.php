{{-- One row of Captain's Orders (CO-22 / CO-24 / CO-26 / CO-28 / CO-31).
     $row: key, kind, label, detail, subject, hint, state (todo|started|done|info), url, verb.
     Optional: quiet (a soft text-link button), pill (show the verb as a pill when there is no url).
     The whole row is the button (the link's ::after stretches over it). --}}
@php
    $stateText = match ($row['state']) { 'done' => 'Done', 'started' => 'Started', 'info' => '', default => 'To do' };
    $subjectChip = $row['subject'] ? '<span class="co-subject '.($row['subject'] === 'English' ? 'is-english' : '').'">'.e($row['subject']).'</span>' : '';
@endphp
<li class="co-duty is-{{ $row['state'] }}" data-order="{{ $row['key'] }}">
    <span class="co-check">
        @if ($row['state'] === 'done')<x-orders-icon name="check" :size="14" />@endif
        @if ($stateText !== '')<span class="co-sr">{{ $stateText }}:</span>@endif
    </span>
    <span class="co-duty-label">
        @if ($row['subjectFirst'] ?? false)
            {!! $subjectChip !!}{{ $row['label'] }}
        @else
            {{ $row['label'] }}
            @if ($row['detail'])<span class="co-duty-detail">{!! $subjectChip !!}{{ $row['detail'] }}</span>@endif
        @endif
        @if ($row['hint'])<small class="co-duty-hint">{{ $row['hint'] }}</small>@endif
    </span>
    @if ($row['state'] !== 'done' && ($row['locked'] ?? false))
        {{-- The class's Join button, greyed out until 15 minutes before class (and the link is set). --}}
        <span class="co-duty-do is-gold is-locked" aria-disabled="true" data-testid="join-locked">{{ $row['verb'] }}</span>
    @elseif ($row['state'] !== 'done' && $row['url'])
        <a @class(['co-duty-do', 'is-gold' => $row['kind'] === 'class', 'is-quiet' => $row['quiet'] ?? false]) href="{{ $row['url'] }}">{{ $row['verb'] }}</a>
    @elseif (($row['state'] === 'info' || ($row['pill'] ?? false)) && $row['verb'])
        <span class="co-time">{{ $row['verb'] }}</span>
    @endif
</li>

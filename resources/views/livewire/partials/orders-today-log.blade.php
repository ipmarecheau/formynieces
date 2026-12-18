{{-- Child-day audit: the day is acknowledged — what she did (map work too), the XP, the next class,
     worded as the sheet's class line. --}}
<div class="co-daylog" data-testid="today-log">
    <p class="co-daylog-head"><x-orders-icon name="book" /> Today so far</p>
    <ul>
        @if ($todayLog['read'])<li>You read <b>{{ $todayLog['read'] }}</b></li>@endif
        @if ($todayLog['wrote'])<li>You wrote <b>{{ $todayLog['wrote'] }}</b></li>@endif
        @foreach ($todayLog['sailed'] ?? [] as $sailed)<li>{{ $sailed }}</li>@endforeach
        @if ($todayLog['xp'] > 0)<li>You earned <b>+{{ $todayLog['xp'] }} XP</b></li>@endif
    </ul>
    @if ($todayLog['nextClass'])<p class="co-daylog-next">Next class: {{ $todayLog['nextClass'] }}</p>@endif
</div>
